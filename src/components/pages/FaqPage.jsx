import React from "react";
import "./FaqPage.css";

function FaqPage() {
  const faqs = [
    {
      question: "I'm a complete beginner. Is your training suitable for me?",
      answer: "Absolutely! All programs are tailored to your current fitness level. We'll start with the fundamentals, focusing on proper form and gradually increasing intensity as you get stronger and more confident. The goal is to build a solid foundation for long-term success."
    },
    {
      question: "What equipment do I need for online coaching?",
      answer: "Your program will be designed around the equipment you have available. Whether you have a full home gym, just a few dumbbells and resistance bands, or only your bodyweight, I can create an effective plan to help you reach your goals."
    },
    {
      question: "How do you track progress?",
      answer: "We track progress in multiple ways beyond just the number on the scale. We'll monitor strength increases (lifting heavier weights or doing more reps), take progress photos and body measurements, and, most importantly, focus on how you feel—your energy levels, confidence, and overall well-being."
    },
    {
      question: "What is your cancellation policy?",
      answer: "For one-on-one sessions, I require a 24-hour notice for cancellations to avoid being charged for the session. For online coaching, you can cancel your monthly subscription at any time before the next billing cycle. My goal is to be flexible and fair."
    }
  ];

  return (
    <section className="faq-page">
      <div className="faq-container">
        <div className="faq-header">
          <h2>Frequently Asked Questions</h2>
          <p>Your questions, answered.</p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <details key={index} className="faq-item">
              <summary>{faq.question} <span className="arrow">&#9660;</span></summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FaqPage;
