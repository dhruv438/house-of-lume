export interface User {
  id: string;
  name: string;
  email: string;
  role: 'super_admin' | 'admin' | 'customer';
  phone?: string;
  avatar_url?: string;
  created_at: string;
}

export interface Address {
  id: string;
  user_id: string;
  full_name: string;
  phone: string;
  address_line1: string;
  address_line2?: string;
  city: string;
  state: string;
  pincode: string;
  is_default: boolean;
}
