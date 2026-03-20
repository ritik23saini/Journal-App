import React from 'react';
import Link from 'next/link';
import Journal from '../../model/Journal';
import { connectDB } from '../../lib/mongoose';


export default async function DashboardPage() {


  await connectDB();

  const rawJournals = await Journal.find({ visibility: "public" })
    .sort({ createdAt: -1 }) // Newest first
    .lean();

  const journals = rawJournals.map((journal: any) => ({
    _id: journal._id.toString(),
    title: journal.title,
    content: journal.content,
    visibility: journal.visibility,
    date: new Date(journal.createdAt).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }));

  return (
    

     

      <div className="max-w-6xl mx-auto mt-10 p-6">

        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Available Journal</h1>
          <Link
            href="/journals/new"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            + New Entry
          </Link>
        </div>

        {journals.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 dark:bg-gray-900 rounded-xl border border-dashed border-gray-300 dark:border-gray-700">
            <p className="text-gray-500 dark:text-gray-400 mb-4">You haven't written any journals yet.</p>
            <Link href="/journals/new" className="text-blue-600 hover:underline">
              Start writing your first entry &rarr;
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {journals.map((journal) => (
              <div
                key={journal._id}
                className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow flex flex-col h-full"
              >
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-xl font-semibold line-clamp-1">{journal.title}</h2>
                  <span className={`text-xs px-2 py-1 rounded-full ${journal.visibility === 'public'
                    ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                    : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
                    }`}>
                    {journal.visibility}
                  </span>
                </div>

                <p className="text-gray-600 dark:text-gray-300 mb-6 flex-grow line-clamp-3">
                  {journal.content}
                </p>

                <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-100 dark:border-gray-700">
                  <span className="text-sm text-gray-400">{journal.date}</span>
                  <Link
                    href={`/journals/${journal._id}`}
                    className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                  >
                    Read more
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    
  );
}