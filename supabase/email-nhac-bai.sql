-- Học cùng Mít: email chào mừng khi ba mẹ đăng nhập lần đầu + email nhắc bài nhẹ nhàng mỗi tuần.
-- Gửi qua Resend (gói miễn phí: 3.000 email/tháng, 100 email/ngày). Không cần sửa gì trong tệp này:
-- khóa Resend và tên người gửi được dán ở trang quan-tri.html.
-- Chạy SAU tệp quan-tri.sql (trang quản trị tự ghép hai tệp thành một lệnh, chỉ cần sao chép và Run).
-- Nguyên tắc: nhắc chỉ gửi khi ba mẹ tự bật; tối đa 1 email/tuần; mỗi email có link tắt một chạm;
-- gia đình đã nghỉ học hơn 5 tuần thì tự ngừng nhắc.

create extension if not exists pg_net with schema extensions;
create extension if not exists pg_cron with schema pg_catalog;

-- Cấu hình (chỉ admin đổi qua trang quản trị; người dùng thường không đọc được)
create table if not exists public.hcm_cau_hinh (k text primary key, v text not null);
alter table public.hcm_cau_hinh enable row level security;
revoke all on public.hcm_cau_hinh from anon, authenticated;
insert into public.hcm_cau_hinh (k, v) values
  ('nguoi_gui', 'Học cùng Mít <nhac@hoc.huynhanhthuan.com>'),
  ('trang', 'https://hoc.huynhanhthuan.com')
on conflict (k) do nothing;

