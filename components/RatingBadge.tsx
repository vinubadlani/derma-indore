import { Star } from 'lucide-react';

interface RatingBadgeProps {
  rating: number;
  reviewsCount: number;
  size?: 'sm' | 'md' | 'lg';
}

export default function RatingBadge({ rating, reviewsCount, size = 'md' }: RatingBadgeProps) {
  const sizeClasses = {
    sm: 'text-xs px-2 py-1',
    md: 'text-sm px-3 py-1.5',
    lg: 'text-base px-4 py-2',
  };

  const iconSizes = {
    sm: 12,
    md: 16,
    lg: 20,
  };

  return (
    <div className="flex items-center gap-2">
      <div className={`inline-flex items-center gap-1 bg-green-50 text-green-700 font-semibold rounded-lg ${sizeClasses[size]}`}>
        <Star className="fill-current" size={iconSizes[size]} />
        <span>{rating.toFixed(1)}</span>
      </div>
      <span className="text-gray-600 text-sm">({reviewsCount} reviews)</span>
    </div>
  );
}
