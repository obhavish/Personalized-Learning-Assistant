import React from 'react';

export default function CourseCard({ title, level, onEnroll }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow flex flex-col justify-between">
      <div>
        <h4 className="text-md font-semibold text-gray-900">{title}</h4>
        <p className="text-sm text-gray-500 mt-1">Level: {level}</p>
      </div>
      <div className="mt-4">
        <button
          onClick={onEnroll}
          className="w-full inline-flex justify-center items-center rounded-md bg-blue-700 text-white px-3 py-2 text-sm hover:bg-blue-800 transition"
        >
          Enroll
        </button>
      </div>
    </div>
  );
}
