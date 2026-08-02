-- Allow guest checkouts by making user_id optional
ALTER TABLE public.orders ALTER COLUMN user_id DROP NOT NULL;

-- Add missing columns to orders
ALTER TABLE public.orders 
ADD COLUMN IF NOT EXISTS order_number text,
ADD COLUMN IF NOT EXISTS shipping_address jsonb,
ADD COLUMN IF NOT EXISTS payment_status text,
ADD COLUMN IF NOT EXISTS payment_id text;

-- Add missing columns to order_items
ALTER TABLE public.order_items
ADD COLUMN IF NOT EXISTS selected_scent text,
ADD COLUMN IF NOT EXISTS selected_color text;