-- Mỗi tài khoản ba mẹ một dòng: có bật nhắc không, mã tắt nhắc, lần gửi gần nhất
create table if not exists public.hcm_nhac (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  bat        boolean not null default false,
  token      uuid not null default gen_random_uuid() unique,
  chao_luc   timestamptz,
  gui_luc    timestamptz,
  so_lan     int not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.hcm_nhac enable row level security;   -- không policy: chỉ đọc/ghi qua các hàm bên dưới
revoke all on public.hcm_nhac from anon, authenticated;

create or replace function public.hcm_cfg(p_k text) returns text
language sql stable security definer set search_path = public as $$
  select nullif(v, '') from public.hcm_cau_hinh where k = p_k;
$$;

create or replace function public.hcm_esc(s text) returns text
language sql immutable as $$
  select replace(replace(replace(replace(coalesce(s, ''), '&', '&amp;'), '<', '&lt;'), '>', '&gt;'), '"', '&quot;');
$$;

-- Khung email có thương hiệu (bảng HTML, style nội tuyến để Gmail hiển thị đúng)
create or replace function public.hcm_khung(tieu_de text, than text, nut_chu text, nut_link text, chan text) returns text
language plpgsql stable security definer set search_path = public as $$
declare t text := coalesce(public.hcm_cfg('trang'), 'https://hoc.huynhanhthuan.com');
begin
  return '<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' || public.hcm_esc(tieu_de) || '</title></head>'
    || '<body style="margin:0;padding:0;background:#f6f8f3;font-family:Nunito,Arial,Helvetica,sans-serif;color:#1d2a1b">'
    || '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6f8f3"><tr><td align="center" style="padding:24px 12px">'
    || '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:16px;overflow:hidden">'
    || '<tr><td style="background:#2e7a4b;padding:18px 24px"><table role="presentation" cellpadding="0" cellspacing="0"><tr>'
    || '<td style="padding-right:12px"><img src="' || t || '/img/app/icon-192.png" width="44" height="44" alt="" style="display:block;border-radius:12px"></td>'
    || '<td style="color:#ffffff;font-size:20px;font-weight:800">Học cùng Mít<div style="font-size:13px;font-weight:400;opacity:.9">Toán · Tiếng Việt · Tiếng Anh lớp 1–5</div></td></tr></table></td></tr>'
    || '<tr><td style="padding:24px 24px 8px;font-size:16px;line-height:1.6">'
    || '<h1 style="font-size:21px;line-height:1.35;margin:0 0 14px;color:#1d2a1b">' || public.hcm_esc(tieu_de) || '</h1>' || than || '</td></tr>'
    || case when nut_link is null then '' else
       '<tr><td style="padding:8px 24px 24px"><a href="' || nut_link || '" style="display:inline-block;background:#2e7a4b;color:#ffffff;text-decoration:none;font-weight:800;padding:12px 22px;border-radius:12px">' || public.hcm_esc(nut_chu) || '</a></td></tr>' end
    || '<tr><td style="padding:16px 24px 22px;border-top:1px solid #eef1ea;font-size:12.5px;line-height:1.55;color:#5b6b58">' || coalesce(chan, '')
    || '<br>Học cùng Mít: ôn tập Toán, Tiếng Việt, Tiếng Anh cho học sinh tiểu học. <a href="' || t || '" style="color:#2e7a4b">' || replace(t, 'https://', '') || '</a></td></tr>'
    || '</table></td></tr></table></body></html>';
end $$;

-- Gửi một email qua Resend (không đồng bộ, dùng pg_net). Chưa có khóa thì bỏ qua.
create or replace function public.hcm_gui(p_to text, p_tieu_de text, p_html text, p_huy text) returns bigint
language plpgsql security definer set search_path = public as $$
declare k text := public.hcm_cfg('resend_key');
begin
  if k is null or p_to is null then return null; end if;
  return net.http_post(
    url := 'https://api.resend.com/emails',
    body := jsonb_build_object('from', coalesce(public.hcm_cfg('nguoi_gui'), 'Học cùng Mít <onboarding@resend.dev>'),
                               'to', jsonb_build_array(p_to), 'subject', p_tieu_de, 'html', p_html)
            || case when p_huy is null then '{}'::jsonb else jsonb_build_object('headers', jsonb_build_object('List-Unsubscribe', '<' || p_huy || '>')) end,
    headers := jsonb_build_object('Authorization', 'Bearer ' || k, 'Content-Type', 'application/json'),
    timeout_milliseconds := 10000);
end $$;

-- Email chào mừng: gửi một lần khi tài khoản lưu tiến độ lần đầu
create or replace function public.hcm_thu_chao(p_ten text, p_token uuid) returns text
language plpgsql stable security definer set search_path = public as $$
declare t text := coalesce(public.hcm_cfg('trang'), 'https://hoc.huynhanhthuan.com');
begin
  return public.hcm_khung('Chào mừng ba mẹ đến với Học cùng Mít',
    '<p style="margin:0 0 12px">Chào ' || coalesce(nullif(public.hcm_esc(p_ten), ''), 'ba mẹ') || ',</p>'
    || '<p style="margin:0 0 12px">Tài khoản Gmail của ba mẹ đã được kết nối. Từ nay tiến độ, múi mít và nhãn dán của các bé được lưu vào tài khoản, học trên điện thoại hay máy tính nào cũng không mất.</p>'
    || '<p style="margin:0 0 6px"><b>Vài gợi ý để bé học đều mà nhẹ nhàng:</b></p>'
    || '<ul style="margin:0 0 12px;padding-left:20px">'
    || '<li>Chọn một <b>giờ vàng</b> cố định mỗi ngày (Góc phụ huynh → Cài đặt). Mỗi ngày 10–15 phút là đủ.</li>'
    || '<li>Để bé tự chọn môn và bài; ba mẹ ngồi cạnh, khen nỗ lực hơn là khen điểm.</li>'
    || '<li>Cài Học cùng Mít lên màn hình chính để bé mở nhanh như một ứng dụng.</li></ul>'
    || '<p style="margin:0 0 12px">Ba mẹ muốn nhận <b>một email ngắn mỗi tối Chủ nhật</b> tóm tắt tuần học của bé? '
    || '<a href="' || t || '/nhac-bai.html?t=' || p_token || '&bat=1" style="color:#2e7a4b;font-weight:700">Bật nhắc bài hằng tuần</a> (tắt được bất cứ lúc nào).</p>',
    'Vào học cùng Mít', t || '/',
    'Ba mẹ nhận email này vì vừa đăng nhập Học cùng Mít bằng Gmail. Đây là email chào mừng duy nhất; chúng tôi không gửi quảng cáo.');
end $$;

create or replace function public.hcm_chao(p_uid uuid) returns void
language plpgsql security definer set search_path = public as $$
declare u record; n record;
begin
  select email, coalesce(raw_user_meta_data ->> 'full_name', raw_user_meta_data ->> 'name', '') ten into u from auth.users where id = p_uid;
  if u.email is null then return; end if;
  insert into public.hcm_nhac (user_id) values (p_uid) on conflict (user_id) do nothing;
  select * into n from public.hcm_nhac where user_id = p_uid;
  if n.chao_luc is not null or public.hcm_cfg('resend_key') is null then return; end if;
  perform public.hcm_gui(u.email, 'Chào mừng ba mẹ đến với Học cùng Mít', public.hcm_thu_chao(u.ten, n.token), null);
  update public.hcm_nhac set chao_luc = now() where user_id = p_uid;
end $$;

create or replace function public.hcm_tg_chao() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  begin perform public.hcm_chao(new.user_id); exception when others then null; end;  -- lỗi email không được làm hỏng việc lưu tiến độ
  return new;
end $$;
drop trigger if exists hcm_chao_moi on public.hcm_tien_do;
create trigger hcm_chao_moi after insert on public.hcm_tien_do for each row execute function public.hcm_tg_chao();

-- Nội dung email tuần. Trả về null nếu không nên gửi (chưa có bé, hoặc gia đình đã nghỉ lâu).
create or replace function public.hcm_thu_tuan(p_du jsonb, p_token uuid, p_so_lan int) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare
  t text := coalesce(public.hcm_cfg('trang'), 'https://hoc.huynhanhthuan.com');
  vn date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
  p jsonb; ten text; lop text; so_ngay int; so_luot int; cuoi date; cuoi_all date;
  dong text := ''; so_be int := 0; be_hoc int := 0; ten_dau text; ngay_dau int;
  goi_y text[] := array[
    'Trước khi học, hỏi bé “Hôm nay con muốn học Toán hay Tiếng Việt?”. Được chọn, bé sẽ hào hứng hơn.',
    'Bé làm sai cũng không sao. Ba mẹ thử hỏi “Con nghĩ thế nào mà ra số này?”, bé sẽ tự tìm ra chỗ nhầm.',
    'Học ngắn mà đều tốt hơn học dồn. 10 phút mỗi ngày giúp bé nhớ lâu hơn 1 giờ vào cuối tuần.',
    'Khen cụ thể: “Con đọc to, rõ từng chữ” giúp bé tiến bộ hơn câu “Con giỏi quá”.',
    'In một phiếu bài tập để bé làm trên giấy, cho mắt nghỉ màn hình mà vẫn ôn bài.',
    'Cùng bé đặt giờ vàng cố định. Thói quen đúng giờ quan trọng hơn số bài làm được.'];
  tieu_de text; mo text;
begin
  if p_du is null or jsonb_typeof(p_du -> 'profiles') <> 'array' or jsonb_array_length(p_du -> 'profiles') = 0 then return null; end if;
  for p in select value from jsonb_array_elements(p_du -> 'profiles') loop
    so_be := so_be + 1;
    ten := coalesce(nullif(p ->> 'name', ''), 'Bé'); lop := coalesce(p ->> 'grade', '');
    select count(*) filter (where d > vn - 7), coalesce(sum(n) filter (where d > vn - 7), 0), max(d)
      into so_ngay, so_luot, cuoi
      from (select case when key ~ '^\d{4}-\d{2}-\d{2}$' then key::date end d,
                   case when value ~ '^\d+$' then value::int else 0 end n
              from jsonb_each_text(case when jsonb_typeof(p -> 'days') = 'object' then p -> 'days' else '{}'::jsonb end)) x
     where n > 0;
    if cuoi is not null and (cuoi_all is null or cuoi > cuoi_all) then cuoi_all := cuoi; end if;
    if so_ngay > 0 then be_hoc := be_hoc + 1; end if;
    if ten_dau is null then ten_dau := ten; ngay_dau := so_ngay; end if;
    dong := dong || '<tr><td style="padding:10px 12px;border-bottom:1px solid #eef1ea"><b>' || public.hcm_esc(ten) || '</b>'
      || case when lop <> '' then ' <span style="color:#5b6b58">· lớp ' || public.hcm_esc(lop) || '</span>' else '' end || '<br>'
      || case when so_ngay >= 5 then 'Học <b>' || so_ngay || ' ngày</b> (' || so_luot || ' lượt). Bé giữ nhịp rất đều, ba mẹ khen bé một câu nhé!'
              when so_ngay > 0 then 'Học <b>' || so_ngay || ' ngày</b> (' || so_luot || ' lượt). Thêm một, hai buổi ngắn là bé giữ được nhịp.'
              else 'Tuần này bé chưa học. Chỉ cần 10 phút để bắt đầu lại.' end
      || '</td></tr>';
  end loop;
  -- Nhẹ nhàng, không làm phiền: nghỉ học hơn 5 tuần, hoặc chưa học bao giờ mà đã nhắc 4 lần, thì thôi gửi
  if (cuoi_all is not null and cuoi_all < vn - 35) or (cuoi_all is null and p_so_lan >= 4) then return null; end if;
  if so_be = 1 and ngay_dau > 0 then tieu_de := 'Tuần này ' || ten_dau || ' đã học ' || ngay_dau || ' ngày';
  elsif be_hoc > 0 then tieu_de := 'Tuần học của các bé nhà mình';
  else tieu_de := 'Tuần mới, cùng bé học 10 phút nhé'; end if;
  mo := case when be_hoc > 0 then 'Đây là tóm tắt tuần học vừa qua của ' || case when so_be > 1 then 'các bé' else 'bé' end || ':'
             else 'Tuần vừa rồi chắc nhà mình bận. Không sao cả, tuần này mình bắt đầu lại thật nhẹ nhàng:' end;
  return jsonb_build_object('tieu_de', tieu_de, 'html', public.hcm_khung(tieu_de,
    '<p style="margin:0 0 12px">' || mo || '</p>'
    || '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6f8f3;border-radius:12px;margin:0 0 14px">' || dong || '</table>'
    || '<p style="margin:0 0 4px"><b>Gợi ý tuần này</b></p><p style="margin:0 0 8px">' || goi_y[1 + (extract(week from vn)::int % array_length(goi_y, 1))] || '</p>',
    'Vào học cùng Mít', t || '/',
    'Ba mẹ nhận email này vì đã bật “Nhắc bài hằng tuần” (tối đa 1 email mỗi tuần). '
    || '<a href="' || t || '/nhac-bai.html?t=' || p_token || '&bat=0" style="color:#2e7a4b">Tắt email nhắc</a>.'));
end $$;

-- Chạy theo lịch: mỗi lần gửi tối đa 1 email (để không vượt giới hạn của Resend)
create or replace function public.hcm_gui_nhac_tuan() returns int
language plpgsql security definer set search_path = public as $$
declare r record; m jsonb; t text := coalesce(public.hcm_cfg('trang'), 'https://hoc.huynhanhthuan.com'); da_gui int := 0;
begin
  if public.hcm_cfg('resend_key') is null then return 0; end if;
  for r in select n.user_id, n.token, n.so_lan, u.email, d.du_lieu
             from public.hcm_nhac n join auth.users u on u.id = n.user_id left join public.hcm_tien_do d on d.user_id = n.user_id
            where n.bat and u.email is not null and (n.gui_luc is null or n.gui_luc < now() - interval '5 days')
            order by n.gui_luc nulls first limit 20 loop
    update public.hcm_nhac set gui_luc = now() where user_id = r.user_id;
    m := public.hcm_thu_tuan(r.du_lieu, r.token, r.so_lan);
    continue when m is null;
    perform public.hcm_gui(r.email, m ->> 'tieu_de', m ->> 'html', t || '/nhac-bai.html?t=' || r.token || '&bat=0');
    update public.hcm_nhac set so_lan = so_lan + 1 where user_id = r.user_id;
    da_gui := da_gui + 1;
    exit when da_gui >= 1;
  end loop;
  return da_gui;
end $$;

-- Ba mẹ bật/tắt nhắc trong Góc phụ huynh (đã đăng nhập)
create or replace function public.hcm_nhac_cua_toi() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select bat from public.hcm_nhac where user_id = auth.uid()), false);
$$;
create or replace function public.hcm_dat_nhac(p_bat boolean) returns boolean
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'Cần đăng nhập'; end if;
  insert into public.hcm_nhac (user_id, bat) values (auth.uid(), p_bat)
    on conflict (user_id) do update set bat = excluded.bat, updated_at = now();
  return p_bat;
