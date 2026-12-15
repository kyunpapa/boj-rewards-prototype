-- =====================================================================
-- BOJ Rewards prototype — Supabase schema
-- Same Supabase project as amazon-banner-board: reuses public.admins
-- and public.is_admin() created by that project's schema.sql.
-- Paste everything into Supabase > SQL Editor and Run. Safe to re-run.
-- =====================================================================

-- If this is a fresh project without amazon-banner-board, create the admin helpers too
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.admins where user_id = auth.uid()); $$;
grant execute on function public.is_admin() to anon, authenticated;

-- ---------------------------------------------------------------------
-- 1) Page copy: headings, hero text, button labels (key → value)
-- ---------------------------------------------------------------------
create table if not exists public.rewards_copy (
  key        text primary key check (key ~ '^[a-z0-9_]{1,40}$'),
  value      text not null default '' check (char_length(value) <= 600),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- 2) Repeating items per section
--    steps   : value = number, title, body
--    tiers   : title = tier name, value = requirement, body = benefits (one per line), icon = amber|jade|pearl|sapphire
--    earn    : value = gems, title = action, body = hover text, icon, cta = hover button
--    redeem  : title, value = cost, icon = gift|coupon|ticket
--    savings : value = discount, title = gems
--    faq     : title = question, body = answer
-- ---------------------------------------------------------------------
create table if not exists public.rewards_items (
  id         uuid primary key default gen_random_uuid(),
  section    text not null check (section in ('steps','tiers','earn','redeem','savings','faq')),
  sort       int  not null default 0,
  title      text check (title is null or char_length(title) <= 200),
  value      text check (value is null or char_length(value) <= 120),
  body       text check (body  is null or char_length(body)  <= 2000),
  icon       text check (icon  is null or char_length(icon)  <= 40),
  cta        text check (cta   is null or char_length(cta)   <= 60),
  visible    boolean not null default true,
  updated_at timestamptz not null default now()
);
create index if not exists rewards_items_section_sort_idx on public.rewards_items (section, sort);

-- ---------------------------------------------------------------------
-- 3) Row Level Security: anyone can read, only admins can write
-- ---------------------------------------------------------------------
alter table public.rewards_copy  enable row level security;
alter table public.rewards_items enable row level security;

drop policy if exists "rewards_copy read"   on public.rewards_copy;
drop policy if exists "rewards_copy admin"  on public.rewards_copy;
create policy "rewards_copy read"  on public.rewards_copy  for select to anon, authenticated using (true);
create policy "rewards_copy admin" on public.rewards_copy  for all    to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "rewards_items read"  on public.rewards_items;
drop policy if exists "rewards_items admin" on public.rewards_items;
create policy "rewards_items read"  on public.rewards_items for select to anon, authenticated using (true);
create policy "rewards_items admin" on public.rewards_items for all    to authenticated using (public.is_admin()) with check (public.is_admin());

grant select on public.rewards_copy, public.rewards_items to anon, authenticated;
grant insert, update, delete on public.rewards_copy, public.rewards_items to authenticated;

-- ---------------------------------------------------------------------
-- 4) Seed content (current BOJ Rewards page). Skipped if rows already exist.
-- ---------------------------------------------------------------------
insert into public.rewards_copy (key, value) values
  ('announcement', 'Save big on bestsellers & exclusive sets'),
  ('hero_eyebrow', 'Members Only'),
  ('hero_title', 'Welcome to BOJ Rewards'),
  ('hero_body', 'Earn gems every time you shop. Redeem them for full-sized skincare, discounts & gifts.'),
  ('hero_cta_primary', 'Sign Up'),
  ('hero_cta_secondary', 'Sign In'),
  ('how_title', 'How It Works'),
  ('tiers_title', 'VIP Tiers'),
  ('earn_title', 'Ways to Earn Gems'),
  ('redeem_title', 'Redeem for Rewards'),
  ('redeem_cta', 'Redeem Now'),
  ('savings_title', 'Convert Your Gems'),
  ('savings_sub', '80 Gems = $5 Off'),
  ('savings_body', 'Turn your gems into a discount code at checkout.'),
  ('refer_eyebrow', 'Refer a Friend'),
  ('refer_title', 'Give 20% Off, Get 150 Gems'),
  ('refer_body', 'Refer friends and they’ll get 20% off. Plus, you get 150 bonus gems.'),
  ('refer_cta_primary', 'Join'),
  ('refer_cta_secondary', 'Sign In'),
  ('faq_title', 'Frequently Asked Questions')
on conflict (key) do nothing;

