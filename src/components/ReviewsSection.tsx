import React, { useMemo } from 'react';
import { Star, ThumbsUp, MessageSquare } from 'lucide-react';
import { Product, Review } from '../types';

interface ReviewsSectionProps {
  product: Product | null;
}

const MOCK_NAMES = ["Jordan S.", "Casey M.", "Riley T.", "Jamie L.", "Morgan K.", "Taylor P."];
const POSITIVE_ADJECTIVES = ["exceptional", "stunning", "minimalist", "comfortable", "versatile", "durable"];
const ITEM_TYPES = ["fabric", "fit", "silhouette", "texture", "design"];

// Helper to generate deterministic mock reviews based on product ID
const generateMockReviews = (product: Product): Review[] => {
  const count = product.reviewCount || 3;
  const reviews: Review[] = [];
  
  for (let i = 0; i < Math.min(count, 5); i++) {
    // Simple pseudo-random based on id and index
    const seed = product.id + i;
    const rating = i === 0 ? 5 : i === 1 ? 4 : (seed % 2 === 0 ? 5 : 4);
    const nameIndex = (seed * 7) % MOCK_NAMES.length;
    const adjIndex = (seed * 13) % POSITIVE_ADJECTIVES.length;
    const typeIndex = (seed * 11) % ITEM_TYPES.length;
    
    reviews.push({
      id: `rev-${product.id}-${i}`,
      reviewerName: MOCK_NAMES[nameIndex],
      rating: rating,
      date: `2024-${10 + (i%2)}-${10 + (i*2)}`,
      comment: `The ${ITEM_TYPES[typeIndex]} is absolutely ${POSITIVE_ADJECTIVES[adjIndex]}. ${rating === 5 ? 'Highly recommended for anyone looking for quality.' : 'Overall very happy with this purchase.'}`
    });
  }
  return reviews;
};

const ReviewsSection: React.FC<ReviewsSectionProps> = ({ product }) => {
  if (!product) return null;

  const reviews = useMemo(() => generateMockReviews(product), [product]);
  const averageRating = product.rating || 5.0;

  return (
    <div id="reviews-section" className="bg-gray-50 py-24 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Header & Stats */}
          <div className="lg:col-span-4 space-y-8">
            <div>
              <h2 className="text-2xl font-light tracking-tight text-gray-900 mb-2">Customer Reviews</h2>
              <p className="text-sm text-gray-500">Reviews for <span className="font-medium text-gray-900">{product.name}</span></p>
            </div>
            
            <div className="flex items-center space-x-4">
               <div className="text-5xl font-light text-gray-900">{averageRating}</div>
               <div className="space-y-1">
                 <div className="flex text-black">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`h-4 w-4 ${i < Math.round(averageRating) ? 'fill-current text-black' : 'text-gray-300'}`} 
                      />
                    ))}
                 </div>
                 <p className="text-xs text-gray-500">{product.reviewCount} Reviews</p>
               </div>
            </div>

            <div className="space-y-3 pt-6 border-t border-gray-200">
               {[5, 4, 3, 2, 1].map((stars) => {
                 const percentage = stars === 5 ? '70%' : stars === 4 ? '20%' : '5%';
                 return (
                   <div key={stars} className="flex items-center text-xs">
                     <span className="w-4 text-gray-500">{stars}</span>
                     <Star className="h-3 w-3 text-gray-400 mr-2" />
                     <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                       <div className="h-full bg-black" style={{ width: percentage }}></div>
                     </div>
                   </div>
                 );
               })}
            </div>
          </div>

          {/* Review List */}
          <div className="lg:col-span-8">
             <div className="space-y-8">
                {reviews.map((review) => (
                  <div key={review.id} className="bg-white p-8 border border-gray-100 shadow-sm">
                     <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center space-x-3">
                           <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500">
                              {review.reviewerName.charAt(0)}
                           </div>
                           <div>
                              <p className="text-sm font-medium text-gray-900">{review.reviewerName}</p>
                              <p className="text-xs text-gray-400">Verified Buyer</p>
                           </div>
                        </div>
                        <span className="text-xs text-gray-400">{review.date}</span>
                     </div>
                     
                     <div className="flex text-black mb-4">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`h-3 w-3 ${i < review.rating ? 'fill-current text-black' : 'text-gray-200'}`} 
                          />
                        ))}
                     </div>

                     <p className="text-sm text-gray-600 leading-relaxed mb-6">
                        "{review.comment}"
                     </p>

                     <div className="flex items-center space-x-6 text-xs text-gray-400">
                        <button className="flex items-center hover:text-black transition-colors">
                           <ThumbsUp className="h-3 w-3 mr-1.5" />
                           Helpful
                        </button>
                        <button className="flex items-center hover:text-black transition-colors">
                           <MessageSquare className="h-3 w-3 mr-1.5" />
                           Comment
                        </button>
                     </div>
                  </div>
                ))}
             </div>
             
             <div className="mt-10 text-center">
                <button className="px-8 py-3 border border-black text-sm font-medium text-black hover:bg-black hover:text-white transition-all uppercase tracking-widest">
                   Load More Reviews
                </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewsSection;