import React, { useState, useEffect } from 'react';
import { MessageSquare } from 'lucide-react';
import { FeedbackForm } from './components/FeedbackForm';
import { FeedbackTable } from './components/FeedbackTable';
import { Dashboard } from './components/Dashboard';
import { Feedback, DashboardStats } from './types';

function App() {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'submit' | 'view'>('dashboard');

  // Load feedbacks from localStorage on mount
  useEffect(() => {
    const savedFeedbacks = localStorage.getItem('customerFeedbacks');
    if (savedFeedbacks) {
      try {
        const parsed = JSON.parse(savedFeedbacks);
        const feedbacksWithDates = parsed.map((feedback: any) => ({
          ...feedback,
          timestamp: new Date(feedback.timestamp)
        }));
        setFeedbacks(feedbacksWithDates);
      } catch (error) {
        console.error('Error loading feedbacks:', error);
      }
    }
  }, []);

  // Save feedbacks to localStorage whenever feedbacks change
  useEffect(() => {
    localStorage.setItem('customerFeedbacks', JSON.stringify(feedbacks));
  }, [feedbacks]);

  const handleAddFeedback = (newFeedback: Omit<Feedback, 'id' | 'timestamp'>) => {
    const feedback: Feedback = {
      ...newFeedback,
      id: Date.now().toString(),
      timestamp: new Date()
    };
    
    setFeedbacks(prev => [feedback, ...prev]);
    setActiveTab('dashboard');
  };

  const calculateStats = (): DashboardStats => {
    const totalFeedbacks = feedbacks.length;
    const averageRating = totalFeedbacks > 0 
      ? feedbacks.reduce((sum, f) => sum + f.rating, 0) / totalFeedbacks 
      : 0;

    const ratingDistribution = feedbacks.reduce((acc, feedback) => {
      acc[feedback.rating] = (acc[feedback.rating] || 0) + 1;
      return acc;
    }, {} as { [key: number]: number });

    return {
      totalFeedbacks,
      averageRating,
      ratingDistribution
    };
  };

  const stats = calculateStats();

  const TabButton: React.FC<{
    id: 'dashboard' | 'submit' | 'view';
    children: React.ReactNode;
  }> = ({ id, children }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`px-4 py-2 font-medium text-sm rounded-lg transition-colors ${
        activeTab === id
          ? 'bg-blue-600 text-white'
          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
      }`}
    >
      {children}
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <MessageSquare className="w-8 h-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">
                Customer Feedback Dashboard
              </h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap gap-2 mb-8">
          <TabButton id="dashboard">Dashboard</TabButton>
          <TabButton id="submit">Submit Feedback</TabButton>
          <TabButton id="view">View All Feedback</TabButton>
        </div>

        <div className="space-y-8">
          {activeTab === 'dashboard' && (
            <Dashboard stats={stats} />
          )}

          {activeTab === 'submit' && (
            <div className="max-w-2xl">
              <FeedbackForm onSubmit={handleAddFeedback} />
            </div>
          )}

          {activeTab === 'view' && (
            <FeedbackTable feedbacks={feedbacks} />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;