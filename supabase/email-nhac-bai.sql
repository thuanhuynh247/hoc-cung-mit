-- Học cùng Mít: email chào mừng khi ba mẹ đăng nhập lần đầu + email nhắc bài nhẹ nhàng mỗi tuần.
-- Gửi qua Mailtrap Email API (gói miễn phí: 4.000 email/tháng, 150 email/ngày). Không cần sửa gì trong tệp này:
-- khóa API Mailtrap, tên người gửi và giới hạn gửi được đặt ở trang quan-tri.html.
-- Có thêm: bộ soạn email ở trang quản trị (gửi theo nhóm qua hàng đợi), nhật ký gửi, chặn vượt quota.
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
  ('nguoi_gui', 'Học cùng Mít <hello@huynhanhthuan.com>'),
  ('trang', 'https://hoc.huynhanhthuan.com'),
  ('gioi_han_ngay', '140'),     -- Mailtrap miễn phí: 150/ngày, chừa 10 cho chắc
  ('gioi_han_thang', '3800')    -- Mailtrap miễn phí: 4.000/tháng
on conflict (k) do nothing;
-- Tên miền huynhanhthuan.com đã xác minh trên Mailtrap (hello@huynhanhthuan.com): đổi người gửi mặc định cũ sang tên miền này
update public.hcm_cau_hinh set v = 'Học cùng Mít <hello@huynhanhthuan.com>' where k = 'nguoi_gui' and v = 'Học cùng Mít <nhac@hoc.huynhanhthuan.com>';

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
alter table public.hcm_nhac add column if not exists tu_choi boolean not null default false;  -- bấm link tắt: không nhận email nào nữa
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
declare
  t text := coalesce(public.hcm_cfg('trang'), 'https://hoc.huynhanhthuan.com');
  f text := 'font-family:''Be Vietnam Pro'',Arial,Helvetica,sans-serif;';
  la_html boolean := position('<!--html-->' in coalesce(than, '')) = 1;   -- thân email do bộ soạn theo khối tạo
  pre text := substring(coalesce(than, '') from '<!--pre-->(.*?)<!--/pre-->');
begin
  than := regexp_replace(coalesce(than, ''), '<!--pre-->.*?<!--/pre-->', '');
  if coalesce(trim(pre), '') = '' then pre := left(regexp_replace(public.hcm_chu_tron(than), '\s+', ' ', 'g'), 120); end if;
  return '<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
    || '<meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light">'
    || '<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600;700&display=swap" rel="stylesheet">'
    || '<title>' || public.hcm_esc(tieu_de) || '</title>'
    || '<style>body{margin:0;padding:0}a{color:#2e7a4b}@media (max-width:600px){.hcm-p{padding-left:18px!important;padding-right:18px!important}}</style></head>'
    || '<body style="margin:0;padding:0;background:#eef3ea;' || f || 'color:#1d2a1b">'
    || '<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:#eef3ea;opacity:0">' || public.hcm_esc(pre)
    || repeat('&#847;&zwnj;&nbsp;', 40) || '</div>'
    || '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef3ea;' || f || '"><tr><td align="center" style="padding:28px 12px">'
    || '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:18px;overflow:hidden;' || f || 'box-shadow:0 2px 10px rgba(29,42,27,.06)">'
    || '<tr><td class="hcm-p" style="background:#2e7a4b;padding:18px 28px"><table role="presentation" cellpadding="0" cellspacing="0"><tr>'
    || '<td style="padding-right:12px"><a href="' || t || '"><img src="' || t || '/img/app/icon-192.png" width="44" height="44" alt="Học cùng Mít" style="display:block;border-radius:12px;border:0"></a></td>'
    || '<td style="' || f || 'color:#ffffff;font-size:19px;font-weight:700;line-height:1.3">Học cùng Mít<br><span style="font-size:13px;font-weight:400;color:#d9efdf">Toán · Tiếng Việt · Tiếng Anh lớp 1–5</span></td></tr></table></td></tr>'
    || '<tr><td class="hcm-p" style="padding:28px 28px 8px;' || f || 'font-size:16px;line-height:1.65;color:#1d2a1b">'
    || case when la_html then '' else '<h1 style="' || f || 'font-size:23px;line-height:1.3;font-weight:700;margin:0 0 16px;color:#1d2a1b">' || public.hcm_esc(tieu_de) || '</h1>' end
    || replace(than, '<!--html-->', '') || '</td></tr>'
    || case when nut_link is null then '' else
       '<tr><td class="hcm-p" style="padding:8px 28px 26px"><table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="background:#2e7a4b;border-radius:12px">'
       || '<a href="' || nut_link || '" style="display:inline-block;padding:13px 24px;' || f || 'font-size:16px;font-weight:700;color:#ffffff;text-decoration:none">' || public.hcm_esc(nut_chu) || '</a></td></tr></table></td></tr>' end
    || '<tr><td class="hcm-p" style="padding:18px 28px 24px;background:#f8faf6;border-top:1px solid #e4ebe0;' || f || 'font-size:12.5px;line-height:1.6;color:#5b6b58">' || coalesce(chan, '')
    || '<br>Học cùng Mít: ôn tập Toán, Tiếng Việt, Tiếng Anh cho học sinh tiểu học. <a href="' || t || '" style="color:#2e7a4b">' || replace(t, 'https://', '') || '</a></td></tr>'
    || '</table></td></tr></table></body></html>';
