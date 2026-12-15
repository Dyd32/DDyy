-- Chạy 1 lần trong Supabase: SQL Editor → New query → dán toàn bộ → Run
create table if not exists public.lingomix_state (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null,
  updated_at bigint not null
);

alter table public.lingomix_state enable row level security;

-- Mỗi người chỉ đọc/ghi được dữ liệu của chính mình
drop policy if exists "own data" on public.lingomix_state;
create policy "own data" on public.lingomix_state
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Project Supabase mới có thể không tự cấp quyền bảng cho người dùng đã đăng nhập
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.lingomix_state to authenticated;
