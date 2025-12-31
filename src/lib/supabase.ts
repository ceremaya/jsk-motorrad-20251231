import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

console.log('Supabase init config:');
console.log('- URL:', supabaseUrl);
console.log('- Key exists:', !!supabaseKey);
console.log('- Key length:', supabaseKey?.length || 0);

if (!supabaseUrl || !supabaseKey) {
  const missingVars = [];
  if (!supabaseUrl) missingVars.push('VITE_SUPABASE_URL');
  if (!supabaseKey) missingVars.push('VITE_SUPABASE_ANON_KEY');
  throw new Error(`Missing Supabase environment variables: ${missingVars.join(', ')}`);
}

export const supabase = createClient(supabaseUrl, supabaseKey);
console.log('Supabase client created successfully');

// Database types
export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image_url: string;
  is_active: boolean;
  sort_order: number;
  created_at: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  short_description: string;
  price: number;
  sku: string;
  category_id: string;
  compatibility_info: {
    compatible_models: string[];
    years?: string[];
    [key: string]: any;
  } | null;
  images_urls: string[] | null;
  specifications: {
    [key: string]: any;
  } | null;
  stock_quantity?: number;
  status: string;
  is_featured: boolean;
  created_at: string;
}

export interface CartItem {
  id: string;
  user_id: string;
  product_id: string;
  quantity: number;
  product?: Product;
  created_at: string;
}

export interface Profile {
  id: string;
  user_id: string;
  first_name: string;
  last_name: string;
  phone?: string;
  address?: string;
  city?: string;
  country?: string;
  created_at: string;
}

export interface Order {
  id: string;
  user_id: string;
  stripe_payment_intent_id?: string;
  status: string;
  total_amount: number;
  currency: string;
  shipping_address?: any;
  billing_address?: any;
  customer_email?: string;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  price_at_time: number;
  product_name: string;
  product_image_url?: string;
  created_at: string;
}

// Auth helper functions
export async function getCurrentUser() {
  try {
    // First check if there's a session to avoid AuthSessionMissingError
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      // No session means user is not logged in - this is normal, not an error
      return null;
    }
    
    // If we have a session, get the user
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error) {
      // Only log actual errors, not session missing errors
      if (error.name !== 'AuthSessionMissingError') {
        console.error('Error getting user:', error);
      }
      return null;
    }
    return user;
  } catch (err) {
    // Silently handle any unexpected errors
    console.warn('getCurrentUser: unexpected error', err);
    return null;
  }
}

export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  });
  return { data, error };
}

export async function signUp(email: string, password: string) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${window.location.protocol}//${window.location.host}/auth/callback`
    }
  });
  return { data, error };
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  return { error };
}

// Database helper functions
export async function getCategories(): Promise<Category[]> {
  console.log('getCategories: Starting query...');
  
  try {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .eq('is_active', true)
      .order('display_order', { ascending: true });
    
    if (error) {
      console.error('getCategories: Supabase query error', error);
      throw new Error(`Database query failed: ${error.message}`);
    }
    
    console.log('getCategories: Query success, returned', data?.length || 0, 'categories');
    return data || [];
  } catch (err: any) {
    console.error('getCategories: Caught exception', err);
    throw err;
  }
}

export async function getProducts(categoryId?: string): Promise<Product[]> {
  console.log('getProducts: Starting query, categoryId:', categoryId);
  
  try {
    let query = supabase
      .from('products')
      .select('*')
      .eq('status', 'active')
      .order('is_featured', { ascending: false })
      .order('created_at', { ascending: false });
    
    if (categoryId) {
      query = query.eq('category_id', categoryId);
    }
    
    const { data, error } = await query;
    
    if (error) {
      console.error('getProducts: Supabase query error', error);
      throw new Error(`Database query failed: ${error.message}`);
    }
    
    console.log('getProducts: Query success, returned', data?.length || 0, 'products');
    return data || [];
  } catch (err: any) {
    console.error('getProducts: Caught exception', err);
    throw err;
  }
}

