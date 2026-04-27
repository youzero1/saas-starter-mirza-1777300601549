'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  Briefcase,
  Building2,
  MapPin,
  DollarSign,
  Clock,
  Pencil,
  Trash2,
  Tag,
} from 'lucide-react';
import { getListing, getCategories, deleteListing } from '@/lib/api';
import type { Listing, Category } from '@/types';
import { STATUS_LABELS, STATUS_COLORS, CATEGORY_COLORS } from '@/lib/constants';
import clsx from 'clsx';

export default function ListingDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [listing, setListing] = useState<Listing | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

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
        setError('Listing not found or failed to load.');
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [params.id]);

  async function handleDelete() {
    if (!listing) return;
    try {
      setDeleting(true);
      await deleteListing(listing.id);
      router.push('/');
    } catch {
      setError('Failed to delete listing.');
      setDeleting(false);
      setShowConfirm(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-brand-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (error || !listing) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 text-lg">{error || 'Listing not found'}</p>
          <Link href="/" className="btn-primary mt-4 inline-flex">
            <ArrowLeft className="w-4 h-4" /> Back to Listings
          </Link>
        </div>
      </div>
    );
  }

  const category = categories.find((c) => c.id === listing.category_id);
  const statusColor = STATUS_COLORS[listing.status] || 'bg-gray-100 text-gray-700';
  const catColor = category ? CATEGORY_COLORS[category.name] || 'bg-blue-50 text-blue-700' : 'bg-gray-50 text-gray-600';

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <Link href="/" className="text-gray-500 hover:text-gray-700">
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
                <Briefcase className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold text-gray-900">JobBoard</span>
            </div>
            <div className="flex items-center gap-2">
              <Link href={`/listings/${listing.id}/edit`} className="btn-secondary">
                <Pencil className="w-4 h-4" />
                Edit
              </Link>
              <button
                onClick={() => setShowConfirm(true)}
                className="btn-danger"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            {error}
          </div>
        )}

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Hero section */}
          <div className="bg-gradient-to-r from-brand-600 to-brand-800 px-8 py-10">
            <div className="flex flex-wrap gap-2 mb-4">
              {category && (
                <span className={clsx('text-xs font-semibold px-3 py-1 rounded-full', catColor)}>
                  <Tag className="w-3 h-3 inline mr-1" />
                  {category.name}
                </span>
              )}
              <span className={clsx('text-xs font-semibold px-3 py-1 rounded-full', statusColor)}>
                {STATUS_LABELS[listing.status]}
              </span>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">{listing.title}</h1>
            <div className="flex items-center gap-2 text-brand-200">
              <Building2 className="w-5 h-5" />
              <span className="text-lg">{listing.company}</span>
            </div>
          </div>

          {/* Meta info */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 px-8 py-5 border-b border-gray-100 bg-gray-50">
            {listing.location && (
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4 text-brand-500" />
                <span>{listing.location}</span>
              </div>
            )}
            {listing.salary && (
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <DollarSign className="w-4 h-4 text-brand-500" />
                <span>{listing.salary}</span>
              </div>
            )}
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Clock className="w-4 h-4 text-brand-500" />
              <span>Posted {new Date(listing.created_at).toLocaleDateString()}</span>
            </div>
            {listing.updated_at && listing.updated_at !== listing.created_at && (
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Clock className="w-4 h-4" />
                <span>Updated {new Date(listing.updated_at).toLocaleDateString()}</span>
              </div>
            )}
          </div>

          {/* Description */}
          <div className="px-8 py-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Job Description</h2>
            <div className="prose prose-gray max-w-none">
              <p className="text-gray-600 whitespace-pre-wrap leading-relaxed">{listing.description}</p>
            </div>
          </div>
        </div>
      </main>

      {/* Confirm Delete Modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Delete Listing?</h3>
            <p className="text-gray-500 text-sm mb-6">
              Are you sure you want to delete <strong>{listing.title}</strong>? This action cannot be undone.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowConfirm(false)}
                className="btn-secondary"
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="btn-danger"
                disabled={deleting}
              >
                {deleting ? 'Deleting…' : 'Yes, Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
