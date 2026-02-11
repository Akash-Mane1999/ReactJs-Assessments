import p1 from "../assets/images/package1.jpg";
import p2 from "../assets/images/package2.jpg";
import p3 from "../assets/images/package3.jpg";
import p4 from "../assets/images/package4.jpg";

function Packages() {
  return (
    <section id="packages" className="py-5 packages-section">
      <div className="container">
        
        {/* Section Heading */}
        <div className="text-center mb-5">
          <h2 className="fw-bold">Our Tour Packages</h2>
          <p className="text-muted">
            Choose from our carefully curated travel experiences
          </p>
        </div>

        {/* Package Cards */}
        <div className="row g-4">

          {/* Package 1 */}
          <div className="col-md-3">
            <div className="card h-100 package-card">
              <img src={p1} className="card-img-top" alt="Goa Tour" />
              <div className="card-body text-center">
                <h5 className="card-title">Goa Beach Tour</h5>
                <p className="text-muted mb-1">5 Days • ₹15,000</p>

                <ul className="package-features">
                  <li>Sightseeing Included</li>
                  <li>Hotel & Transport</li>
                  <li>Ideal for Couples</li>
                </ul>

<button className="btn btn-accent w-100 mt-2">
  Book Now
</button>
                 
              </div>
            </div>
          </div>

          {/* Package 2 */}
          <div className="col-md-3">
            <div className="card h-100 package-card">
              <img src={p2} className="card-img-top" alt="Manali Tour" />
              <div className="card-body text-center">
                <h5 className="card-title">Manali Hill Tour</h5>
                <p className="text-muted mb-1">6 Days • ₹18,000</p>

                <ul className="package-features">
                  <li>Mountain Views</li>
                  <li>Hotel & Transport</li>
                  <li>Adventure Friendly</li>
                </ul>

                <button className="btn btn-accent w-100 mt-2">
  Book Now
</button>

              </div>
            </div>
          </div>

          {/* Package 3 */}
          <div className="col-md-3">
            <div className="card h-100 package-card">
              <img src={p3} className="card-img-top" alt="Kerala Tour" />
              <div className="card-body text-center">
                <h5 className="card-title">Kerala Backwaters</h5>
                <p className="text-muted mb-1">7 Days • ₹22,000</p>

                <ul className="package-features">
                  <li>Houseboat Stay</li>
                  <li>All Transfers</li>
                  <li>Relaxing Experience</li>
                </ul>

                <button className="btn btn-accent w-100 mt-2">
  Book Now
</button>

              </div>
            </div>
          </div>

          {/* Package 4 */}
          <div className="col-md-3">
            <div className="card h-100 package-card">
              <img src={p4} className="card-img-top" alt="Rajasthan Tour" />
              <div className="card-body text-center">
                <h5 className="card-title">Rajasthan Heritage</h5>
                <p className="text-muted mb-1">8 Days • ₹25,000</p>

                <ul className="package-features">
                  <li>Fort & Palace Tours</li>
                  <li>Guided Sightseeing</li>
                  <li>Cultural Experience</li>
                </ul>

               <button className="btn btn-accent w-100 mt-2">
  Book Now
</button>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
    
  );
}

export default Packages;
