'use client';

import React, { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function EditJournalPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const router = useRouter();

    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [visibility, setVisibility] = useState('private');
    
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchJournal = async () => {
            try {
                const res = await fetch(`/api/journals/${id}`);
                if (!res.ok) throw new Error('Could not load journal');
                const data = await res.json();
                
                setTitle(data.title);
                setContent(data.content);
                setVisibility(data.visibility);
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchJournal();
    }, [id]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setError('');

        try {
            const res = await fetch(`/api/journals/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, content, visibility }),
            });

            if (!res.ok) throw new Error('Failed to update journal');

            router.push(`/journals/${id}`);
            router.refresh(); 
        } catch (err: any) {
            setError(err.message);
            setSaving(false);
        }
    };

    if (loading) return <div className="p-10 text-center">Loading editor...</div>;

    return (
        <div className="max-w-3xl mx-auto p-6">
            <div className="mb-8 flex items-center justify-between">
                <h1 className="text-3xl font-bold">Edit Entry</h1>
                <Link href={`/journals/${id}`} className="text-sm text-gray-500 hover:text-gray-700">
                    Cancel
                </Link>
            </div>

            {error && (
                <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-lg text-sm border border-red-100">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-semibold mb-2">Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full p-3 rounded-xl border border-gray-200  focus:ring-2 focus:ring-blue-500 outline-none transition"
                        placeholder="Give your entry a name..."
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-semibold mb-2">Privacy</label>
                    <select
                        value={visibility}
                        onChange={(e) => setVisibility(e.target.value)}
                        className="p-3 rounded-xl border border-gray-200  focus:ring-2 focus:ring-blue-500 outline-none transition"
                    >
                        <option value="private">Private (Only me)</option>
                        <option value="public">Public (Everyone)</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-semibold mb-2">Content</label>
                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        rows={12}
                        className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition resize-none"
                        placeholder="Write your heart out..."
                        required
                    />
                </div>

                <div className="flex gap-4 pt-4">
                    <button
                        type="submit"
                        disabled={saving}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition disabled:opacity-50 shadow-lg shadow-blue-500/20"
                    >
                        {saving ? 'Saving Changes...' : 'Save Entry'}
                    </button>
                    
                    <button
                        type="button"
                        onClick={() => router.back()}
                        className="px-8 py-3 bg-gray-200  font-semibold rounded-xl hover:bg-gray-200 transition"
                    >
                        Discard
                    </button>
                </div>
            </form>
        </div>
    );
}