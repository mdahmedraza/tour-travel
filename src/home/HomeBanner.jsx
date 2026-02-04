import Banner from '../components/banner/Banner';
import homebanner from "../assets/homebanner.png";

const Home = () => {
  return (
    <>
      <Banner image={homebanner}>
        <h1 style={{ fontSize: "56px", maxWidth: "600px" }}>
          No matter where you’re going to, we’ll take you there
        </h1>
        <p style={{ marginTop: "16px", fontSize: "18px" }}>
          Customized tours, honeymoon packages & unforgettable experiences
        </p>
      </Banner>
    </>
  );
};

export default Home;
