'use client';

import { useEffect, useState, use } from 'react';
import Link from 'next/link';

interface JournalType {
    title: string;
    content: string;
    visibility: string;
    authorId: {
        username: string
    },
    username: 'Vansh',
    image: '/user.png'
    updatedAt: string;
    createdAt: string;
}

export default function JournalPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = use(params);
    const id = resolvedParams.id;

    const [journal, setJournal] = useState<JournalType | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchJournal = async () => {
            try {
                const res = await fetch(`/api/journals/${id}`);
                if (!res.ok) throw new Error('Journal not found or unauthorized');

                const data = await res.json();
                setJournal(data);

            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchJournal();
    }, [id]);

    if (loading) return <div className="p-10 text-center animate-pulse">Loading...</div>;
    if (error) return <div className="p-10 text-center text-red-500">{error}</div>;
    if (!journal) return <div className="p-10 text-center">No journal data found.</div>;

    return (
        <div className="max-w-4xl mx-auto p-6">
            <div className="flex justify-between items-center mb-6">
                <Link href="/" className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors">
                    ← Back
                </Link>
            </div>

            <article className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                <header className="flex justify-between items-start mb-8">
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white leading-tight">
                        {journal.title}
                    </h1>
                    <span className={`mt-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${journal.visibility === 'public'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-amber-100 text-amber-700'
                        }`}>
                        {journal.visibility}
                    </span>
                </header>

                <div className="prose dark:prose-invert max-w-none">
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg whitespace-pre-wrap">
                        {journal.content}
                    </p>
                </div>

                <footer className="mt-12 pt-6 border-t border-gray-50 dark:border-gray-800 flex justify-between items-center text-sm">
                    <div className="flex items-center gap-2">
                        <span className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
                            Posted By
                            <span className='text-sm text-white'> {journal?.authorId.username || "Anonomous"}</span>


                        </span>

                    </div>

                    <time dateTime={journal.updatedAt} className="text-gray-400">
                        Updated on {journal.updatedAt ? new Date(journal.updatedAt).toLocaleDateString() : 'N/A'}
                    </time>
                </footer>
            </article>
        </div>
    );
}