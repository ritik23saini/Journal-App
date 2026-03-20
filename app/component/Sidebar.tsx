import Link from 'next/link'
import LogoutButton from './Logout'


const Sidebar = () => {


    return (
        <aside className=" min-h-screen flex flex-col bg-gray-100 dark:bg-gray-500 w-64 p-6 border-r border-gray-300 dark:border-gray-700">
            <ul className=" text-white font-bold underline text-xl flex flex-col  space-x-4 py-50 px-6 ">
                <Link href={""}>My Journals</Link>
                <Link href={"/journals/new"}>Create Journals</Link>
                <Link href={""}>My Journals</Link>
            </ul>
            <LogoutButton />

        </aside>
    )
}

export default Sidebar