import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export default function ContactPage() {
  return (
    <div>
      <Navbar />
      <div className="min-h-screen p-8 bg-gray-100 max-w-xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Contact Us</h1>
        <form className="flex flex-col gap-4">
          <input type="text" placeholder="Name" className="p-2 border rounded" />
          <input type="email" placeholder="Email" className="p-2 border rounded" />
          <textarea placeholder="Message" className="p-2 border rounded"></textarea>
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Send
          </button>
        </form>
      </div>
      <Footer />
    </div>
  );
}
