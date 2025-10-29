// useInfiniteScroll.js
import { useEffect, useRef } from 'react';

const useInfiniteScroll = (fetchMoreData, hasMore, isLoadingMore) => {
    const loadMoreRef = useRef(null);
    const observer = useRef(null);

    useEffect(() => {
        if (observer.current) {
            observer.current.disconnect();
        }

        const handleIntersect = (entries) => {
            const [entry] = entries;
            if (entry.isIntersecting && hasMore && !isLoadingMore) {
                fetchMoreData();
            }
        };

        if (hasMore) {
            if (loadMoreRef.current) {
                const newObserver = new IntersectionObserver(handleIntersect, {
                    rootMargin: '200px',
                    threshold: 0.1,
                });
                newObserver.observe(loadMoreRef.current);
                observer.current = newObserver;
            }
        }

        return () => {
            if (observer.current) {
                observer.current.disconnect();
            }
        };
    }, [hasMore, isLoadingMore, fetchMoreData]);

    return loadMoreRef;
};

export default useInfiniteScroll;