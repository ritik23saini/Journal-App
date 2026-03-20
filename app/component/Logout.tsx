'use client'; 

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function LogoutButton() {
    const router = useRouter();
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    const handleLogout = async () => {
        setIsLoggingOut(true);
        
        try {
            await fetch('/api/logout', {
                method: 'POST',
            });

            router.refresh();
            router.push('/login');
            
        } catch (error) {
            console.error('Failed to logout', error);
            setIsLoggingOut(false);
        }
    };

    return (
        <button 
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition-colors disabled:opacity-50"
        >
            {isLoggingOut ? 'Signing out...' : 'Sign Out'}
        </button>
    );
}