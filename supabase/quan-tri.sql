-- Học cùng Mít: trang quản trị (quan-tri.html). Chạy MỘT LẦN trong Supabase > SQL Editor.
-- Bước duy nhất cần sửa: thay Gmail ở dòng INSERT cuối file bằng Gmail admin của anh.
-- Admin chỉ xem số liệu tổng hợp (không xem email, không xem dữ liệu từng gia đình) và được gỡ một bé khỏi bảng xếp hạng.

create table if not exists public.hcm_admin (email text primary key);
alter table public.hcm_admin enable row level security;   -- không có policy: người dùng thường không đọc được bảng này
revoke all on public.hcm_admin from anon, authenticated;

create or replace function public.hcm_la_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.hcm_admin where lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));
$$;

create or replace function public.hcm_thong_ke() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare
  vn date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
  r jsonb;
begin
  if not public.hcm_la_admin() then raise exception 'Không có quyền quản trị'; end if;
  with be as (
    select t.user_id, p.value as h from public.hcm_tien_do t, jsonb_array_elements(coalesce(t.du_lieu -> 'profiles', '[]'::jsonb)) p
  ), ngay as (
    select d::date as ngay from generate_series(vn - 13, vn, interval '1 day') d
  )
  select jsonb_build_object(
    'gia_dinh',      (select count(*) from public.hcm_tien_do),
    'gia_dinh_moi7', (select count(*) from public.hcm_tien_do where coalesce(dong_y_luc, updated_at) >= now() - interval '7 days'),
    'hoat_dong_hom_nay', (select count(*) from public.hcm_tien_do where (updated_at at time zone 'Asia/Ho_Chi_Minh')::date = vn),
    'hoat_dong_7',   (select count(*) from public.hcm_tien_do where updated_at >= now() - interval '7 days'),
    'so_be',         (select count(*) from be),
    'be_theo_lop',   (select coalesce(jsonb_object_agg(k, n), '{}'::jsonb) from (select coalesce(h ->> 'grade', '2') k, count(*) n from be group by 1) x),
    'luot_14_ngay',  (select jsonb_agg(jsonb_build_object('ngay', ngay, 'luot', (select coalesce(sum((h -> 'days' ->> to_char(ngay, 'YYYY-MM-DD'))::int), 0) from be))) order by ngay) from ngay),
    'xep_hang',      (select count(*) from public.hcm_xep_hang),
    'xep_hang_theo_khoi', (select coalesce(jsonb_object_agg(khoi, n), '{}'::jsonb) from (select khoi, count(*) n from public.hcm_xep_hang group by 1) x)
  ) into r;
  return r;
end $$;

revoke all on function public.hcm_thong_ke() from public, anon;
grant execute on function public.hcm_la_admin() to authenticated;
grant execute on function public.hcm_thong_ke() to authenticated;

-- Admin được gỡ bé có tên không phù hợp khỏi bảng xếp hạng
drop policy if exists "xh admin xoa" on public.hcm_xep_hang;
create policy "xh admin xoa" on public.hcm_xep_hang for delete using (public.hcm_la_admin());

-- SỬA DÒNG NÀY: thay bằng Gmail admin (có thể thêm nhiều dòng cho nhiều admin)
insert into public.hcm_admin (email) values ('GMAIL_ADMIN@gmail.com') on conflict do nothing;
