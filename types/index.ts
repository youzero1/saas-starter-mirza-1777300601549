export interface Listing {
  id: string;
  title: string;
  company: string;
  description: string;
  category_id: string;
  location: string | null;
  salary: string | null;
  status: 'active' | 'inactive' | 'filled';
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  created_at: string;
}

export interface ListingFormData {
  title: string;
  company: string;
  description: string;
  category_id: string;
  location: string;
  salary: string;
  status: 'active' | 'inactive' | 'filled';
}