end $$;

-- Nhật ký mọi email đã gửi: dùng để đếm quota ngày/tháng và xem kết quả ở trang quản trị
create table if not exists public.hcm_email_nhat_ky (
  id      bigserial primary key,
  luc     timestamptz not null default now(),
  loai    text not null,          -- chao-mung | nhac-tuan | thong-bao | thu
  den     text not null,
  tieu_de text,
  req_id  bigint                  -- mã yêu cầu pg_net, để đối chiếu phản hồi của Mailtrap
);
create index if not exists hcm_email_nhat_ky_luc on public.hcm_email_nhat_ky (luc);
alter table public.hcm_email_nhat_ky enable row level security;
revoke all on public.hcm_email_nhat_ky from anon, authenticated;

-- Quota: đếm theo ngày/tháng giờ UTC (Mailtrap tính theo UTC), so với giới hạn đặt ở trang quản trị
create or replace function public.hcm_quota() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare
  gn int := coalesce(nullif(public.hcm_cfg('gioi_han_ngay'), '')::int, 140);
  gt int := coalesce(nullif(public.hcm_cfg('gioi_han_thang'), '')::int, 3800);
  dn int; dt int;
begin
  select count(*) filter (where luc >= date_trunc('day', now() at time zone 'UTC') at time zone 'UTC'),
         count(*) filter (where luc >= date_trunc('month', now() at time zone 'UTC') at time zone 'UTC')
    into dn, dt from public.hcm_email_nhat_ky where luc >= now() - interval '32 days';
  return jsonb_build_object('ngay', dn, 'gioi_han_ngay', gn, 'thang', dt, 'gioi_han_thang', gt, 'con', greatest(0, least(gn - dn, gt - dt)));
end $$;
create or replace function public.hcm_con_quota() returns int
language sql stable security definer set search_path = public as $$
  select (public.hcm_quota() ->> 'con')::int;
$$;

