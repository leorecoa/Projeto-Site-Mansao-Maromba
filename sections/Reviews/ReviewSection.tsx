import React from 'react';
import { Star } from 'lucide-react';
import { Review, Theme } from '../../types';

interface ReviewSectionProps {
  reviews: Review[];
  activeTheme: Theme;
}

const ReviewSection: React.FC<ReviewSectionProps> = ({ reviews, activeTheme }) => {
  return (
    <section className="bg-white px-6 py-24">
      <div className="container mx-auto">
        <h2 className="mb-12 text-4xl font-black tracking-tight text-slate-900">
          Quem comprou, aprovou
        </h2>
        <div className="flex gap-6 overflow-x-auto pb-8 snap-x no-scrollbar">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="min-w-[300px] snap-center rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:min-w-[400px]"
            >
              <div className="flex justify-between items-center mb-6">
                <div className="flex text-blue-600">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      fill={i < review.rating ? activeTheme.primary : 'none'}
                      stroke={i < review.rating ? activeTheme.primary : 'gray'}
                    />
                  ))}
                </div>
                <span className="text-xs font-bold uppercase text-slate-500">{review.date}</span>
              </div>
              <p className="mb-8 text-lg italic text-slate-700">&ldquo;{review.comment}&rdquo;</p>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 font-bold text-blue-700">
                  {review.user[0]}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{review.user}</h4>
                  <p className="text-xs text-slate-500">Cliente verificado</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewSection;
