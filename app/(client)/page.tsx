import Container from "@/components/Container";
import HomeBanner from "@/components/HomeBanner";
import ProductBestSeller from "@/components/ProductBestSeller";
import ProductGrid from "@/components/ProductGrid";
import Testimonials from "@/components/Testimonials";

const Home = async () => {
  return (
    <Container className="flex flex-col items-center justify-center min-h-screen py-2">
      <HomeBanner />
      <ProductGrid />
      <ProductBestSeller />
      <Testimonials />
    </Container>
  );
}

export default Home;