insert into public.rewards_items (section, sort, title, value, body, icon, cta)
select * from (values
  ('steps', 1, 'Sign Up', '01', 'Get 50 gems as soon as you join.', null, null),
  ('steps', 2, 'Earn Gems', '02', 'Shop more, earn more.', null, null),
  ('steps', 3, 'Redeem Gems', '03', 'Get full-sized skincare and exclusive deals.', null, null),
  ('tiers', 1, 'Amber', 'Sign up', 'Early Access to Launches', 'amber', null),
  ('tiers', 2, 'Jade', 'After spending $300', 'Tier Upgrade Bonus: 100 Gems
Early Access to Launches', 'jade', null),
  ('tiers', 3, 'Pearl', 'After spending $600', 'Tier Upgrade Bonus: 200 Gems
Early Access to Launches', 'pearl', null),
  ('tiers', 4, 'Sapphire', 'After spending $1,000', 'Tier Upgrade Bonus: 300 Gems
Early Access to Launches
Annual VIP Gift', 'sapphire', null),
  ('earn', 1, 'Join Program', '50 Gems', 'Create an account and get 50 gems right away.', 'user', 'Sign Up'),
  ('earn', 2, 'Place an Order', '1 Gem per $1', 'Earn 1 gem for every $1 you spend.', 'bag', 'Shop Now'),
  ('earn', 3, 'Write a Review', 'Up to 150 Gems', 'Share how a product worked for you.', 'star', 'Write a Review'),
  ('earn', 4, 'Refer a Friend', '150 Gems', 'Your friend gets 20% off, you get 150 gems.', 'friends', 'Refer Now'),
  ('earn', 5, 'Follow on TikTok', '25 Gems', 'Follow @beautyofjoseon on TikTok.', 'tiktok', 'Follow'),
  ('earn', 6, 'Follow on Instagram', '25 Gems', 'Follow @beautyofjoseon on Instagram.', 'instagram', 'Follow'),
  ('earn', 7, 'Birthday Gems', '150 Gems', 'Add your birthday and get 150 gems on the day.', 'cake', 'Add Birthday'),
  ('earn', 8, 'Join BOJ Newsletter', '50 Gems', 'Get launches and offers in your inbox.', 'mail', 'Subscribe'),
  ('redeem', 1, 'Free Revive Eye Cream 30ml', '400 Gems', null, 'gift', null),
  ('redeem', 2, 'Free Glow Serum 60ml', '600 Gems', null, 'gift', null),
  ('redeem', 3, '10% Off', '300 Gems', null, 'coupon', null),
  ('redeem', 4, '15% Off', '500 Gems', null, 'coupon', null),
  ('redeem', 5, '20% Off', '800 Gems', null, 'coupon', null),
  ('savings', 1, '80 Gems', '$5 Off', null, null, null),
  ('savings', 2, '160 Gems', '$10 Off', null, null, null),
  ('savings', 3, '240 Gems', '$15 Off', null, null, null),
  ('faq', 1, 'What is the BOJ Rewards Program?', null, 'The BOJ Rewards Program is our way of showing appreciation to our valued customers. By participating, you can earn Gems with every purchase, which can be redeemed for special discounts, exclusive products, free shipping, and more. As you collect Gems and advance through tiers, you unlock even greater rewards!', null, null),
  ('faq', 2, 'Can I get Gems from my past orders before signing up?', null, 'Gems are only credited from the moment you officially join our rewards program. Once enrolled, you’ll start earning Gems on all future purchases.', null, null),
  ('faq', 3, 'How do I join the rewards program?', null, 'Click “Sign Up” at the top of this page and complete the sign-up. You’ll receive 50 Gems right away.', null, null),
  ('faq', 4, 'What benefits come with tier upgrades?', null, 'Extra Birthday Gems: Celebrate your special day with extra Gems, which increase as you move up the tiers. Exclusive Merchandise and More: Pearl and Sapphire tier members gain access to exclusive merchandise. Pearl & Sapphire members also receive an annual special gift.', null, null),
  ('faq', 5, 'Does my tier expire?', null, 'At the end of 12 months after achieving your current VIP tier, we will review whether the required spending amount was met over the past year to maintain your status. If not, you may be moved to a lower VIP tier.', null, null),
  ('faq', 6, 'Can I use more than one redeemed code per order?', null, 'No. Each order accepts only one redeemed code. Once a redeemed code has been used, it cannot be reused or applied to any other order.', null, null)
) as v(section, sort, title, value, body, icon, cta)
where not exists (select 1 from public.rewards_items);
