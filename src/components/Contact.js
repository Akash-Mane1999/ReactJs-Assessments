function Contact() {
  return (
    <section id="contact" className="py-5 contact-section">
      <div className="container">

        {/* Heading */}
        <div className="text-center mb-5">
          <h2 className="fw-bold">Contact Us</h2>
          <p className="text-muted">
            Get in touch with us for bookings and inquiries
          </p>
        </div>

        <div className="row justify-content-center">

          {/* Contact Card */}
          <div className="col-md-6">
            <div className="card contact-card p-4">

              <div className="text-center mb-3">
                <h5 className="fw-semibold">Send Us a Message</h5>
              </div>

              <form>
                <input
                  type="text"
                  className="form-control mb-3"
                  placeholder="Your Name"
                />

                <input
                  type="email"
                  className="form-control mb-3"
                  placeholder="Your Email"
                />

                <textarea
                  className="form-control mb-3"
                  rows="4"
                  placeholder="Your Message"
                ></textarea>

                <button className="btn btn-success w-100">
                  Send Message
                </button>
              </form>

              <hr className="my-4" />

              {/* Contact Info */}
              <div className="text-center contact-info">
                <p><strong>Address:</strong> Pune, India</p>
                <p><strong>Phone:</strong> +91 9876543210</p>
                <p><strong>Email:</strong> dreamtours@gmail.com</p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
