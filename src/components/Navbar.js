import Link from "next/link";

export default function Navbar() {
  return (
    <header className="flex justify-between items-center px-8 py-4 bg-white shadow-md">
      <h1 className="text-3xl font-extrabold text-orange-600">🕉️ Punya Path</h1>
      <nav className="space-x-6 text-orange-600 font-semibold">
        <Link href="/about" className="hover:text-orange-800">About</Link>
        <Link href="/why" className="hover:text-orange-800">Why</Link>
        <Link href="/goal" className="hover:text-orange-800">Goal</Link>
        <Link href="/join" className="hover:text-orange-800">Join Us</Link>
        <Link href="/donate" className="hover:text-orange-800">Donate</Link>
        <Link href="/feedback" className="hover:text-orange-800">Feedback</Link>
      </nav>
    </header>
  );
}
