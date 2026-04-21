import React from 'react';

const SkeletonLoader = ({ type = 'card', className = '' }) => {
  const baseClasses = 'animate-pulse bg-slate-200/60 dark:bg-slate-700/60';

  if (type === 'text') {
    return (
      <div className={`space-y-3 ${className}`}>
        <div className={`${baseClasses} h-4 w-3/4 rounded-full`}></div>
        <div className={`${baseClasses} h-4 w-1/2 rounded-full`}></div>
      </div>
    );
  }

  if (type === 'circle') {
    return <div className={`${baseClasses} rounded-full ${className}`}></div>;
  }
  
  if (type === 'table') {
      return (
          <div className={`space-y-4 ${className}`}>
             <div className={`${baseClasses} h-8 w-full rounded-md`}></div>
             <div className={`${baseClasses} h-12 w-full rounded-md`}></div>
             <div className={`${baseClasses} h-12 w-full rounded-md`}></div>
          </div>
      );
  }

  // Default block/card
  return <div className={`${baseClasses} h-full w-full rounded-[2rem] ${className}`}></div>;
};

export default SkeletonLoader;
