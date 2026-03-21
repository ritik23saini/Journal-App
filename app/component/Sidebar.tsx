import Link from 'next/link'
import LogoutButton from './Logout'


const Sidebar = () => {


    return (
       <aside className="min-h-screen flex flex-col bg-gray-100 dark:bg-gray-500 w-64 p-6 border-r border-gray-300 dark:border-gray-700">
    <Link 
        href="/dashboard" 
        className="flex justify-center items-center text-white text-2xl font-bold text-shadow-lg"
    >
        Dashboard
    </Link>
    
    <ul className="text-white font-bold text-lg flex flex-col space-y-6 py-10 px-2 whitespace-nowrap">
        <Link href="/" className="hover:text-gray-200 transition-colors">Available Journals</Link>
        <Link href="/dashboard" className="hover:text-gray-200 transition-colors">My Journals</Link>
        <Link href="/journals/new" className="hover:text-gray-200 transition-colors">Create Journals</Link>
    </ul>
    
    <div className="mt-auto">
        <LogoutButton />
    </div>
</aside>
    )
}

export default Sidebar