end $$;
-- Bật/tắt bằng link trong email (không cần đăng nhập, dùng mã bí mật của từng tài khoản)
create or replace function public.hcm_nhac_token(p_token uuid, p_bat boolean) returns boolean
language plpgsql security definer set search_path = public as $$
begin
  update public.hcm_nhac set bat = p_bat, updated_at = now() where token = p_token;
  return found;
end $$;

-- Dành cho trang quản trị
create or replace function public.hcm_email_trang_thai() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.hcm_la_admin() then raise exception 'Không có quyền quản trị'; end if;
  return jsonb_build_object(
    'co_khoa', public.hcm_cfg('resend_key') is not null,
    'nguoi_gui', public.hcm_cfg('nguoi_gui'),
    'bat', (select count(*) from public.hcm_nhac where bat),
    'tai_khoan', (select count(*) from public.hcm_nhac),
    'da_chao', (select count(*) from public.hcm_nhac where chao_luc is not null),
    'gui_7', (select count(*) from public.hcm_nhac where so_lan > 0 and gui_luc > now() - interval '7 days'),
    'lich', exists (select 1 from cron.job where jobname = 'hcm-nhac-tuan'),
    'phan_hoi', (select coalesce(jsonb_agg(x order by x.created desc), '[]'::jsonb) from
                  (select status_code, left(coalesce(content, error_msg, ''), 160) noi_dung, created from net._http_response order by created desc limit 5) x));
