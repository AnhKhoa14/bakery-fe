import Container from "@/components/Container";
import HomeBanner from "@/components/HomeBanner";

const Home = async () => {
  return (
    <Container className="flex flex-col items-center justify-center min-h-screen py-2">
      <HomeBanner />
    </Container>
  );
}

export default Home;
