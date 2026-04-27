'use client';

import { useState } from 'react';
import type { Category, ListingFormData } from '@/types';

interface ListingFormProps {
  categories: Category[];
  onSubmit: (data: ListingFormData) => void;
  loading?: boolean;
  submitLabel?: string;
  defaultValues?: ListingFormData;
}

const DEFAULT_FORM: ListingFormData = {
  title: '',
  company: '',
  description: '',
  category_id: '',
  location: '',
  salary: '',
  status: 'active',
};

export default function ListingForm({
  categories,
  onSubmit,
  loading = false,
  submitLabel = 'Submit',
  defaultValues,
}: ListingFormProps) {
  const [form, setForm] = useState<ListingFormData>(defaultValues || DEFAULT_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ListingFormData, string>>>({});

  function validate(): boolean {
    const newErrors: Partial<Record<keyof ListingFormData, string>> = {};
    if (!form.title.trim()) newErrors.title = 'Title is required';
    if (!form.company.trim()) newErrors.company = 'Company is required';
    if (!form.description.trim()) newErrors.description = 'Description is required';
    if (!form.category_id) newErrors.category_id = 'Category is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleChange(field: keyof ListingFormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(form);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Title */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Job Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={form.title}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange('title', e.target.value)}
          placeholder="e.g. Senior Frontend Engineer"
          className={`input-field ${errors.title ? 'border-red-400 focus:ring-red-300' : ''}`}
        />
        {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title}</p>}
      </div>

      {/* Company */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Company <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={form.company}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange('company', e.target.value)}
          placeholder="e.g. Acme Corp"
          className={`input-field ${errors.company ? 'border-red-400 focus:ring-red-300' : ''}`}
        />
        {errors.company && <p className="text-xs text-red-500 mt-1">{errors.company}</p>}
      </div>

      {/* Category */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Category <span className="text-red-500">*</span>
        </label>
        <select
          value={form.category_id}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) => handleChange('category_id', e.target.value)}
          className={`input-field ${errors.category_id ? 'border-red-400 focus:ring-red-300' : ''}`}
        >
          <option value="">Select a category…</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
        {errors.category_id && <p className="text-xs text-red-500 mt-1">{errors.category_id}</p>}
      </div>

      {/* Location & Salary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
          <input
            type="text"
            value={form.location}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange('location', e.target.value)}
            placeholder="e.g. Remote, New York, NY"
            className="input-field"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Salary</label>
          <input
            type="text"
            value={form.salary}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange('salary', e.target.value)}
            placeholder="e.g. $80,000 – $120,000"
            className="input-field"
          />
        </div>
      </div>

      {/* Status */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
        <div className="flex gap-3">
          {(['active', 'inactive', 'filled'] as const).map((s) => (
            <label
              key={s}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg border cursor-pointer transition-colors ${
                form.status === s
                  ? 'border-brand-500 bg-brand-50 text-brand-700'
                  : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              <input
                type="radio"
                name="status"
                value={s}
                checked={form.status === s}
                onChange={() => handleChange('status', s)}
                className="sr-only"
              />
              <span className="text-sm font-medium capitalize">{s}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Job Description <span className="text-red-500">*</span>
        </label>
        <textarea
          value={form.description}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => handleChange('description', e.target.value)}
          rows={8}
          placeholder="Describe the role, responsibilities, requirements, and benefits…"
          className={`input-field resize-none ${errors.description ? 'border-red-400 focus:ring-red-300' : ''}`}
        />
        {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description}</p>}
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 pt-2">
        <button type="button" onClick={() => window.history.back()} className="btn-secondary">
          Cancel
        </button>
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Saving…' : submitLabel}
        </button>
      </div>
    </form>
  );
}
