const reviews = [
  {
    name: "Sophia Williams",
    location: "London, UK",
    rating: "★★★★★",
    review:
      "An unforgettable travel experience! The booking process was simple and the journey was incredibly comfortable."
  },
  {
    name: "Alexander Smith",
    location: "New York, USA",
    rating: "★★★★★",
    review:
      "Beautiful experience from start to finish. The premium service and attention to detail were impressive."
  },
  {
    name: "Emma Johnson",
    location: "Paris, France",
    rating: "★★★★★",
    review:
      "A wonderful journey with excellent hospitality. I would definitely choose Aurelia Airways again."
  }
];

function CustomerReviews() {
  return (
    <section className="reviews-section">

      <div className="reviews-heading">
        <p>TRAVELER STORIES</p>
        <h2>What Our Guests Say</h2>
        <span>
          Discover the experiences that make us special.
        </span>
      </div>

      <div className="reviews-grid">

        {reviews.map((review, index) => (
          <div className="review-card" key={index}>

            <div className="review-stars">
              {review.rating}
            </div>

            <p className="review-text">
              "{review.review}"
            </p>

            <div className="review-user">
              <div className="review-avatar">
                {review.name.charAt(0)}
              </div>

              <div>
                <h3>{review.name}</h3>
                <span>{review.location}</span>
              </div>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default CustomerReviews;