end $$;
create or replace function public.hcm_dat_cau_hinh(p_k text, p_v text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.hcm_la_admin() then raise exception 'Không có quyền quản trị'; end if;
  if p_k not in ('resend_key', 'nguoi_gui') then raise exception 'Khóa cấu hình không hợp lệ'; end if;
  insert into public.hcm_cau_hinh (k, v) values (p_k, trim(p_v)) on conflict (k) do update set v = excluded.v;
end $$;
-- Gửi thử cả hai mẫu email tới Gmail của admin
create or replace function public.hcm_gui_thu() returns text
language plpgsql security definer set search_path = public as $$
declare e text := auth.jwt() ->> 'email'; tk uuid; du jsonb; m jsonb;
  t text := coalesce(public.hcm_cfg('trang'), 'https://hoc.huynhanhthuan.com');
  vn date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
begin
  if not public.hcm_la_admin() then raise exception 'Không có quyền quản trị'; end if;
  if public.hcm_cfg('resend_key') is null then raise exception 'Chưa có khóa Resend'; end if;
  insert into public.hcm_nhac (user_id) values (auth.uid()) on conflict (user_id) do nothing;
  select token into tk from public.hcm_nhac where user_id = auth.uid();
  select du_lieu into du from public.hcm_tien_do where user_id = auth.uid();
  if du is null or jsonb_array_length(coalesce(du -> 'profiles', '[]'::jsonb)) = 0 then
    du := jsonb_build_object('profiles', jsonb_build_array(jsonb_build_object('name', 'Mít', 'grade', 2,
            'days', jsonb_build_object(to_char(vn, 'YYYY-MM-DD'), 3, to_char(vn - 2, 'YYYY-MM-DD'), 2, to_char(vn - 4, 'YYYY-MM-DD'), 4))));
  end if;
  perform public.hcm_gui(e, '[Thử] Chào mừng ba mẹ đến với Học cùng Mít', public.hcm_thu_chao(coalesce(auth.jwt() -> 'user_metadata' ->> 'full_name', ''), tk), null);
  m := public.hcm_thu_tuan(du, tk, 0);
  if m is not null then perform public.hcm_gui(e, '[Thử] ' || (m ->> 'tieu_de'), m ->> 'html', t || '/nhac-bai.html?t=' || tk || '&bat=0'); end if;
  return e;
end $$;

-- Quyền: hàm nội bộ không ai gọi trực tiếp được; hàm cho ba mẹ, cho link email, cho admin mở đúng mức
revoke all on function public.hcm_cfg(text), public.hcm_khung(text, text, text, text, text), public.hcm_gui(text, text, text, text),
  public.hcm_thu_chao(text, uuid), public.hcm_chao(uuid), public.hcm_tg_chao(), public.hcm_thu_tuan(jsonb, uuid, int),
  public.hcm_gui_nhac_tuan() from public, anon, authenticated;
revoke all on function public.hcm_nhac_cua_toi(), public.hcm_dat_nhac(boolean), public.hcm_email_trang_thai(),
  public.hcm_dat_cau_hinh(text, text), public.hcm_gui_thu(), public.hcm_nhac_token(uuid, boolean) from public, anon;
grant execute on function public.hcm_nhac_cua_toi(), public.hcm_dat_nhac(boolean), public.hcm_email_trang_thai(),
  public.hcm_dat_cau_hinh(text, text), public.hcm_gui_thu() to authenticated;
grant execute on function public.hcm_nhac_token(uuid, boolean) to anon, authenticated;

-- Lịch gửi: 19:00–21:00 tối Chủ nhật (giờ Việt Nam), tối Thứ Hai gửi bù phần còn lại. Mỗi 2 phút 1 email.
select cron.schedule('hcm-nhac-tuan', '*/2 12-14 * * 0,1', 'select public.hcm_gui_nhac_tuan()');
