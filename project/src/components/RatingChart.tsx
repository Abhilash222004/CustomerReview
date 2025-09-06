import React from 'react';

interface RatingChartProps {
  ratingDistribution: { [key: number]: number };
  totalFeedbacks: number;
}

export const RatingChart: React.FC<RatingChartProps> = ({
  ratingDistribution,
  totalFeedbacks
}) => {
  const maxCount = Math.max(...Object.values(ratingDistribution));
  const colors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-lime-500', 'bg-green-500'];

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-semibold text-gray-900 mb-6">Rating Distribution</h3>
      
      <div className="space-y-4">
        {[5, 4, 3, 2, 1].map((rating) => {
          const count = ratingDistribution[rating] || 0;
          const percentage = totalFeedbacks > 0 ? (count / totalFeedbacks) * 100 : 0;
          const barWidth = maxCount > 0 ? (count / maxCount) * 100 : 0;

          return (
            <div key={rating} className="flex items-center gap-4">
              <div className="flex items-center gap-2 w-16">
                <span className="text-sm font-medium text-gray-700">{rating}</span>
                <div className="w-4 h-4">
                  <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L0 6.91l6.564-.955L10 0l3.436 5.955L20 6.91l-5.245 4.635L15.878 18z"/>
                  </svg>
                </div>
              </div>
              
              <div className="flex-1 relative">
                <div className="w-full bg-gray-200 rounded-full h-8 relative overflow-hidden">
                  <div
                    className={`h-full ${colors[rating - 1]} rounded-full transition-all duration-500 ease-out flex items-center justify-end pr-3`}
                    style={{ width: `${barWidth}%` }}
                  >
                    {count > 0 && (
                      <span className="text-white text-sm font-medium">
                        {count}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="w-16 text-right">
                <span className="text-sm text-gray-600">
                  {percentage.toFixed(1)}%
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {totalFeedbacks === 0 && (
        <div className="text-center py-8 text-gray-500">
          <p>No feedback data yet</p>
        </div>
      )}
    </div>
  );
};