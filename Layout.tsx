import React, { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 p-6">
      <div className="w-full max-w-4xl bg-white p-6 rounded-xl shadow-2xl flex flex-col items-center transform transition-transform duration-500 hover:scale-105">
        {children}
      </div>
    </div>
  );
}
