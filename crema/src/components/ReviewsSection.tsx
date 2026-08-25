import React, { useState, useEffect } from 'react';
import { Star, MessageSquarePlus, CheckCircle2, User, Sparkles, X, Coffee, ThumbsUp, Trash2 } from 'lucide-react';
import { Review } from '../types';

const REVIEWS_STORAGE_KEY = 'crema_and_co_customer_reviews';

export const ReviewsSection: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>(() => {
    try {
      const saved = localStorage.getItem(REVIEWS_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Error reading reviews from localStorage', e);
    }
    return [];
  });

  const [filterRating, setFilterRating] = useState<number | 'all'>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [successToast, setSuccessToast] = useState(false);

  // Form states
  const [authorName, setAuthorName] = useState('');
  const [rating, setRating] = useState(5);
  const [favoriteItem, setFavoriteItem] = useState('');
  const [comment, setComment] = useState('');
  const [formError, setFormError] = useState('');

  // Persist reviews to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
    } catch (e) {
      console.error('Error saving reviews to localStorage', e);
    }
  }, [reviews]);

  // Statistics calculation
  const totalReviews = reviews.length;
  const averageRating = totalReviews > 0
    ? (reviews.reduce((acc, curr) => acc + curr.rating, 0) / totalReviews).toFixed(1)
    : '0.0';

  const starCounts = [5, 4, 3, 2, 1].map((stars) => ({
    stars,
    count: reviews.filter((r) => r.rating === stars).length,
    percentage: totalReviews > 0
      ? Math.round((reviews.filter((r) => r.rating === stars).length / totalReviews) * 100)
      : 0,
  }));

  const filteredReviews = reviews.filter((r) => {
    if (filterRating === 'all') return true;
    return r.rating === filterRating;
  });

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim()) {
      setFormError('Please enter your name.');
      return;
    }
    if (!comment.trim() || comment.trim().length < 5) {
      setFormError('Please write a brief review (at least 5 characters).');
      return;
    }

    const today = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      author: authorName.trim(),
      rating,
      date: today,
      favoriteItem: favoriteItem.trim() || undefined,
      comment: comment.trim(),
    };

    setReviews([newReview, ...reviews]);
    setAuthorName('');
    setFavoriteItem('');
    setComment('');
    setRating(5);
    setFormError('');
    setModalOpen(false);
    setSuccessToast(true);

    setTimeout(() => {
      setSuccessToast(false);
    }, 4000);
  };

  const handleDeleteReview = (id: string) => {
    setReviews(reviews.filter((r) => r.id !== id));
  };

  return (
    <section id="reviews" className="py-20 md:py-28 bg-[#FAF8F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#92C4DD]">
            <Star className="w-3.5 h-3.5 fill-[#92C4DD]" />
            <span>Customer Feedback</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#16425B] tracking-tight">
            Guest Reviews & Ratings
          </h2>
          <p className="text-sm sm:text-base text-[#6B5A50]">
            Have you visited us at Level 3, Hena Suvastu Skyline? Share your coffee or bakery experience with the community.
          </p>
        </div>

        {/* Rating Overview Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8E0D5] shadow-xs mb-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Left: Overall Score */}
            <div className="md:col-span-4 text-center md:text-left border-b md:border-b-0 md:border-r border-[#EAE2D7] pb-6 md:pb-0 md:pr-6 space-y-2">
              <div className="flex items-baseline justify-center md:justify-start gap-2">
                <span className="font-serif text-5xl sm:text-6xl font-bold text-[#16425B]">
                  {totalReviews > 0 ? averageRating : '—'}
                </span>
                {totalReviews > 0 && <span className="text-sm text-[#8C7D75]">/ 5.0</span>}
              </div>
              <div className="flex items-center justify-center md:justify-start gap-1 text-[#F59E0B]">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className={`w-5 h-5 ${
                      totalReviews > 0 && s <= Math.round(Number(averageRating))
                        ? 'fill-[#F59E0B] text-[#F59E0B]'
                        : 'text-slate-200'
                    }`}
                  />
                ))}
              </div>
              <p className="text-xs text-[#7A6B63]">
                {totalReviews === 0
                  ? 'No reviews submitted yet'
                  : `Based on ${totalReviews} verified guest ${totalReviews === 1 ? 'review' : 'reviews'}`}
              </p>
            </div>

            {/* Middle: Star Distribution */}
            <div className="md:col-span-5 space-y-2">
              {starCounts.map(({ stars, count, percentage }) => (
                <button
                  key={stars}
                  disabled={totalReviews === 0}
                  onClick={() => setFilterRating(filterRating === stars ? 'all' : stars)}
                  className={`w-full flex items-center gap-3 text-xs text-left group p-1 rounded-md transition-colors ${
                    totalReviews === 0
                      ? 'opacity-60 cursor-default'
                      : filterRating === stars
                      ? 'bg-[#EBF4F9] cursor-pointer'
                      : 'hover:bg-[#FAF8F5] cursor-pointer'
                  }`}
                >
                  <span className="w-12 font-medium text-[#5C4E46] flex items-center gap-1">
                    <span>{stars}</span>
                    <Star className="w-3 h-3 fill-[#F59E0B] text-[#F59E0B]" />
                  </span>
                  <div className="flex-1 h-2 rounded-full bg-[#EAE4DB] overflow-hidden">
                    <div
                      className="h-full bg-[#92C4DD] rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="w-8 text-right text-[#8C7D75] font-mono">{count}</span>
                </button>
              ))}
            </div>

            {/* Right: Write Review Trigger */}
            <div className="md:col-span-3 text-center md:text-right">
              <button
                id="open-review-modal-btn"
                onClick={() => setModalOpen(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#16425B] hover:bg-[#0E2E40] text-white font-medium text-sm shadow-xs transition-all hover:scale-102 cursor-pointer"
              >
                <MessageSquarePlus className="w-4 h-4 text-[#92C4DD]" />
                <span>Write a Review</span>
              </button>
              <p className="text-[11px] text-[#8C7D75] mt-2">
                Share your rating and feedback
              </p>
            </div>
          </div>
        </div>

        {/* Filter Indicator if active */}
        {filterRating !== 'all' && totalReviews > 0 && (
          <div className="flex items-center gap-2 mb-6 text-xs text-[#16425B]">
            <span>Showing {filterRating}-star reviews ({filteredReviews.length})</span>
            <button
              onClick={() => setFilterRating('all')}
              className="underline text-[#8C7D75] hover:text-[#16425B] cursor-pointer"
            >
              Clear filter
            </button>
          </div>
        )}

        {/* Reviews List or Empty State */}
        {reviews.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 sm:p-14 border border-[#E8E0D5] text-center max-w-xl mx-auto space-y-4 shadow-2xs">
            <div className="w-14 h-14 rounded-2xl bg-[#EBF4F9] text-[#16425B] flex items-center justify-center mx-auto">
              <Coffee className="w-7 h-7 text-[#92C4DD]" />
            </div>
            <div className="space-y-1">
              <h3 className="font-serif text-xl font-bold text-[#16425B]">
                Be the First to Review Crema & Co.
              </h3>
              <p className="text-xs sm:text-sm text-[#6F6057] leading-relaxed">
                Enjoyed a fresh brew, frappe, or cake slice at our Gulshan café? We would love to hear your thoughts!
              </p>
            </div>
            <button
              id="empty-state-write-review-btn"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#16425B] hover:bg-[#0E2E40] text-white text-xs font-semibold shadow-xs transition-all hover:scale-105 cursor-pointer"
            >
              <MessageSquarePlus className="w-4 h-4 text-[#92C4DD]" />
              <span>Leave the First Review</span>
            </button>
          </div>
        ) : filteredReviews.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 border border-[#E8E0D5] text-center space-y-2">
            <p className="text-sm text-[#6F6057]">
              No reviews found matching {filterRating} stars.
            </p>
            <button
              onClick={() => setFilterRating('all')}
              className="text-xs font-semibold text-[#16425B] underline"
            >
              View all reviews
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredReviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-white rounded-2xl p-6 border border-[#EAE3D8] shadow-2xs space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  {/* User & Rating row */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#92C4DD]/20 text-[#16425B] font-serif font-bold text-base flex items-center justify-center">
                        {rev.author.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm text-[#16425B]">{rev.author}</h4>
                        <span className="text-[11px] text-[#8C7D75]">{rev.date}</span>
                      </div>
                    </div>

                    {/* Stars */}
                    <div className="flex items-center gap-0.5 text-[#F59E0B]">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className={`w-3.5 h-3.5 ${
                            s <= rev.rating ? 'fill-[#F59E0B]' : 'text-slate-200'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Favorite Item Tag */}
                  {rev.favoriteItem && (
                    <div className="inline-block px-2.5 py-1 rounded-md bg-[#FAF7F2] text-[11px] font-medium text-[#5C4E46] border border-[#EAE2D7]">
                      <span className="text-[#92C4DD] mr-1">Ordered:</span>
                      {rev.favoriteItem}
                    </div>
                  )}

                  {/* Comment Text */}
                  <p className="text-xs sm:text-sm text-[#4A3D36] leading-relaxed">
                    “{rev.comment}”
                  </p>
                </div>

                <div className="pt-3 flex items-center justify-between text-[11px] text-[#8C7D75] border-t border-[#F2ECE1]">
                  <span>Crema & Co. • Gulshan Avenue</span>
                  <button
                    onClick={() => handleDeleteReview(rev.id)}
                    className="flex items-center gap-1 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                    title="Delete Review"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Success Toast */}
        {successToast && (
          <div className="fixed bottom-6 right-6 z-50 bg-[#16425B] text-white px-5 py-3.5 rounded-2xl shadow-xl border border-[#92C4DD]/40 flex items-center gap-3 animate-in slide-in-from-bottom duration-300">
            <CheckCircle2 className="w-5 h-5 text-[#92C4DD]" />
            <span className="text-xs sm:text-sm font-medium">
              Thank you! Your review has been published.
            </span>
          </div>
        )}
      </div>

      {/* Submit Review Modal */}
      {modalOpen && (
        <div
          id="submit-review-modal"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#EAE3D8] relative animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              id="close-review-modal-btn"
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-[#8C7D75] hover:bg-[#FAF8F5] hover:text-[#16425B] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Form Title */}
            <div className="space-y-1 mb-6">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#92C4DD]">
                Guest Feedback
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#16425B]">
                Write a Review
              </h3>
              <p className="text-xs text-[#6F6057]">
                Let us know what you loved about your visit to Crema & Co.
              </p>
            </div>

            {formError && (
              <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs">
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmitReview} className="space-y-4">
              {/* Star Rating Picker */}
              <div>
                <label className="block text-xs font-semibold text-[#16425B] mb-1.5">
                  Rating (1 to 5 Stars) *
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="p-1 text-[#F59E0B] hover:scale-110 transition-transform cursor-pointer"
                    >
                      <Star
                        className={`w-7 h-7 ${
                          star <= rating ? 'fill-[#F59E0B]' : 'text-slate-200'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="ml-2 text-xs font-semibold text-[#16425B]">
                    {rating} of 5 Stars
                  </span>
                </div>
              </div>

              {/* Author Name */}
              <div>
                <label className="block text-xs font-semibold text-[#16425B] mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rafid Hassan"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#FAF8F5] border border-[#E8E0D5] focus:outline-none focus:ring-2 focus:ring-[#92C4DD] text-[#2D2520]"
                />
              </div>

              {/* Dish / Drink ordered */}
              <div>
                <label className="block text-xs font-semibold text-[#16425B] mb-1">
                  What did you order? (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Café Latte, Red Velvet Cheesecake Brownie"
                  value={favoriteItem}
                  onChange={(e) => setFavoriteItem(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#FAF8F5] border border-[#E8E0D5] focus:outline-none focus:ring-2 focus:ring-[#92C4DD] text-[#2D2520]"
                />
              </div>

              {/* Review Comment */}
              <div>
                <label className="block text-xs font-semibold text-[#16425B] mb-1">
                  Your Thoughts & Review *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Share your experience regarding the coffee taste, presentation, bakes, or ambience..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#FAF8F5] border border-[#E8E0D5] focus:outline-none focus:ring-2 focus:ring-[#92C4DD] text-[#2D2520]"
                />
              </div>

              {/* Buttons */}
              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-medium text-[#6F6057] hover:bg-[#FAF8F5] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  id="submit-review-btn"
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#16425B] hover:bg-[#0E2E40] text-white font-medium text-xs shadow-xs cursor-pointer"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
