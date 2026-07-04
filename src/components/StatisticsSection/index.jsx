import React from "react";

export const StatisticsSection = ({ totalStudents, maleStudents, femaleStudents }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
      <div className="bg-white dark:bg-[#111] p-5 rounded-2xl border border-gray-100 dark:border-[#222] shadow-sm flex items-center gap-4 transition-colors">
        <div className="p-3 bg-gray-50 dark:bg-[#1a1a1a] rounded-xl text-gray-900 dark:text-white">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-users w-5 h-5"
            aria-hidden="true"
          >
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
            <path d="M16 3.128a4 4 0 0 1 0 7.744"></path>
            <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
            <circle cx="9" cy="7" r="4"></circle>
          </svg>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
            Tổng số
          </p>
          <p className="text-2xl font-semibold text-gray-900 dark:text-white"
          >{totalStudents}</p>
        </div>
      </div>
      <div className="bg-white dark:bg-[#111] p-5 rounded-2xl border border-gray-100 dark:border-[#222] shadow-sm flex items-center gap-4 transition-colors">
        <div className="p-3 bg-blue-50 dark:bg-blue-500/10 rounded-xl text-blue-600 dark:text-blue-400">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-user w-5 h-5"
            aria-hidden="true"
          >
            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
            Nam
          </p>
          <p className="text-2xl font-semibold text-gray-900 dark:text-white">{maleStudents}</p>
        </div>
      </div>
      <div className="bg-white dark:bg-[#111] p-5 rounded-2xl border border-gray-100 dark:border-[#222] shadow-sm flex items-center gap-4 transition-colors">
        <div className="p-3 bg-pink-50 dark:bg-pink-500/10 rounded-xl text-pink-600 dark:text-pink-400">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-user-check w-5 h-5"
            aria-hidden="true"
          >
            <path d="m16 11 2 2 4-4"></path>
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
          </svg>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Nữ</p>
          <p className="text-2xl font-semibold text-gray-900 dark:text-white">{femaleStudents}</p>
        </div>
      </div>
    </div>
  );
};

