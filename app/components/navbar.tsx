import Link from 'next/link';

const Navbar = () => (
    <nav className="absolute top-0 right-0 left-0 z-50 bg-black backdrop-blur-md text-white px-6 py-2 opacity-80">
        <div className="w-full mx-auto flex justify-between items-center">
            <div className="text-xl font-bold">
                Logo
            </div>
            <div className="absolute left-1/2 transform -translate-x-1/2 flex gap-8">
                <Link href="#how-it-works" className="hover:text-gray-300">How It Works</Link>
                <Link href="#contact" className="hover:text-gray-300">Contact</Link>
            </div>
            <Link href="#quote" className="bg-gray-900 text-white px-4 py-2 rounded-full text-sm font-semibold transition hover:bg-gray-700">💬 Get Quote</Link>
        </div>
    </nav>
);

export default Navbar;