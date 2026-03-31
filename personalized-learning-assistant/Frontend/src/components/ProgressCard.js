import React from 'react';

export default function ProgressCard({ topic, score }) {
  const color =
    score >= 85 ? 'bg-emerald-500' : score >= 60 ? 'bg-amber-500' : 'bg-rose-500';

  return (
    <div className="bg-white shadow p-4 rounded-lg">
      <div className="flex justify-between items-center mb-3">
        <div>
          <h4 className="text-sm font-medium text-gray-800">{topic}</h4>
          <p className="text-xs text-gray-500">Topic proficiency</p>
        </div>
        <div className="text-sm font-semibold text-gray-700">{score}%</div>
      </div>

      <div className="w-full bg-gray-100 rounded-full h-2">
        <div className={`${color} h-2 rounded-full`} style={{ width: `${score}%` }} />
      </div>
    </div>
  );
}
