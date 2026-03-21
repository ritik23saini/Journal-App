'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

interface JournalEntry {
  _id: string;
  title: string;
  content: string;
  visibility: string;
  createdAt: string;
}

export default function DashboardPage() {
  const [journals, setJournals] = useState<JournalEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyJournals = async () => {
      try {
        const res = await fetch('/api/dashboard');
        if (res.ok) {
          const data = await res.json();
          setJournals(data);
        }
      } catch (error) {
        console.error("Failed to load journals");
      } finally {
        setLoading(false);
      }
    };
    fetchMyJournals();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto mt-10 p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">My Personal Journals</h1>
          <p className="text-gray-500 text-sm mt-1">Manage your private and public entries</p>
        </div>
        <Link
          href="/journals/new"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-medium transition-all shadow-sm hover:shadow-md"
        >
          + New Entry
        </Link>
      </div>

      {journals.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 dark:bg-gray-900/50 rounded-2xl border border-dashed border-gray-300 dark:border-gray-700">
          <p className="text-gray-500 dark:text-gray-400 mb-4">You haven't written any journals yet.</p>
          <Link href="/journals/new" className="text-blue-600 font-semibold hover:underline">
            Write your first entry &rarr;
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {journals.map((journal) => (
            <div
              key={journal._id}
              className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 hover:border-blue-200 dark:hover:border-blue-900 transition-all flex flex-col h-full group"
            >
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-xl font-bold line-clamp-1 group-hover:text-blue-600 transition-colors">
                  {journal.title}
                </h2>
                <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-md ${journal.visibility === 'public'
                  ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                  : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                  }`}>
                  {journal.visibility}
                </span>
              </div>

              {/*   <p className="text-gray-600 dark:text-gray-400 mb-6 flex-grow line-clamp-3 text-sm leading-relaxed">
                                {journal.content}
                            </p> */}

              <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-50 dark:border-gray-700/50">
                <span className="text-xs text-gray-400">
                  {new Date(journal.createdAt).toLocaleDateString()}
                </span>
                <Link
                  href={`/journals/${journal._id}`}
                  className="text-sm text-blue-600 hover:text-blue-800 font-bold flex items-center gap-1"
                >
                  Read entry <span className="text-lg">›</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}