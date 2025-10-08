import React, { useMemo, useCallback } from "react";
import "./JobsPagination.css";

interface JobsPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const JobsPagination: React.FC<JobsPaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {

  /**
   * Generate the list of page numbers and dots based on current page
   */
  const getPages = useCallback((): (number | string)[] => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);

    const pages: (number | string)[] = [1];

    if (currentPage > 4) pages.push("...");

    for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
      pages.push(i);
    }

    if (currentPage < totalPages - 3) pages.push("...");

    pages.push(totalPages);

    return pages;
  }, [currentPage, totalPages]);

  /** Memoize the generated pages to avoid recalculation on each render */
  const pages = useMemo(() => getPages(), [getPages]);

  return (
    <div className="pagination" aria-label="Pagination Navigation">
      {/* Previous button */}
      <button
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        aria-label="Previous Page"
      >
        Previous
      </button>

      {/* Page numbers */}
      {pages.map((p, i) =>
        typeof p === "number" ? (
          <button
            key={i}
            className={p === currentPage ? "active" : ""}
            onClick={() => onPageChange(p)}
            aria-current={p === currentPage ? "page" : undefined}
          >
            {p}
          </button>
        ) : (
          <span key={i} className="dots" aria-hidden="true">
            {p}
          </span>
        )
      )}

      {/* Next button */}
      <button
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        aria-label="Next Page"
      >
        Next
      </button>
    </div>
  );
};