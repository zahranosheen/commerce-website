import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <Navbar />
      <div className="min-h-screen p-8 bg-gray-100 flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to My E-Commerce Store</h1>
        <p className="mb-6 text-center max-w-xl">
          Explore our amazing products and enjoy your shopping experience!
        </p>
        <Link href="/products" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
          Shop Now
        </Link>
      </div>
      <Footer />
    </div>
  );
}
