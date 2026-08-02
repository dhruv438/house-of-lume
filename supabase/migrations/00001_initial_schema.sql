-- Create profiles table (extends Supabase auth.users)
create table public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  full_name text,
  role text default 'customer' check (role in ('admin', 'customer')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create categories table
create table public.categories (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  slug text not null unique,
  image_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create products table
create table public.products (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  slug text not null unique,
  description text,
  price numeric not null,
  original_price numeric,
  stock integer default 0 not null,
  category_id uuid references public.categories(id) on delete set null,
  image text,
  images text[] default '{}',
  is_new boolean default false,
  is_best_seller boolean default false,
  is_featured boolean default false,
  scent_family text,
  scent_notes text[] default '{}',
  burn_time text,
  rating numeric default 0,
  review_count integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create product_variants table
create table public.product_variants (
  id uuid default gen_random_uuid() primary key,
  product_id uuid references public.products(id) on delete cascade not null,
  scent text,
  color text,
  stock integer default 0 not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create carts table
create table public.carts (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(user_id)
);

-- Create cart_items table
create table public.cart_items (
  id uuid default gen_random_uuid() primary key,
  cart_id uuid references public.carts(id) on delete cascade not null,
  product_id uuid references public.products(id) on delete cascade not null,
  variant_id uuid references public.product_variants(id) on delete set null,
  quantity integer default 1 not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create orders table
create table public.orders (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  total_amount numeric not null,
  status text default 'pending' check (status in ('pending', 'processing', 'shipped', 'delivered', 'cancelled')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create order_items table
create table public.order_items (
  id uuid default gen_random_uuid() primary key,
  order_id uuid references public.orders(id) on delete cascade not null,
  product_id uuid references public.products(id) on delete set null,
  variant_id uuid references public.product_variants(id) on delete set null,
  quantity integer not null,
  price_at_time numeric not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create reviews table
create table public.reviews (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  product_id uuid references public.products(id) on delete cascade not null,
  rating integer check (rating >= 1 and rating <= 5) not null,
  comment text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Set up Row Level Security (RLS)

-- Enable RLS on all tables
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.carts enable row level security;
alter table public.cart_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.reviews enable row level security;

-- Profiles: Users can read and update their own profile. Admins can read all.
create policy "Users can view own profile" on public.profiles for select using ( auth.uid() = id );
create policy "Users can update own profile" on public.profiles for update using ( auth.uid() = id );

-- Categories: Anyone can read, only admins can modify.
create policy "Categories are viewable by everyone" on public.categories for select using (true);
create policy "Categories are insertable by admins" on public.categories for insert with check (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);
create policy "Categories are updatable by admins" on public.categories for update using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);
create policy "Categories are deletable by admins" on public.categories for delete using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- Products: Anyone can read, only admins can modify.
create policy "Products are viewable by everyone" on public.products for select using (true);
create policy "Products are insertable by admins" on public.products for insert with check (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);
create policy "Products are updatable by admins" on public.products for update using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);
create policy "Products are deletable by admins" on public.products for delete using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- Product Variants: Anyone can read, only admins can modify.
create policy "Product Variants are viewable by everyone" on public.product_variants for select using (true);
create policy "Product Variants are insertable by admins" on public.product_variants for insert with check (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);
create policy "Product Variants are updatable by admins" on public.product_variants for update using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);
create policy "Product Variants are deletable by admins" on public.product_variants for delete using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- Carts: Users can read/write their own cart.
create policy "Users can view own cart" on public.carts for select using (auth.uid() = user_id);
create policy "Users can insert own cart" on public.carts for insert with check (auth.uid() = user_id);
create policy "Users can update own cart" on public.carts for update using (auth.uid() = user_id);
create policy "Users can delete own cart" on public.carts for delete using (auth.uid() = user_id);

-- Cart Items: Users can read/write their own cart items.
create policy "Users can view own cart items" on public.cart_items for select using (
  exists (select 1 from public.carts where carts.id = cart_items.cart_id and carts.user_id = auth.uid())
);
create policy "Users can insert own cart items" on public.cart_items for insert with check (
  exists (select 1 from public.carts where carts.id = cart_items.cart_id and carts.user_id = auth.uid())
);
create policy "Users can update own cart items" on public.cart_items for update using (
  exists (select 1 from public.carts where carts.id = cart_items.cart_id and carts.user_id = auth.uid())
);
create policy "Users can delete own cart items" on public.cart_items for delete using (
  exists (select 1 from public.carts where carts.id = cart_items.cart_id and carts.user_id = auth.uid())
);

-- Orders: Users can read their own orders. Admins can read/update all.
create policy "Users can view own orders" on public.orders for select using ( auth.uid() = user_id );
create policy "Admins can view all orders" on public.orders for select using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);
create policy "Users can insert own orders" on public.orders for insert with check ( auth.uid() = user_id );
create policy "Admins can update orders" on public.orders for update using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- Order Items: Users can read their own order items.
create policy "Users can view own order items" on public.order_items for select using (
  exists (select 1 from public.orders where orders.id = order_items.order_id and orders.user_id = auth.uid())
);
create policy "Admins can view all order items" on public.order_items for select using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);
create policy "Users can insert own order items" on public.order_items for insert with check (
  exists (select 1 from public.orders where orders.id = order_items.order_id and orders.user_id = auth.uid())
);

-- Reviews: Anyone can read, users can insert/update their own.
create policy "Reviews are viewable by everyone" on public.reviews for select using (true);
create policy "Users can insert own reviews" on public.reviews for insert with check ( auth.uid() = user_id );
create policy "Users can update own reviews" on public.reviews for update using ( auth.uid() = user_id );
create policy "Users can delete own reviews" on public.reviews for delete using ( auth.uid() = user_id );

-- Create trigger to automatically create a profile when a new user signs up
create or replace function public.handle_new_user()
returns trigger as $$
declare
  assigned_role text;
begin
  if new.email in ('dhruvrakshit3@gmail.com', 'houseoflume98@gmail.com') then
    assigned_role := 'admin';
  else
    assigned_role := 'customer';
  end if;

  insert into public.profiles (id, full_name, role)
  values (new.id, new.raw_user_meta_data->>'full_name', assigned_role);
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
