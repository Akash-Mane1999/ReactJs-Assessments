import banner from "../assets/images/banner.jpg";

function Home() {
  return (
    <section id="home" className="hero-section">
      <img src={banner} alt="Banner" className="hero-img" />

    <div className="hero-overlay">
  <div className="hero-content">
    <a href="#packages" className="btn btn-light btn-lg mt-3">
      Explore Tours
    </a>
  </div>
</div>

    </section>
  );
}

export default Home;
