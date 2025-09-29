import React, { useState } from "react";
import "./BlogPage.css";

const blogs = [
  {
    id: 1,
    category: "Nutrition",
    date: "September 28, 2025",
    title: "The Top 5 Myths About Protein Debunked",
    summary: "Are you getting enough protein? Should you drink a shake right after your workout? We're cutting through the noise to give you the science-backed truth about this essential macronutrient.",
    image: "https://placehold.co/600x400/1e293b/ffffff?text=Nutrition",
    fullContent: `Protein is one of the most essential macronutrients for building muscle, recovering from workouts, and maintaining overall health. Yet, there are many myths surrounding protein intake.

1. Myth: You must drink protein shakes immediately after a workout.
Truth: Total daily intake matters more than timing, though post-workout protein can help recovery.

2. Myth: More protein means more muscle.
Truth: Your body can only use a certain amount per meal; excess protein may be stored as energy or fat.

3. Myth: Plant protein is inferior.
Truth: While some plant proteins are lower in certain amino acids, combining sources like beans and rice gives a complete profile.

4. Myth: Protein will harm your kidneys.
Truth: Healthy individuals can safely consume recommended protein amounts; kidney issues usually arise from preexisting conditions.

5. Myth: High-protein diets are bad for weight loss.
Truth: Protein can actually aid fat loss by increasing satiety and preserving lean muscle.

In conclusion, understanding protein needs and sources helps you make better dietary choices and avoid unnecessary myths.`
  },
  {
    id: 2,
    category: "Workout Tips",
    date: "September 20, 2025",
    title: "Why You Shouldn't Skip Leg Day: The Full Body Benefits",
    summary: "Training your legs does more than just build a strong lower body. Discover how squats, lunges, and deadlifts can boost your overall metabolism, improve core strength, and support hormonal balance.",
    image: "https://placehold.co/600x400/1e293b/ffffff?text=Workout",
    fullContent: `Leg day is often dreaded, but skipping it is a missed opportunity for overall fitness. Squats, lunges, and deadlifts engage the largest muscles in your body, which increases calorie burn and promotes hormonal balance.

1. Leg workouts improve core stability and balance, which helps prevent injuries in daily life.
2. Working legs releases growth hormone, supporting muscle growth in other areas.
3. Strong legs aid endurance and athletic performance.
4. Compound movements like squats work multiple muscle groups simultaneously.
5. Consistent leg training enhances posture and reduces back pain.

Remember, neglecting your lower body can create imbalances and limit your overall strength. Leg day isn't optional; it's foundational for long-term fitness.`
  },
  {
    id: 3,
    category: "Mindset",
    date: "September 15, 2025",
    title: "Consistency Over Intensity: The Secret to Long-Term Results",
    summary: "Going all-out for a week and then burning out is a common trap. Learn how to build a sustainable fitness routine by focusing on showing up consistently, even when you don't feel 100% motivated.",
    image: "https://placehold.co/600x400/1e293b/ffffff?text=Mindset",
    fullContent: `Fitness results come from consistent effort over time, not short bursts of extreme training. Many people start strong but quickly burn out, which sabotages progress.

1. Setting realistic goals ensures long-term adherence.
2. Scheduling workouts into your routine creates a habit.
3. Prioritizing recovery prevents injury and maintains motivation.
4. Small, sustainable changes in diet and exercise compound over weeks and months.
5. Tracking progress helps maintain focus and celebrates small wins.

Consistency builds momentum. Even moderate daily efforts are far more effective than occasional extreme workouts. The key is to show up, even when motivation is low.`
  },
  {
    id: 4,
    category: "Supplements",
    date: "September 10, 2025",
    title: "Supplements That Actually Work: A Beginner’s Guide",
    summary: "Not all supplements are created equal. Discover the essential supplements that provide real benefits and how to incorporate them safely into your routine.",
    image: "https://placehold.co/600x400/1e293b/ffffff?text=Supplements",
    fullContent: `Supplements can aid your fitness journey, but understanding which ones are effective is crucial. For beginners:

1. Whey protein: Convenient way to meet protein needs.
2. Creatine: Supports strength and high-intensity performance.
3. Fish oil: Promotes heart health and reduces inflammation.
4. Vitamin D: Important for bone health and immunity.
5. Multivitamins: Helps fill dietary gaps.

Always prioritize a balanced diet first, then use supplements to complement. Consult a healthcare provider if you have health conditions or are taking medications.`
  },
  {
    id: 5,
    category: "Recovery",
    date: "September 5, 2025",
    title: "Rest & Recovery: Why Your Muscles Need More Than Just Workouts",
    summary: "Recovery is where growth happens. Learn the science of rest, sleep, and active recovery to maximize your fitness gains.",
    image: "https://placehold.co/600x400/1e293b/ffffff?text=Recovery",
    fullContent: `Many people underestimate the importance of rest. Recovery is where muscles repair and grow, preventing injury and improving performance.

1. Sleep is critical; aim for 7-9 hours per night.
2. Active recovery, like walking or light cycling, promotes blood flow.
3. Stretching and mobility work improve flexibility.
4. Nutrition supports muscle repair: protein and carbohydrates post-workout.
5. Mental relaxation reduces stress hormones that can impair recovery.

Ignoring recovery leads to overtraining, fatigue, and diminished results. Plan rest days and prioritize sleep as part of your fitness strategy.`
  }
];

function BlogPage() {
  const [expandedBlog, setExpandedBlog] = useState(null);

  const toggleBlog = (id) => {
    setExpandedBlog(expandedBlog === id ? null : id);
  };

  return (
    <section className="blog-page">
      <div className="blog-container">
        <div className="blog-header">
          <h2>Fitness & Nutrition Blog</h2>
          <p>Knowledge to fuel your journey.</p>
        </div>

        <div className="blog-posts">
          {blogs.map((blog) => (
            <div key={blog.id} className="blog-post">
              <div className="blog-image">
                <img src={blog.image} alt={blog.title} />
              </div>
              <div className="blog-content">
                <p className="blog-meta">{blog.category} • {blog.date}</p>
                <h3 className="blog-title">{blog.title}</h3>
                <p className="blog-text" style={{ whiteSpace: "pre-line" }}>
                  {expandedBlog === blog.id ? blog.fullContent : blog.summary}
                </p>
                <button className="blog-link" onClick={() => toggleBlog(blog.id)}>
                  {expandedBlog === blog.id ? "Show Less" : "Read More →"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BlogPage;
