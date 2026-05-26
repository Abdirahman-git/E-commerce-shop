import Header from "../components/Header";
import Hero from "../components/Hero";
import Product from "../components/Product";

function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="bg-[#f0f1f5] pb-10">
        <div className="max-w-7xl mx-auto px-4">
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 py-12 relative z-10">
        <Hero />
        <div className="py-20">
          <Product />
        </div>
      </div>

    </div>
  );
}

export default Home;
