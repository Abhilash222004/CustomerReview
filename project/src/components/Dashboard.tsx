import React from 'react';
import { Star, MessageSquare, TrendingUp } from 'lucide-react';
import { DashboardStats } from '../types';
import { RatingChart } from './RatingChart';

interface DashboardProps {
  stats: DashboardStats;
}

export const Dashboard: React.FC<DashboardProps> = ({ stats }) => {
  const { totalFeedbacks, averageRating, ratingDistribution } = stats;

  const StatCard: React.FC<{
    title: string;
    value: string | number;
    icon: React.ReactNode;
    color: string;
  }> = ({ title, value, icon, color }) => (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
        </div>
        <div className={`p-3 rounded-full ${color}`}>
          {icon}
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Dashboard Overview</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          title="Total Feedbacks"
          value={totalFeedbacks}
          icon={<MessageSquare className="w-6 h-6 text-white" />}
          color="bg-blue-500"
        />
        
        <StatCard
          title="Average Rating"
          value={averageRating.toFixed(1)}
          icon={<Star className="w-6 h-6 text-white" />}
          color="bg-yellow-500"
        />
        
        <StatCard
          title="Response Rate"
          value="100%"
          icon={<TrendingUp className="w-6 h-6 text-white" />}
          color="bg-green-500"
        />
      </div>

      <RatingChart
        ratingDistribution={ratingDistribution}
        totalFeedbacks={totalFeedbacks}
      />
    </div>
  );
};