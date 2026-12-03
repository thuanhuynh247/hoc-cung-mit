-- Học cùng Mít: bảng lưu tiến độ các bé theo tài khoản Gmail của ba mẹ.
-- Chạy một lần trong Supabase > SQL Editor (dùng chung project với Mít Hướng Nghiệp).
-- Mỗi tài khoản chỉ đọc, ghi, xoá được dòng của chính mình (Row Level Security).

create table if not exists public.hcm_tien_do (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  du_lieu    jsonb not null default '{}'::jsonb,   -- { profiles: [...], deleted: [...] }
  dong_y_luc timestamptz,                          -- lúc ba mẹ bấm đồng ý lưu dữ liệu
  updated_at timestamptz not null default now()
);

alter table public.hcm_tien_do enable row level security;

drop policy if exists "hcm doc cua minh" on public.hcm_tien_do;
drop policy if exists "hcm them cua minh" on public.hcm_tien_do;
drop policy if exists "hcm sua cua minh" on public.hcm_tien_do;
drop policy if exists "hcm xoa cua minh" on public.hcm_tien_do;

create policy "hcm doc cua minh"  on public.hcm_tien_do for select using (auth.uid() = user_id);
create policy "hcm them cua minh" on public.hcm_tien_do for insert with check (auth.uid() = user_id);
create policy "hcm sua cua minh"  on public.hcm_tien_do for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "hcm xoa cua minh"  on public.hcm_tien_do for delete using (auth.uid() = user_id);

-- Giới hạn kích thước để tránh lạm dụng (khoảng 1 MB mỗi tài khoản).
alter table public.hcm_tien_do drop constraint if exists hcm_kich_thuoc;
alter table public.hcm_tien_do add constraint hcm_kich_thuoc check (pg_column_size(du_lieu) < 1000000);
