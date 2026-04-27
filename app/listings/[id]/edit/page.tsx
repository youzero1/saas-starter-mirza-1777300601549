'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Briefcase } from 'lucide-react';
import { getListing, getCategories, updateListing } from '@/lib/api';
import type { Category, Listing, ListingFormData } from '@/types';
import ListingForm from '@/components/ListingForm';

export default function EditListingPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [listing, setListing] = useState<Listing | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const [listingData, categoriesData] = await Promise.all([
          getListing(params.id),
          getCategories(),
        ]);
        setListing(listingData);
        setCategories(categoriesData);
      } catch {
        setError('Failed to load listing.');
      } finally {
        setFetchLoading(false);
      }
    }
    fetchData();
  }, [params.id]);

  async function handleSubmit(data: ListingFormData) {
    if (!listing) return;
    try {
      setLoading(true);
      setError(null);
      await updateListing(listing.id, data);
      router.push(`/listings/${listing.id}`);
    } catch {
      setError('Failed to update listing. Please try again.');
      setLoading(false);
    }
  }

  if (fetchLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-brand-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (error && !listing) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">{error}</p>
          <Link href="/" className="btn-primary mt-4 inline-flex">
            <ArrowLeft className="w-4 h-4" /> Back
          </Link>
        </div>
      </div>
    );
  }

  const defaultValues: ListingFormData | undefined = listing
    ? {
        title: listing.title,
        company: listing.company,
        description: listing.description,
        category_id: listing.category_id,
        location: listing.location || '',
        salary: listing.salary || '',
        status: listing.status,
      }
    : undefined;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16 gap-3">
            <Link href={`/listings/${params.id}`} className="text-gray-500 hover:text-gray-700">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
              <Briefcase className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold text-gray-900">JobBoard</span>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Edit Listing</h1>
          <p className="text-gray-500 mt-2">Update the details for this job listing</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            {error}
          </div>
        )}

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sm:p-8">
          {defaultValues && (
            <ListingForm
              categories={categories}
              onSubmit={handleSubmit}
              loading={loading}
              submitLabel="Save Changes"
              defaultValues={defaultValues}
            />
          )}
        </div>
      </main>
    </div>
  );
}
