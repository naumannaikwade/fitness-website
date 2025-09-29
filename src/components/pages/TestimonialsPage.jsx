import React from "react";
import "./TestimonialsPage.css";

function TestimonialsPage() {
  return (
    <section className="testimonials-page">
      <div className="testimonials-container">
        <div className="testimonials-header">
          <h2>Client Success Stories</h2>
          <p>Hear from those who have transformed their lives.</p>
        </div>

        <div className="testimonials-grid">
          {/* Testimonial 1 */}
          <div className="testimonial-card">
            <p className="testimonial-text">"Working with Alex was a game-changer. I not only lost 30 pounds but also gained confidence I never knew I had. The personalized plan was easy to follow and incredibly effective."</p>
            <div className="testimonial-author">
              <img src="https://placehold.co/50x50/475569/ffffff?text=JS" alt="Client Jane Smith" />
              <div>
                <p className="author-name">Jane S.</p>
                <p className="author-info">Lost 30 lbs</p>
              </div>
            </div>
          </div>

          {/* Testimonial 2 */}
          <div className="testimonial-card">
            <p className="testimonial-text">"As someone who was always intimidated by the gym, Alex's online coaching was perfect. The video feedback on my form was invaluable. I'm stronger and more mobile than ever before."</p>
            <div className="testimonial-author">
              <img src="https://placehold.co/50x50/475569/ffffff?text=MD" alt="Client Mike D." />
              <div>
                <p className="author-name">Mike D.</p>
                <p className="author-info">Gained 10 lbs of Muscle</p>
              </div>
            </div>
          </div>

          {/* Testimonial 3 */}
          <div className="testimonial-card">
            <p className="testimonial-text">"The group classes are amazing! The energy is contagious and Alex makes sure everyone gets a great workout, regardless of their fitness level. I look forward to it every week."</p>
            <div className="testimonial-author">
              <img src="https://placehold.co/50x50/475569/ffffff?text=CW" alt="Client Chloe W." />
              <div>
                <p className="author-name">Chloe W.</p>
                <p className="author-info">Group Class Regular</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TestimonialsPage;
