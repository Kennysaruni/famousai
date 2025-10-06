import React from 'react';
import { FeedbackForm } from './FeedbackForm';
import { MessageSquare } from 'lucide-react';

const AppLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      {/* Hero Background Image */}
      <div 
        className="absolute inset-0 opacity-20 bg-cover bg-center"
        style={{ backgroundImage: 'url(https://d64gsuwffb70l.cloudfront.net/68e3d84ba60946148dc7d56a_1759762558523_87182b6a.webp)' }}
      />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl">
              <MessageSquare className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-white mb-4">
            Feedback Form
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Share your thoughts with us. Your feedback will be generated as a professional Word document.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 w-full max-w-3xl backdrop-blur-sm">
          <FeedbackForm />
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-white/80">
          <p className="text-sm">
            Your feedback is important to us. The document will be automatically downloaded.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AppLayout;
