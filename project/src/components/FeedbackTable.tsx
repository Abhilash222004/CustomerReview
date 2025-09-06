import React, { useState } from 'react';
import { ChevronUp, ChevronDown, Filter } from 'lucide-react';
import { Feedback } from '../types';
import { StarRating } from './StarRating';

interface FeedbackTableProps {
  feedbacks: Feedback[];
}

type SortField = 'name' | 'rating' | 'timestamp';
type SortDirection = 'asc' | 'desc';

export const FeedbackTable: React.FC<FeedbackTableProps> = ({ feedbacks }) => {
  const [sortField, setSortField] = useState<SortField>('timestamp');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [filterRating, setFilterRating] = useState<number | null>(null);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const filteredFeedbacks = feedbacks.filter(feedback => 
    filterRating === null || feedback.rating === filterRating
  );

  const sortedFeedbacks = [...filteredFeedbacks].sort((a, b) => {
    let aValue: any = a[sortField];
    let bValue: any = b[sortField];

    if (sortField === 'timestamp') {
      aValue = new Date(aValue).getTime();
      bValue = new Date(bValue).getTime();
    }

    if (sortDirection === 'asc') {
      return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
    } else {
      return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
    }
  });

  const SortButton: React.FC<{ field: SortField; children: React.ReactNode }> = ({
    field,
    children
  }) => (
    <button
      onClick={() => handleSort(field)}
      className="flex items-center gap-2 font-medium text-gray-700 hover:text-gray-900 transition-colors"
    >
      {children}
      {sortField === field ? (
        sortDirection === 'asc' ? (
          <ChevronUp className="w-4 h-4" />
        ) : (
          <ChevronDown className="w-4 h-4" />
        )
      ) : (
        <div className="w-4 h-4" />
      )}
    </button>
  );

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="text-2xl font-bold text-gray-900">All Feedback</h2>
          
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <select
              value={filterRating || ''}
              onChange={(e) => setFilterRating(e.target.value ? Number(e.target.value) : null)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Ratings</option>
              {[5, 4, 3, 2, 1].map(rating => (
                <option key={rating} value={rating}>
                  {rating} Star{rating !== 1 ? 's' : ''}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {sortedFeedbacks.length === 0 ? (
        <div className="p-12 text-center">
          <p className="text-gray-500 text-lg">
            {feedbacks.length === 0 
              ? "No feedback submitted yet. Be the first to share your thoughts!"
              : "No feedback matches the current filter."
            }
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left">
                  <SortButton field="name">Name</SortButton>
                </th>
                <th className="px-6 py-4 text-left">
                  <SortButton field="rating">Rating</SortButton>
                </th>
                <th className="px-6 py-4 text-left">Comments</th>
                <th className="px-6 py-4 text-left">
                  <SortButton field="timestamp">Date</SortButton>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {sortedFeedbacks.map((feedback) => (
                <tr key={feedback.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-medium text-gray-900">{feedback.name}</p>
                  </td>
                  <td className="px-6 py-4">
                    <StarRating rating={feedback.rating} readonly size="sm" />
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-700 max-w-md">{feedback.comment}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-gray-500">
                      {new Date(feedback.timestamp).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};