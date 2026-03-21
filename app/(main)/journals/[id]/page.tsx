'use client';

import React, { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

type JournalType = {
    _id: string;
    title: string;
    content: string;
    visibility: string;
    createdAt: string;
    updatedAt: string;
};

export default function JournalPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = use(params);
    const id = resolvedParams.id;

    const router = useRouter();
    const [journal, setJournal] = useState<JournalType | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchJournal = async () => {
            try {
                const res = await fetch(`/api/journals/${id}`);
                if (!res.ok) throw new Error('Journal not found or unauthorized');
                console.log('Finished fetching journal', res);
                const data = await res.json();
                setJournal(data);
                console.log('Finished fetching journal', data);

            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchJournal();

    }, [id]);

    const handleDelete = async () => {
        if (!confirm('Are you sure you want to delete this?')) return;

        try {
            const res = await fetch(`/api/journals/${id}`, { method: 'DELETE' });
            if (res.ok) {
                router.push('/dashboard');
                router.refresh();
            } else {
                alert('Failed to delete');
            }
        } catch (err) {
            console.error('Delete error:', err);
        }
    };

    if (loading) return <div className="p-10 text-center animate-pulse">Loading journal...</div>;
    if (error) return <div className="p-10 text-center text-red-500 font-semibold">{error}</div>;
    if (!journal) return null;

    return (
        <div className="max-w-4xl mx-auto p-6">
            <div className="flex justify-between items-center mb-6">
                <Link href="/dashboard" className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors">
                    ← Back to Dashboard
                </Link>

                <div className="flex gap-3">
                    <Link
                        href={`/journals/${id}/edit`}
                        className="px-4 py-2 bg-blue-300 hover:bg-gray-200  rounded-lg text-sm font-medium transition"
                    >
                        Edit
                    </Link>

                    <button
                        onClick={handleDelete}
                        className="px-4 py-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/40 rounded-lg text-sm font-medium transition"
                    >
                        Delete
                    </button>
                </div>
            </div>

            <article className="bg-white dark:bg-gray-600 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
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

                <footer className="mt-12 pt-6 border-t border-gray-50 dark:border-gray-800 flex items-center text-sm text-gray-400">
                    <time dateTime={journal.createdAt}>
                        Written on {new Date(journal.createdAt).toLocaleDateString()}
                    </time>
                    <time dateTime={journal.createdAt}>
                        updated on {new Date(journal.updatedAt).toLocaleDateString()}
                    </time>
                </footer>
            </article>
        </div>
    );
}