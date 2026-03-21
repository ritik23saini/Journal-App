import Link from 'next/link'
import { connectDB } from '../lib/mongoose'
import Journal from '../model/Journal'
import User from '../model/User'
import { cookies } from 'next/headers'


const Journals = async () => {


    const getjournals = async () => {
        await connectDB()
        const data = await Journal.find({ visibility: "public" }).populate({
            path: "authorId",
            model: User,
            select: "username image"
        }).sort({ createdAt: -1 }).lean()

        return data.map((j: any) => ({
            _id: j._id.toString(),
            title: j.title,
            author: j.authorId.username,
            date: new Date(j.createdAt).toLocaleDateString()
        }))
    }

    const journals = await getjournals()

    if (journals.length === 0) {
        return <p className="text-center text-gray-500">No public journals available yet.</p>
    }

    return (
        <div className="grid space-y-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {journals.map((journal) => (
                <div
                    key={journal._id}
                    className="bg-white text-white dark:bg-gray-800 p-8 rounded-2xl border border-gray-100 dark:border-gray-600 hover:border-blue-500 transition-all flex flex-col h-full shadow-sm hover:shadow-xl"
                >
                    <div className="mb-4">
                        <h3 className="text-xl font-bold group-hover:text-blue-600 transition-colors">
                            {journal.title}
                        </h3>
                        <span className='text-sm'> By {journal.author}</span>
                    </div>

                    <div className="flex justify-between items-center mt-auto pt-6 border-t border-gray-50 dark:border-gray-700">
                        <span className="text-xs font-medium text-gray-400 uppercase tracking-widest">
                            {journal.date}
                        </span>
                        <Link
                            href={`/view/${journal._id}`}
                            className="text-sm font-bold text-blue-600 hover:text-blue-800"
                        >
                            Read Entry →
                        </Link>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default Journals