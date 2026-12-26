import Link from "next/link";

export default function NavBar() {
  return (
    <div className="flex justify-between items-center  ml-5 mr-5 px-10">
      <nav className="bg-component px-10 mt-10 py-4 flex items-center justify-between  font-app   rounded-full drop-shadow-lg m-10">
        <Link href="/history" className="hover:text-blue-600 transition px-5 ">
          <button>profile</button>
        </Link>
      </nav>
      <nav className=" bg-component px-10 mt-10 py-4 flex items-center justify-between  font-app   rounded-2xl drop-shadow-lg m-10">
        <Link href="/main" className="hover:text-blue-500 transition  px-5 ">
          Home
        </Link>
        <Link
          href="/dashboard"
          className="hover:text-blue-600 transition px-5 "
        >
          Dashboard
        </Link>
        <Link href="/history" className="hover:text-blue-600 transition px-5 ">
          History
        </Link>
      </nav>

      <nav className="bg-component px-10 mt-10 py-4 flex items-center justify-between  font-app rounded-full   drop-shadow-lg m-10">
        <Link href="/history" className="hover:text-blue-600 transition px-5  ">
          Theme
        </Link>
      </nav>
    </div>
  );
}
