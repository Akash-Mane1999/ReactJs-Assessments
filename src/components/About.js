import aboutImg from "../assets/images/about.avif";

function About() {
  return (
    <section id="about" className="py-5 about-section">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="row bg-white shadow rounded overflow-hidden">
              
              {/* TEXT SIDE */}
              <div className="col-md-6 p-5 d-flex flex-column justify-content-center">
                <h2 className="fw-bold mb-3">About Dream Tours</h2>

<p>
  Dream Tours is a trusted travel company specializing in curated tourism
  experiences across India. We focus on comfort, safety, and customer
  satisfaction.
</p>

<p>
  With professionally planned itineraries, verified hotels, and experienced
  travel partners, we ensure a smooth and memorable journey for every traveler.
</p>

<p>
  Our goal is to provide affordable, well-organized, and unforgettable travel
  experiences for families, couples, and adventure enthusiasts.
</p>

                <button className="btn btn-success mt-3 w-50">
                  Know More
                </button>
              </div>

              {/* IMAGE SIDE */}
              <div className="col-md-6 p-0">
                <img
                  src={aboutImg}
                  alt="About Dream Tours"
                  className="img-fluid h-100 about-img"
                />
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
