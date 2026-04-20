import React from 'react';
import Card from '../common/Card';

function SkeletonCard() {
  return (
    <Card>
    <div className="animate-pulse">
      <div className="flex items-center justify-between mb-4">
        <div className="h-8 bg-gray-300 rounded w-1/2 dark:bg-gray-700"></div>
        <div className="h-6 bg-gray-300 rounded w-16 dark:bg-gray-700"></div>
      </div>
      <div className="flex items-center space-x-4 mb-4">
        <div className="h-12 w-12 bg-gray-300 rounded-full dark:bg-gray-700"></div>
        <div className="flex-1">
          <div className="h-4 bg-gray-300 rounded w-3/4 mb-2 dark:bg-gray-700"></div>
          <div className="h-4 bg-gray-300 rounded w-1/2 dark:bg-gray-700"></div>
        </div>
        <div className="h-12 w-12 bg-gray-300 rounded-full dark:bg-gray-700"></div>
      </div>
      <div className="h-4 bg-gray-300 rounded w-full dark:bg-gray-700"></div>
    </div>
  </Card>
  )
}

export default SkeletonCard