export async function getFeaturedProducts(): Promise<Product[]> {
  console.log('getFeaturedProducts: Starting query...');
  
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('status', 'active')
      .eq('is_featured', true)
      .order('created_at', { ascending: false })
      .limit(6);
    
    if (error) {
      console.error('getFeaturedProducts: Supabase query error', error);
      throw new Error(`Database query failed: ${error.message}`);
    }
    
    console.log('getFeaturedProducts: Query success, returned', data?.length || 0, 'products');
    return data || [];
  } catch (err: any) {
    console.error('getFeaturedProducts: Caught exception', err);
    throw err;
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  console.log('getProductBySlug: Query slug:', slug);
  
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('slug', slug)
      .eq('status', 'active')
      .maybeSingle();
    
    if (error) {
      console.error('getProductBySlug: Supabase query error', error);
      throw new Error(`Database query failed: ${error.message}`);
    }
    
    console.log('getProductBySlug: Query result', data ? 'product found' : 'product not found');
    return data;
  } catch (err: any) {
    console.error('getProductBySlug: Caught exception', err);
    throw err;
  }
}

export async function getCartItems(userId: string): Promise<CartItem[]> {
  const { data, error } = await supabase
    .from('cart')
    .select(`
      *,
      product:products(*)
    `)
    .eq('user_id', userId);
  
  if (error) throw error;
  return data || [];
}

export async function addToCart(userId: string, productId: string, quantity: number = 1) {
  // Check if item already exists in cart
  const { data: existingItem } = await supabase
    .from('cart')
    .select('*')
    .eq('user_id', userId)
    .eq('product_id', productId)
    .maybeSingle();
  
  if (existingItem) {
    // Update quantity
    const { data, error } = await supabase
      .from('cart')
      .update({ quantity: existingItem.quantity + quantity })
      .eq('id', existingItem.id)
      .select()
      .maybeSingle();
    
    return { data, error };
  } else {
    // Insert new item
    const { data, error } = await supabase
      .from('cart')
      .insert([{ user_id: userId, product_id: productId, quantity }])
      .select()
      .maybeSingle();
    
    return { data, error };
  }
}

export async function updateCartQuantity(cartItemId: string, quantity: number) {
  if (quantity <= 0) {
    return removeFromCart(cartItemId);
  }
  
  const { data, error } = await supabase
    .from('cart')
    .update({ quantity })
    .eq('id', cartItemId)
    .select()
    .maybeSingle();
  
  return { data, error };
}

export async function removeFromCart(cartItemId: string) {
  const { error } = await supabase
    .from('cart')
    .delete()
    .eq('id', cartItemId);
  
  return { error };
}

export async function clearCart(userId: string) {
  const { error } = await supabase
    .from('cart')
    .delete()
    .eq('user_id', userId);
  
  return { error };
}

// Order functions
export async function getUserOrders(userId: string): Promise<Order[]> {
  const { data, error } = await supabase
    .from('orders')
    .select(`
      *,
      order_items (*)
    `)
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return data || [];
}

export async function createOrder(orderData: Partial<Order>): Promise<Order> {
  const { data, error } = await supabase
    .from('orders')
    .insert([orderData])
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

export async function updateOrderStatus(orderId: string, status: string) {
  const { data, error } = await supabase
    .from('orders')
    .update({ 
      status,
      updated_at: new Date().toISOString()
    })
    .eq('id', orderId)
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

// Search function
export async function searchProducts(query: string): Promise<Product[]> {
  console.log('searchProducts: Search query:', query);
  
  if (!query || query.trim().length === 0) {
    return [];
  }
  
  try {
    const searchTerm = query.trim().toLowerCase();
    
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('status', 'active')
      .or(`name.ilike.%${searchTerm}%,description.ilike.%${searchTerm}%,sku.ilike.%${searchTerm}%,short_description.ilike.%${searchTerm}%`)
      .order('is_featured', { ascending: false })
      .order('created_at', { ascending: false })
      .limit(50);
    
    if (error) {
      console.error('searchProducts: Supabase query error', error);
      throw new Error(`Search failed: ${error.message}`);
    }
    
    console.log('searchProducts: Search success, returned', data?.length || 0, 'products');
    return data || [];
  } catch (err: any) {
    console.error('searchProducts: Caught exception', err);
    throw err;
  }
}

// Profile functions
export async function getUserProfile(userId: string): Promise<Profile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('user_id', userId)
    .maybeSingle();
  
  if (error && error.code !== 'PGRST116') {
    throw error;
  }
  return data;
}

export async function updateUserProfile(userId: string, profileData: Partial<Profile>): Promise<Profile> {
  const { data, error } = await supabase
    .from('profiles')
    .upsert({
      user_id: userId,
      ...profileData,
      updated_at: new Date().toISOString()
    })
    .select()
    .single();
  
  if (error) throw error;
  return data;
}