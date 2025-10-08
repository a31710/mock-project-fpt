import React, { useState, useEffect, useRef } from "react";
import "./JobsSearch.css";

interface JobsSearchProps {
  /** 
   * Initial search term for the input field
   */
  searchTerm: string;
  /**
   * Callback triggered when search value changes after debounce
   * @param value - The current search input value
   */
  onSearch: (value: string) => void;
}

export const JobsSearch: React.FC<JobsSearchProps> = ({ searchTerm, onSearch }) => {
  // Local state to manage input value
  const [value, setValue] = useState<string>(searchTerm);

  // Ref for the input element to auto-focus
  const inputRef = useRef<HTMLInputElement>(null);

  /**
   * Effect: Trigger search callback after 1 second of inactivity (debounce)
   */
  useEffect(() => {
    const handler = setTimeout(() => {
      onSearch(value);
    }, 1000);

    // Cleanup timeout on value change or unmount
    return () => clearTimeout(handler);
  }, [value, onSearch]);

  /**
   * Effect: Auto-focus input on component mount
   */
  useEffect(() => {
    inputRef.current?.focus();
  }, []); 

  return (
    <div className="jobs-search-container">
      <input
        ref={inputRef}
        type="text"
        placeholder="Search jobs..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="jobs-search-input"
        aria-label="Search jobs" 
      />
    </div>
  );
};
