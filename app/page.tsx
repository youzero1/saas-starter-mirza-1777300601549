'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Briefcase, Plus, Search, MapPin, Building2, DollarSign, Clock } from 'lucide-react';
import { getListings, getCategories } from '@/lib/api';
import type { Listing, Category } from '@/types';
import { STATUS_LABELS, STATUS_COLORS, CATEGORY_COLORS } from '@/lib/constants';
import clsx from 'clsx';

export default function HomePage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const [listingsData, categoriesData] = await Promise.all([
          getListings(),
          getCategories(),
        ]);
        setListings(listingsData);
        setCategories(categoriesData);
      } catch (err) {
        setError('Failed to load listings. Please check your Supabase configuration.');
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const filtered = listings.filter((l) => {
    const matchCat = selectedCategory === 'all' || l.category_id === selectedCategory;
    const matchStatus = selectedStatus === 'all' || l.status === selectedStatus;
    const q = searchQuery.toLowerCase();
    const matchSearch =
      !q ||
      l.title.toLowerCase().includes(q) ||
      l.company.toLowerCase().includes(q) ||
      (l.location && l.location.toLowerCase().includes(q));
    return matchCat && matchStatus && matchSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-brand-600 rounded-lg flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">JobBoard</span>
            </div>
            <Link href="/listings/new" className="btn-primary">
              <Plus className="w-4 h-4" />
              Post a Job
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-700 to-brand-900 text-white py-14 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">Find Your Next Opportunity</h1>
          <p className="text-brand-200 text-lg mb-8">Browse hundreds of job listings across all industries</p>
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search jobs, companies, locations…"
              value={searchQuery}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl text-gray-900 text-base shadow-lg focus:outline-none focus:ring-2 focus:ring-brand-400"
            />
          </div>
        </div>
      </section>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          {/* Category tabs */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory('all')}
              className={clsx(
                'px-4 py-1.5 rounded-full text-sm font-medium transition-colors',
                selectedCategory === 'all'
                  ? 'bg-brand-600 text-white'
                  : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
              )}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={clsx(
                  'px-4 py-1.5 rounded-full text-sm font-medium transition-colors',
                  selectedCategory === cat.id
                    ? 'bg-brand-600 text-white'
                    : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Status filter */}
          <select
            value={selectedStatus}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSelectedStatus(e.target.value)}
            className="input-field w-auto min-w-[140px]"
          >
            <option value="all">All Statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="filled">Filled</option>
          </select>
        </div>

        {/* Results count */}
        <p className="text-sm text-gray-500 mt-4">
          {loading ? 'Loading…' : `${filtered.length} listing${filtered.length !== 1 ? 's' : ''} found`}
        </p>
      </div>

      {/* Listings */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="card animate-pulse">
                <div className="h-5 bg-gray-200 rounded w-3/4 mb-3" />
                <div className="h-4 bg-gray-100 rounded w-1/2 mb-6" />
                <div className="h-4 bg-gray-100 rounded w-2/3" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-20">
            <div className="text-red-500 text-5xl mb-4">⚠️</div>
            <p className="text-gray-600 text-lg">{error}</p>
            <p className="text-gray-400 text-sm mt-2">Make sure your Supabase environment variables are configured correctly.</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <Briefcase className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No listings found</p>
            <p className="text-gray-400 text-sm mt-1">Try adjusting your filters or post a new job</p>
            <Link href="/listings/new" className="btn-primary mt-6 inline-flex">
              <Plus className="w-4 h-4" /> Post a Job
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((listing) => (
              <ListingCard key={listing.id} listing={listing} categories={categories} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

function ListingCard({ listing, categories }: { listing: Listing; categories: Category[] }) {
  const category = categories.find((c) => c.id === listing.category_id);
  const statusColor = STATUS_COLORS[listing.status] || 'bg-gray-100 text-gray-700';
  const catColor = category ? CATEGORY_COLORS[category.name] || 'bg-blue-50 text-blue-700' : 'bg-gray-50 text-gray-600';

  return (
    <Link href={`/listings/${listing.id}`} className="card block group">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2 flex-wrap">
          {category && (
            <span className={clsx('text-xs font-medium px-2.5 py-0.5 rounded-full', catColor)}>
              {category.name}
            </span>
          )}
          <span className={clsx('text-xs font-medium px-2.5 py-0.5 rounded-full', statusColor)}>
            {STATUS_LABELS[listing.status]}
          </span>
        </div>
      </div>

      <h3 className="text-base font-semibold text-gray-900 group-hover:text-brand-600 transition-colors mb-1 line-clamp-2">
        {listing.title}
      </h3>

      <div className="flex items-center gap-1.5 text-sm text-gray-500 mb-4">
        <Building2 className="w-4 h-4 shrink-0" />
        <span className="truncate">{listing.company}</span>
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-gray-400">
        {listing.location && (
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            {listing.location}
          </span>
        )}
        {listing.salary && (
          <span className="flex items-center gap-1">
            <DollarSign className="w-3.5 h-3.5" />
            {listing.salary}
          </span>
        )}
        <span className="flex items-center gap-1 ml-auto">
          <Clock className="w-3.5 h-3.5" />
          {new Date(listing.created_at).toLocaleDateString()}
        </span>
      </div>
    </Link>
  );
}