-- Bản chữ thường đi kèm bản HTML (giúp email ít bị xếp vào Spam)
create or replace function public.hcm_chu_tron(p_html text) returns text
language plpgsql immutable as $$
declare x text := coalesce(p_html, '');
begin
  x := regexp_replace(x, '<head>.*</head>', '', 'is');
  x := regexp_replace(x, '<!--pre-->.*?<!--/pre-->', '', 'g');
  x := regexp_replace(x, '<div style="display:none[^>]*>.*?</div>', '', 'g');
  x := regexp_replace(x, '<(h1|h2|h3|table)[^>]*>', E'\n', 'gi');
  x := regexp_replace(x, '<a [^>]*href="([^"]+)"[^>]*>([^<]*)</a>', '\2 (\1)', 'gi');
  x := regexp_replace(x, '<(br|/p|/td|/li|/h1|/h2|/h3|div|/div)[^>]*>', E'\n', 'gi');
  x := regexp_replace(x, '<li[^>]*>', E'\n- ', 'gi');
  x := regexp_replace(x, '<[^>]+>', '', 'g');
  x := replace(replace(replace(replace(replace(replace(replace(x, '&nbsp;', ' '), '&zwnj;', ''), '&#39;', ''''), '&lt;', '<'), '&gt;', '>'), '&quot;', '"'), '&amp;', '&');
  x := regexp_replace(x, E'\n[ \t\n]*\n', E'\n\n', 'g');
  return btrim(x, E' \n\t');
end $$;

-- Đổi mọi ký tự tiếng Việt trong HTML thành mã số (&#7885;...) để không trình đọc email nào hiển thị sai dấu
create or replace function public.hcm_ascii(p text) returns text
language sql immutable as $$
  select coalesce(string_agg(case when ascii(c) > 127 then '&#' || ascii(c) || ';' else c end, '' order by i), '')
    from regexp_split_to_table(coalesce(p, ''), '') with ordinality as x(c, i);
$$;

-- Gửi một email qua Mailtrap Email API (không đồng bộ, dùng pg_net). Chưa có khóa hoặc hết quota thì bỏ qua, trả về null.
-- Thông báo hàng loạt đi luồng Bulk; chào mừng, nhắc tuần, gửi thử đi luồng Transactional.
drop function if exists public.hcm_gui(text, text, text, text);
create or replace function public.hcm_gui(p_to text, p_tieu_de text, p_html text, p_huy text, p_loai text) returns bigint
language plpgsql security definer set search_path = public as $$
declare
  k text := public.hcm_cfg('mailtrap_key');
  ng text := coalesce(public.hcm_cfg('nguoi_gui'), 'Học cùng Mít <hello@huynhanhthuan.com>');
  g_email text := trim(coalesce(substring(ng from '<([^>]+)>'), ng));
  g_ten text := nullif(trim(both ' "' from split_part(ng, '<', 1)), '');
  id bigint;
begin
  if k is null or p_to is null or public.hcm_con_quota() <= 0 then return null; end if;
  id := net.http_post(
    url := case when p_loai = 'thong-bao' then 'https://bulk.api.mailtrap.io/api/send' else 'https://send.api.mailtrap.io/api/send' end,
    body := jsonb_build_object(
              'from', jsonb_strip_nulls(jsonb_build_object('email', g_email, 'name', g_ten)),
              'to', jsonb_build_array(jsonb_build_object('email', p_to)),
              'subject', p_tieu_de, 'html', public.hcm_ascii(p_html), 'text', public.hcm_chu_tron(p_html), 'category', p_loai)
            || case when p_huy is null then '{}'::jsonb else jsonb_build_object('headers', jsonb_build_object('List-Unsubscribe', '<' || p_huy || '>')) end,
    headers := jsonb_build_object('Authorization', 'Bearer ' || k, 'Content-Type', 'application/json; charset=utf-8'),
    timeout_milliseconds := 10000);
  insert into public.hcm_email_nhat_ky (loai, den, tieu_de, req_id) values (p_loai, p_to, p_tieu_de, id);
  return id;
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
  if n.chao_luc is not null or n.tu_choi or public.hcm_cfg('mailtrap_key') is null then return; end if;
  if public.hcm_gui(u.email, 'Chào mừng ba mẹ đến với Học cùng Mít', public.hcm_thu_chao(u.ten, n.token), null, 'chao-mung') is not null then
    update public.hcm_nhac set chao_luc = now() where user_id = p_uid;
  end if;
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
      -- Cây mít (app ghi profile.wk sau mỗi lượt): bài lên Ra hoa, bài đến hạn ôn, phút học trong tuần
      || case when jsonb_typeof(p -> 'wk') = 'object' and coalesce(p -> 'wk' ->> 'tuan', '') >= to_char(vn - 7, 'YYYY-MM-DD') then
           '<br><span style="color:#2e7a4b">' || coalesce(p -> 'wk' ->> 'phut', '0') || ' phút học · '
           || case when coalesce((p -> 'wk' ->> 'len')::int, 0) > 0 then '🌼 ' || (p -> 'wk' ->> 'len') || ' bài lên Ra hoa ('
                || public.hcm_esc(coalesce((select string_agg(x, ', ') from jsonb_array_elements_text(case when jsonb_typeof(p -> 'wk' -> 'ten') = 'array' then p -> 'wk' -> 'ten' else '[]'::jsonb end) x), '')) || ')'
                else 'chưa có bài mới lên Ra hoa' end
           || case when coalesce((p -> 'wk' ->> 'on')::int, 0) > 0 then ' · ' || (p -> 'wk' ->> 'on') || ' bài đến hạn ôn, bé vào mục “Ôn cùng Mít” 5 phút là xong' else '' end
           || '</span>'
         else '' end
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

-- Chạy theo lịch: mỗi lần gửi tối đa 1 email; hết quota ngày thì dừng, hôm sau gửi tiếp
create or replace function public.hcm_gui_nhac_tuan() returns int
language plpgsql security definer set search_path = public as $$
declare r record; m jsonb; t text := coalesce(public.hcm_cfg('trang'), 'https://hoc.huynhanhthuan.com'); da_gui int := 0;
begin
  if public.hcm_cfg('mailtrap_key') is null or public.hcm_con_quota() <= 0 then return 0; end if;
  for r in select n.user_id, n.token, n.so_lan, u.email, d.du_lieu
             from public.hcm_nhac n join auth.users u on u.id = n.user_id left join public.hcm_tien_do d on d.user_id = n.user_id
            where n.bat and not n.tu_choi and u.email is not null and (n.gui_luc is null or n.gui_luc < now() - interval '5 days')
            order by n.gui_luc nulls first limit 20 loop
    update public.hcm_nhac set gui_luc = now() where user_id = r.user_id;
    m := public.hcm_thu_tuan(r.du_lieu, r.token, r.so_lan);
    continue when m is null;
    perform public.hcm_gui(r.email, m ->> 'tieu_de', m ->> 'html', t || '/nhac-bai.html?t=' || r.token || '&bat=0', 'nhac-tuan');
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
    on conflict (user_id) do update set bat = excluded.bat, tu_choi = case when excluded.bat then false else hcm_nhac.tu_choi end, updated_at = now();
  return p_bat;
end $$;
-- Bật/tắt bằng link trong email (không cần đăng nhập, dùng mã bí mật của từng tài khoản)
create or replace function public.hcm_nhac_token(p_token uuid, p_bat boolean) returns boolean
language plpgsql security definer set search_path = public as $$
begin
  update public.hcm_nhac set bat = p_bat, tu_choi = not p_bat, updated_at = now() where token = p_token;
  return found;
end $$;

-- ===== Bộ soạn email (trang quản trị): soạn một lần, gửi theo nhóm qua hàng đợi, gửi dần cho khỏi vượt quota =====
create table if not exists public.hcm_dot (
  id        bigserial primary key,
  tieu_de   text not null,
  than      text not null,
  nut_chu   text,
  nut_link  text,
  nhom      text not null,
  so_nguoi  int not null default 0,
  nguoi_tao text,
  tao_luc   timestamptz not null default now()
);
create table if not exists public.hcm_hang_doi (
  id      bigserial primary key,
  dot_id  bigint not null references public.hcm_dot (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  gui_luc timestamptz,
  ket_qua text,                      -- gui | bo_qua (đã tắt email) | huy (admin dừng đợt)
  unique (dot_id, user_id)
);
create index if not exists hcm_hang_doi_cho on public.hcm_hang_doi (id) where gui_luc is null;
alter table public.hcm_dot enable row level security;
alter table public.hcm_hang_doi enable row level security;
revoke all on public.hcm_dot, public.hcm_hang_doi from anon, authenticated;

-- Nhóm người nhận: tat_ca | nhac (đã bật nhắc tuần) | lop1..lop5 (có bé lớp đó) | nghi (14 ngày chưa học). Luôn bỏ người đã tắt email.
create or replace function public.hcm_nhom(p_nhom text) returns table (user_id uuid, email text, ten text)
language sql stable security definer set search_path = public as $$
  select u.id, u.email::text, coalesce(u.raw_user_meta_data ->> 'full_name', u.raw_user_meta_data ->> 'name', '')
    from public.hcm_tien_do d join auth.users u on u.id = d.user_id left join public.hcm_nhac n on n.user_id = d.user_id
   where u.email is not null and not coalesce(n.tu_choi, false)
     and (p_nhom = 'tat_ca'
       or (p_nhom = 'nhac' and coalesce(n.bat, false))
       or (p_nhom = 'nghi' and d.updated_at < now() - interval '14 days')
       or (p_nhom ~ '^lop[1-5]$' and exists (select 1 from jsonb_array_elements(case when jsonb_typeof(d.du_lieu -> 'profiles') = 'array' then d.du_lieu -> 'profiles' else '[]'::jsonb end) p
                                             where p ->> 'grade' = right(p_nhom, 1))));
$$;

-- Thân email từ chữ thường: dòng trống = đoạn mới, xuống dòng giữ nguyên, link tự bấm được, {ten} = tên ba mẹ, **chữ** = in đậm
create or replace function public.hcm_than(p_than text, p_ten text) returns text
language plpgsql immutable as $$
declare doan text; kq text := '';
begin
  if position('<!--html-->' in coalesce(p_than, '')) = 1 then   -- bộ soạn theo khối gửi sẵn HTML (chỉ admin gửi được)
    return replace(p_than, '{ten}', coalesce(nullif(public.hcm_esc(p_ten), ''), 'ba mẹ'));
  end if;
  foreach doan in array regexp_split_to_array(trim(coalesce(p_than, '')), E'\\n[ \\t]*\\n') loop
    doan := public.hcm_esc(trim(doan));
    continue when doan = '';
    doan := replace(doan, '{ten}', coalesce(nullif(public.hcm_esc(p_ten), ''), 'ba mẹ'));
    doan := regexp_replace(doan, '\*\*([^*]+)\*\*', '<b>\1</b>', 'g');
    doan := regexp_replace(doan, '(https://[^\s<]+)', '<a href="\1" style="color:#2e7a4b;font-weight:700">\1</a>', 'g');
    kq := kq || '<p style="margin:0 0 12px">' || replace(doan, E'\n', '<br>') || '</p>';
  end loop;
  return kq;
end $$;

create or replace function public.hcm_thu_soan(p_tieu_de text, p_than text, p_nut_chu text, p_nut_link text, p_ten text, p_token uuid) returns text
language plpgsql stable security definer set search_path = public as $$
declare t text := coalesce(public.hcm_cfg('trang'), 'https://hoc.huynhanhthuan.com');
  lk text := case when p_nut_link ~ '^https://[^\s"<>]+$' then p_nut_link end;
begin
  return public.hcm_khung(p_tieu_de, public.hcm_than(p_than, p_ten),
    coalesce(nullif(trim(p_nut_chu), ''), 'Vào học cùng Mít'), case when lk is not null or nullif(trim(p_nut_chu), '') is not null then coalesce(lk, t || '/') end,
    'Ba mẹ nhận email này vì đã đăng nhập Học cùng Mít bằng Gmail. Chúng tôi không gửi quảng cáo. '
    || '<a href="' || t || '/nhac-bai.html?t=' || coalesce(p_token::text, '00000000-0000-0000-0000-000000000000') || '&bat=0" style="color:#2e7a4b">Không nhận email từ Học cùng Mít nữa</a>.');
end $$;

-- Xem trước + đếm người nhận + quota còn lại
create or replace function public.hcm_soan_xem(p_tieu_de text, p_than text, p_nut_chu text, p_nut_link text, p_nhom text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.hcm_la_admin() then raise exception 'Không có quyền quản trị'; end if;
  return jsonb_build_object(
    'html', public.hcm_thu_soan(coalesce(nullif(trim(p_tieu_de), ''), '(Chưa có tiêu đề)'), p_than, p_nut_chu, p_nut_link,
                                coalesce(auth.jwt() -> 'user_metadata' ->> 'full_name', ''), null),
    'so_nguoi', (select count(*) from public.hcm_nhom(p_nhom)),
    'quota', public.hcm_quota());
end $$;

-- Gửi thử tới Gmail admin ngay lập tức
create or replace function public.hcm_soan_thu(p_tieu_de text, p_than text, p_nut_chu text, p_nut_link text) returns text
language plpgsql security definer set search_path = public as $$
declare e text := auth.jwt() ->> 'email';
begin
  if not public.hcm_la_admin() then raise exception 'Không có quyền quản trị'; end if;
  if public.hcm_cfg('mailtrap_key') is null then raise exception 'Chưa có khóa Mailtrap'; end if;
  if public.hcm_con_quota() <= 0 then raise exception 'Đã hết quota hôm nay'; end if;
  perform public.hcm_gui(e, '[Thử] ' || replace(coalesce(nullif(trim(p_tieu_de), ''), 'Học cùng Mít'), '{ten}', coalesce(nullif(auth.jwt() -> 'user_metadata' ->> 'full_name', ''), 'ba mẹ')),
    public.hcm_thu_soan(p_tieu_de, p_than, p_nut_chu, p_nut_link, coalesce(auth.jwt() -> 'user_metadata' ->> 'full_name', ''), null), null, 'thu');
  return e;
end $$;

-- Đưa một đợt vào hàng đợi (lịch 'hcm-hang-doi' gửi dần)
create or replace function public.hcm_soan_gui(p_tieu_de text, p_than text, p_nut_chu text, p_nut_link text, p_nhom text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare d bigint; n int;
begin
  if not public.hcm_la_admin() then raise exception 'Không có quyền quản trị'; end if;
  if public.hcm_cfg('mailtrap_key') is null then raise exception 'Chưa có khóa Mailtrap'; end if;
  if coalesce(trim(p_tieu_de), '') = '' or coalesce(trim(p_than), '') = '' then raise exception 'Cần có tiêu đề và nội dung'; end if;
  if p_nhom !~ '^(tat_ca|nhac|nghi|lop[1-5])$' then raise exception 'Nhóm người nhận không hợp lệ'; end if;
  insert into public.hcm_dot (tieu_de, than, nut_chu, nut_link, nhom, nguoi_tao)
    values (trim(p_tieu_de), p_than, nullif(trim(p_nut_chu), ''), nullif(trim(p_nut_link), ''), p_nhom, auth.jwt() ->> 'email') returning id into d;
  insert into public.hcm_nhac (user_id) select user_id from public.hcm_nhom(p_nhom) on conflict (user_id) do nothing;  -- để có mã tắt email
  insert into public.hcm_hang_doi (dot_id, user_id) select d, user_id from public.hcm_nhom(p_nhom) on conflict do nothing;
  get diagnostics n = row_count;
  update public.hcm_dot set so_nguoi = n where id = d;
  return jsonb_build_object('dot', d, 'so_nguoi', n);
end $$;

create or replace function public.hcm_dot_dung(p_dot bigint) returns int
language plpgsql security definer set search_path = public as $$
declare n int;
begin
  if not public.hcm_la_admin() then raise exception 'Không có quyền quản trị'; end if;
  update public.hcm_hang_doi set gui_luc = now(), ket_qua = 'huy' where dot_id = p_dot and gui_luc is null;
  get diagnostics n = row_count;
  return n;
end $$;

-- Chạy theo lịch: mỗi lần tối đa 5 email; luôn chừa 20 email/ngày cho email chào mừng và nhắc tuần
create or replace function public.hcm_gui_hang_doi() returns int
language plpgsql security definer set search_path = public as $$
declare r record; da_gui int := 0;
begin
  if public.hcm_cfg('mailtrap_key') is null then return 0; end if;
  for r in select q.id, q.user_id, d.tieu_de, d.than, d.nut_chu, d.nut_link, u.email,
                  coalesce(u.raw_user_meta_data ->> 'full_name', u.raw_user_meta_data ->> 'name', '') ten, n.token, coalesce(n.tu_choi, false) tu_choi
             from public.hcm_hang_doi q join public.hcm_dot d on d.id = q.dot_id join auth.users u on u.id = q.user_id
             left join public.hcm_nhac n on n.user_id = q.user_id
            where q.gui_luc is null order by q.id limit 5 loop
    exit when public.hcm_con_quota() <= 20;
    if r.tu_choi or r.email is null then
      update public.hcm_hang_doi set gui_luc = now(), ket_qua = 'bo_qua' where id = r.id; continue;
    end if;
    perform public.hcm_gui(r.email, replace(r.tieu_de, '{ten}', coalesce(nullif(r.ten, ''), 'ba mẹ')),
      public.hcm_thu_soan(r.tieu_de, r.than, r.nut_chu, r.nut_link, r.ten, r.token),
      coalesce(public.hcm_cfg('trang'), 'https://hoc.huynhanhthuan.com') || '/nhac-bai.html?t=' || r.token || '&bat=0', 'thong-bao');
    update public.hcm_hang_doi set gui_luc = now(), ket_qua = 'gui' where id = r.id;
    da_gui := da_gui + 1;
  end loop;
  return da_gui;
end $$;

-- Dành cho trang quản trị
create or replace function public.hcm_email_trang_thai() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.hcm_la_admin() then raise exception 'Không có quyền quản trị'; end if;
  return jsonb_build_object(
    'mailtrap', true, 'phien_ban', 2,
    'co_khoa', public.hcm_cfg('mailtrap_key') is not null,
    'nguoi_gui', public.hcm_cfg('nguoi_gui'),
    'quota', public.hcm_quota(),
    'bat', (select count(*) from public.hcm_nhac where bat and not tu_choi),
    'tu_choi', (select count(*) from public.hcm_nhac where tu_choi),
    'gia_dinh', (select count(*) from public.hcm_tien_do),
    'da_chao', (select count(*) from public.hcm_nhac where chao_luc is not null),
    'gui_7', (select count(*) from public.hcm_email_nhat_ky where loai = 'nhac-tuan' and luc > now() - interval '7 days'),
    'chao_30', (select count(*) from public.hcm_email_nhat_ky where loai = 'chao-mung' and luc > now() - interval '30 days'),
    'lich', exists (select 1 from cron.job where jobname = 'hcm-nhac-tuan') and exists (select 1 from cron.job where jobname = 'hcm-hang-doi'),
    'dot', (select coalesce(jsonb_agg(x order by x.id desc), '[]'::jsonb) from
             (select d.id, d.tieu_de, d.nhom, d.so_nguoi, d.tao_luc,
                     (select count(*) from public.hcm_hang_doi q where q.dot_id = d.id and q.ket_qua = 'gui') da_gui,
                     (select count(*) from public.hcm_hang_doi q where q.dot_id = d.id and q.gui_luc is null) con
                from public.hcm_dot d order by d.id desc limit 5) x),
    'nhat_ky', (select coalesce(jsonb_agg(x order by x.luc desc), '[]'::jsonb) from
                 (select l.luc, l.loai, l.tieu_de, r.status_code, left(coalesce(r.content, r.error_msg, ''), 160) noi_dung
                    from public.hcm_email_nhat_ky l left join net._http_response r on r.id = l.req_id
                   order by l.luc desc limit 8) x));
end $$;
create or replace function public.hcm_dat_cau_hinh(p_k text, p_v text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.hcm_la_admin() then raise exception 'Không có quyền quản trị'; end if;
  if p_k not in ('mailtrap_key', 'nguoi_gui', 'gioi_han_ngay', 'gioi_han_thang') then raise exception 'Khóa cấu hình không hợp lệ'; end if;
  if p_k like 'gioi_han%' and trim(p_v) !~ '^\d{1,6}$' then raise exception 'Giới hạn phải là số'; end if;
  insert into public.hcm_cau_hinh (k, v) values (p_k, trim(p_v)) on conflict (k) do update set v = excluded.v;
end $$;
-- Gửi thử hai mẫu tự động (chào mừng, nhắc tuần) tới Gmail của admin
create or replace function public.hcm_gui_thu() returns text
language plpgsql security definer set search_path = public as $$
declare e text := auth.jwt() ->> 'email'; tk uuid; du jsonb; m jsonb;
  t text := coalesce(public.hcm_cfg('trang'), 'https://hoc.huynhanhthuan.com');
  vn date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
begin
  if not public.hcm_la_admin() then raise exception 'Không có quyền quản trị'; end if;
  if public.hcm_cfg('mailtrap_key') is null then raise exception 'Chưa có khóa Mailtrap'; end if;
  if public.hcm_con_quota() < 2 then raise exception 'Đã hết quota hôm nay'; end if;
  insert into public.hcm_nhac (user_id) values (auth.uid()) on conflict (user_id) do nothing;
  select token into tk from public.hcm_nhac where user_id = auth.uid();
  select du_lieu into du from public.hcm_tien_do where user_id = auth.uid();
  if du is null or jsonb_array_length(coalesce(du -> 'profiles', '[]'::jsonb)) = 0 then
    du := jsonb_build_object('profiles', jsonb_build_array(jsonb_build_object('name', 'Mít', 'grade', 2,
            'days', jsonb_build_object(to_char(vn, 'YYYY-MM-DD'), 3, to_char(vn - 2, 'YYYY-MM-DD'), 2, to_char(vn - 4, 'YYYY-MM-DD'), 4))));
  end if;
  perform public.hcm_gui(e, '[Thử] Chào mừng ba mẹ đến với Học cùng Mít', public.hcm_thu_chao(coalesce(auth.jwt() -> 'user_metadata' ->> 'full_name', ''), tk), null, 'thu');
  m := public.hcm_thu_tuan(du, tk, 0);
  if m is not null then perform public.hcm_gui(e, '[Thử] ' || (m ->> 'tieu_de'), m ->> 'html', t || '/nhac-bai.html?t=' || tk || '&bat=0', 'thu'); end if;
  return e;
end $$;

-- Quyền: hàm nội bộ không ai gọi trực tiếp được; hàm cho ba mẹ, cho link email, cho admin mở đúng mức
revoke all on function public.hcm_cfg(text), public.hcm_khung(text, text, text, text, text), public.hcm_gui(text, text, text, text, text),
  public.hcm_quota(), public.hcm_con_quota(), public.hcm_nhom(text), public.hcm_thu_soan(text, text, text, text, text, uuid),
  public.hcm_gui_hang_doi(), public.hcm_thu_chao(text, uuid), public.hcm_chao(uuid), public.hcm_tg_chao(), public.hcm_thu_tuan(jsonb, uuid, int),
  public.hcm_gui_nhac_tuan() from public, anon, authenticated;
revoke all on function public.hcm_nhac_cua_toi(), public.hcm_dat_nhac(boolean), public.hcm_email_trang_thai(),
  public.hcm_dat_cau_hinh(text, text), public.hcm_gui_thu(), public.hcm_nhac_token(uuid, boolean),
  public.hcm_soan_xem(text, text, text, text, text), public.hcm_soan_thu(text, text, text, text),
  public.hcm_soan_gui(text, text, text, text, text), public.hcm_dot_dung(bigint) from public, anon;
grant execute on function public.hcm_nhac_cua_toi(), public.hcm_dat_nhac(boolean), public.hcm_email_trang_thai(),
  public.hcm_dat_cau_hinh(text, text), public.hcm_gui_thu(), public.hcm_soan_xem(text, text, text, text, text),
  public.hcm_soan_thu(text, text, text, text), public.hcm_soan_gui(text, text, text, text, text), public.hcm_dot_dung(bigint) to authenticated;
grant execute on function public.hcm_nhac_token(uuid, boolean) to anon, authenticated;

-- Lịch gửi (giờ máy chủ là UTC, Việt Nam = UTC+7):
-- 1) Nhắc tuần: tối Chủ nhật 19:00–21:00, gửi bù tối Thứ Hai và Thứ Ba. Mỗi 2 phút 1 email (tối đa ~90 email/tối).
-- 2) Hàng đợi bộ soạn: 8:00–21:55 mỗi ngày, mỗi 5 phút tối đa 5 email (~60/giờ, dưới giới hạn 150/giờ của Mailtrap).
select cron.schedule('hcm-nhac-tuan', '*/2 12-14 * * 0,1,2', 'select public.hcm_gui_nhac_tuan()');
select cron.schedule('hcm-hang-doi', '*/5 1-14 * * *', 'select public.hcm_gui_hang_doi()');
