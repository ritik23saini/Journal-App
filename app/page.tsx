import Link from "next/link";
import Journals from "./component/Journals";
import { cookies } from "next/headers";

export default async function Home() {
  const token = (await cookies()).get('token')?.value;
  // console.log('Token in Home page:', token);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <nav className="flex justify-between items-center p-6 max-w-7xl mx-auto w-full">
        <h1 className="text-2xl font-black tracking-tighter text-blue-600">JOURNAL APP</h1>
        {!token ?
          <div className="space-x-4">


            <Link
              href="/login"
              className="text-sm text-white font-semibold hover:text-blue-600 transition"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="text-sm text-white  font-semibold hover:text-blue-600 transition"
            >
              Signup
            </Link>
          </div> : <Link className=" text-white  border px-6 font-bold rounded-2xl bg-blue-500 border-blue-500" href={"/dashboard"}>Go To Dashboard</Link>}
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-12 text-center">
          <h2 className="text-5xl text-white font-extrabold mb-4">Discover Stories</h2>
          <p className="text-gray-500">Read public entries from our community.</p>
        </div>

        <Journals />
      </main>
    </div>
  );
}