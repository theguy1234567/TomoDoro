import Link from "next/link";

export default function NavBar() {
  return (
    <div className="flex justify-center items-center">
      <nav className="w-[80rem] px-10 mt-10 py-4 flex items-center justify-between  bg-white rounded-xl shadow-sm">
        {/* Navigation links */}

        <Link href="/" className="hover:text-blue-600 transition">
          Home
        </Link>
        <Link href="/dashboard" className="hover:text-blue-600 transition">
          Dashboard
        </Link>
        <Link href="/history" className="hover:text-blue-600 transition">
          History
        </Link>
      </nav>
    </div>
  );
}
