import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-white border-t mt-8">
      <div className="container mx-auto px-4 py-4 text-sm text-gray-600 flex justify-between items-center">
        <div>© {new Date().getFullYear()} Personalized Skill Assistant</div>
        <div className="space-x-4">
          <a className="hover:underline" href="#privacy">Privacy</a>
          <a className="hover:underline" href="#terms">Terms</a>
        </div>
      </div>
    </footer>
  );
}
