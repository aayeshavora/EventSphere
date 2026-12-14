
import { useState } from 'react';
import emailjs from '@emailjs/browser';

function Contact() {
  const [formData, setFormData] = useState({
    from_name: '',
    reply_to: '',
    phone: '',
    event_type: '',
    event_date: '',
    message: ''
  });

  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);


const handleChange = (e) => {
  const { name, value } = e.target;

  setFormData((prevData) => ({
    ...prevData,
    [name]: value,
  }));
};

  
const handleSubmit = async (e) => {
  e.preventDefault();

  setLoading(true);
  setStatus("");

  try {
    // 1. Send enquiry to business email
    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      formData,
      {
        publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      }
    );

    // Show success for the main enquiry
    setStatus("success");

    // 2. Send automatic reply to customer
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID,
        formData,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      console.log("Automatic reply sent successfully!");
    } catch (autoReplyError) {
      console.error("Auto-reply failed:", autoReplyError);
    }

    // Reset form
    setFormData({
      from_name: "",
      reply_to: "",
      phone: "",
      event_type: "",
      event_date: "",
      message: "",
    });

  } catch (error) {
    console.error("Enquiry sending failed:", error);
    setStatus("error");
  } finally {
    setLoading(false);
  }
};
  return (
    <>
      <section className="page-banner text-center">
        <div className="container">
          <p className="subtitle">LET'S CONNECT</p>
          <h1>Contact Us</h1>
          <p>Let's make your celebrations unforgettable.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="row g-5">

            <div className="col-lg-5">
              <p className="subtitle">GET IN TOUCH</p>
              <h2>Let's Plan Something Special</h2>
              <p>Tell us about your wedding, birthday, party or special event.</p>

              <h5 className="mt-4">Email</h5>
              <p>eventsphere@gmail.com</p>

              <h5>Phone</h5>
              <p>+91 9920481476</p>

              <h5>Location</h5>
              <p>India</p>
            </div>

            <div className="col-lg-7">
              <div className="contact-form">
                <h3>Send Your Enquiry</h3>

                <form onSubmit={handleSubmit}>
                  <div className="row g-3">

                    <div className="col-md-6">
                      <label className="form-label">Full Name</label>
                      <input
                        className="form-control"
                        name="from_name"
                        value={formData.from_name}
                        onChange={handleChange}
                        placeholder="Your name"
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Email</label>
                      <input
                        type="email"
                        className="form-control"
                        name="reply_to"
                        value={formData.reply_to}
                        onChange={handleChange}
                        placeholder="Your email"
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Phone Number</label>
                      <input
                        type="tel"
                        className="form-control"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Phone number"
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Event Type</label>
                      <select
                        className="form-select"
                        name="event_type"
                        value={formData.event_type}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select Event</option>
                        <option value="Wedding">Wedding</option>
                        <option value="Birthday">Birthday</option>
                        <option value="New Year Party">New Year Party</option>
                        <option value="Corporate Event">Corporate Event</option>
                        <option value="Family Function">Family Function</option>
                        <option value="Anniversary">Anniversary</option>
                        <option value="Festival">Festival</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div className="col-12">
                      <label className="form-label">Event Date</label>
                      <input
                        type="date"
                        className="form-control"
                        name="event_date"
                        min={new Date().toISOString().split('T')[0]}
                        value={formData.event_date}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label">Message</label>
                      <textarea
                        className="form-control"
                        name="message"
                        rows="5"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your event..."
                        required
                      />
                    </div>

                    <div className="col-12">
                      <button
                        className="btn primary-btn"
                        type="submit"
                        disabled={loading}
                      >
                        {loading ? 'Sending...' : 'Send Enquiry →'}
                      </button>
                    </div>

                  </div>
                </form>

                {status && (
                  <p className="mt-3" role="status">{status}</p>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
