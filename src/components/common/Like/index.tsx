"use client";

import React, { useState, useEffect } from "react";
import { useLikeSpace } from "@/src/hooks/useLikeSpace";
import { useUnLikeSpace } from "@/src/hooks/useUnLikeSpace";
import { useQueryClient } from "@tanstack/react-query";

export default function Like({
  like: initialLike,
  id
}: {
  like: boolean;
  id: string;
}) {
  const [isLiked, setIsLiked] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const queryClient = useQueryClient();

  useEffect(() => {
    setIsLiked(initialLike);
    setIsMounted(true);
  }, [initialLike]);

  const { mutate: likeSpace, status: likeStatus } = useLikeSpace({
    onSuccess: () => {
      setIsLiked(true);
      // Invalidate relevant queries to refetch the updated data
      queryClient.invalidateQueries({ queryKey: ["wish-list"] });
      queryClient.invalidateQueries({ queryKey: ["venue-details", id] });
      queryClient.invalidateQueries({ queryKey: ["search-results"] });
    },
    onError: () => {
      // Revert the optimistic update on error
      setIsLiked(initialLike);
    }
  });

  const { mutate: unlikeSpace, status: unlikeStatus } = useUnLikeSpace({
    onSuccess: () => {
      setIsLiked(false);
      // Invalidate relevant queries to refetch the updated data
      queryClient.invalidateQueries({ queryKey: ["wish-list"] });
      queryClient.invalidateQueries({ queryKey: ["venue-details", id] });
      queryClient.invalidateQueries({ queryKey: ["search-results"] });
    },
    onError: () => {
      // Revert the optimistic update on error
      setIsLiked(initialLike);
    }
  });

  const isLoading = likeStatus === "pending" || unlikeStatus === "pending";

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleToggleLike = (e: any) => {
    e.stopPropagation();
    if (isLoading) return; // Prevent multiple clicks while loading

    // Optimistically update the UI
    const newLikeState = !isLiked;
    setIsLiked(newLikeState);

    if (newLikeState) {
      likeSpace({
        spaceId: id,
        data: {
          addToWishList: true
        }
      });
    } else {
      unlikeSpace({ spaceId: id });
    }
  };

  if (!isMounted) {
    return null;
  }

  return (
    <button
      onClick={handleToggleLike}
      disabled={isLoading}
      className={`relative transition-all duration-300 ${
        isLoading ? "opacity-50" : "hover:scale-110"
      }`}
    >
      {isLiked ? (
        <div className="relative">
          <img src="/like.svg" alt="Remove from wishlist" className="w-5 h-5" />
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-4 h-4 border-2 border-[#E18E47] border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}
        </div>
      ) : (
        <div className="relative">
          <img src="/unlike.svg" alt="Add to wishlist" className="w-5 h-5" />
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-4 h-4 border-2 border-gray-300 border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}
        </div>
      )}
    </button>
  );
}
