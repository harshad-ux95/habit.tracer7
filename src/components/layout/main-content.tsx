'use client';

import React from 'react';

interface MainContentProps {
    children: React.ReactNode;
}

export default function MainContent({ children }: MainContentProps) {
    return (
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <div className="mx-auto w-full max-w-6xl">
                {children}
            </div>
        </main>
    );
}
