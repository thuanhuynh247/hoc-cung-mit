-- Học cùng Mít: bảng xếp hạng theo khối lớp. Chạy một lần trong Supabase > SQL Editor.
-- Chỉ có dòng của bé được ba mẹ (đã đăng nhập) bật "tham gia bảng xếp hạng".
-- Ai cũng xem được bảng; mỗi tài khoản chỉ thêm, sửa, xoá dòng của các bé nhà mình.

create table if not exists public.hcm_xep_hang (
  id         text primary key check (id ~ '^p[a-z0-9]{4,24}$'),         -- mã hồ sơ bé (ngẫu nhiên)
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  khoi       smallint not null check (khoi between 1 and 5),
  ten        text not null check (char_length(ten) between 1 and 16),      -- tên gọi ở nhà
  con_vat    text not null default '' check (char_length(con_vat) <= 8),
  lop        text not null default '' check (char_length(lop) <= 8),        -- ví dụ 1A, 2/3
  truong     text not null default '' check (char_length(truong) <= 60),
  truong_key text not null default '' check (char_length(truong_key) <= 80),-- tên trường viết thường, bỏ dấu, để lọc "cùng trường"
  tinh       text not null default '' check (char_length(tinh) <= 30),
  tuan       date not null,                                                 -- thứ Hai của tuần đang tính
  mit_tuan   integer not null default 0 check (mit_tuan between 0 and 5000),
  mit_tong   integer not null default 0 check (mit_tong between 0 and 1000000),
  updated_at timestamptz not null default now()
);
create index if not exists hcm_xep_hang_tuan on public.hcm_xep_hang (khoi, tuan, mit_tuan desc);
create index if not exists hcm_xep_hang_tong on public.hcm_xep_hang (khoi, mit_tong desc);

alter table public.hcm_xep_hang enable row level security;
drop policy if exists "xh ai cung xem" on public.hcm_xep_hang;
drop policy if exists "xh them cua minh" on public.hcm_xep_hang;
drop policy if exists "xh sua cua minh" on public.hcm_xep_hang;
drop policy if exists "xh xoa cua minh" on public.hcm_xep_hang;
create policy "xh ai cung xem"   on public.hcm_xep_hang for select using (true);
create policy "xh them cua minh" on public.hcm_xep_hang for insert with check (auth.uid() = user_id);
create policy "xh sua cua minh"  on public.hcm_xep_hang for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "xh xoa cua minh"  on public.hcm_xep_hang for delete using (auth.uid() = user_id);
grant select on public.hcm_xep_hang to anon, authenticated;
grant insert, update, delete on public.hcm_xep_hang to authenticated;
