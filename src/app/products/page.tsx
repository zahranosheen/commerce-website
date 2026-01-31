import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export default function ProductsPage() {
  return (
    <div>
      <Navbar />

      <div className="min-h-screen p-8 bg-gray-100 flex flex-col items-center gap-8">
        <h1 className="text-3xl font-bold mb-6">Our Featured Products</h1>

        <div className="flex flex-col md:flex-row md:space-x-6 space-y-6 md:space-y-0 w-full max-w-6xl">
          <div className="flex-1">
            <img
              src="/sn.jpg"
              alt="Sneakers"
              className="w-full h-96 object-cover rounded-lg shadow-lg"
            />
            <h2 className="text-xl font-semibold mt-2 text-center">Sneakers</h2>
          </div>

          <div className="flex-1">
            <img
              src="/sm.jfif"
              alt="Smart Watch"
              className="w-full h-96 object-cover rounded-lg shadow-lg"
            />
            <h2 className="text-xl font-semibold mt-2 text-center">Smart Watch</h2>
          </div>

          <div className="flex-1">
            <img
              src="/bag.jpg"
              alt="Backpack"
              className="w-full h-96 object-cover rounded-lg shadow-lg"
            />
            <h2 className="text-xl font-semibold mt-2 text-center">Backpack</h2>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
