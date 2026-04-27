import { getSupabaseClient } from './supabase';
import type { Listing, Category, ListingFormData } from '@/types';

function getClient() {
  const client = getSupabaseClient();
  if (!client) {
    throw new Error('Supabase is not configured. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.');
  }
  return client;
}

export async function getListings(): Promise<Listing[]> {
  const supabase = getClient();
  const { data, error } = await supabase
    .from('listings')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data as Listing[];
}

export async function getListing(id: string): Promise<Listing> {
  const supabase = getClient();
  const { data, error } = await supabase
    .from('listings')
    .select('*')
    .eq('id', id)
    .single();
  if (error) throw error;
  return data as Listing;
}

export async function getCategories(): Promise<Category[]> {
  const supabase = getClient();
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('name', { ascending: true });
  if (error) throw error;
  return data as Category[];
}

export async function createListing(formData: ListingFormData): Promise<Listing> {
  const supabase = getClient();
  const { data, error } = await supabase
    .from('listings')
    .insert([{
      title: formData.title,
      company: formData.company,
      description: formData.description,
      category_id: formData.category_id,
      location: formData.location || null,
      salary: formData.salary || null,
      status: formData.status,
    }])
    .select()
    .single();
  if (error) throw error;
  return data as Listing;
}

export async function updateListing(id: string, formData: ListingFormData): Promise<Listing> {
  const supabase = getClient();
  const { data, error } = await supabase
    .from('listings')
    .update({
      title: formData.title,
      company: formData.company,
      description: formData.description,
      category_id: formData.category_id,
      location: formData.location || null,
      salary: formData.salary || null,
      status: formData.status,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data as Listing;
}

export async function deleteListing(id: string): Promise<void> {
  const supabase = getClient();
  const { error } = await supabase.from('listings').delete().eq('id', id);
  if (error) throw error;
}
