const features = [
  {
    icon: "✦",
    title: "Premium Comfort",
    description:
      "Experience world-class comfort with our luxurious cabins and premium seating."
  },
  {
    icon: "◇",
    title: "Best Prices",
    description:
      "Enjoy exceptional travel experiences with competitive flight prices."
  },
  {
    icon: "◎",
    title: "24/7 Support",
    description:
      "Our dedicated support team is always available to assist your journey."
  },
  {
    icon: "✈",
    title: "Easy Booking",
    description:
      "Book your flights effortlessly with our simple and secure booking experience."
  }
];

function WhyChoose() {
  return (
    <section className="why-section">

      <div className="why-heading">
        <p>THE AURELIA DIFFERENCE</p>
        <h2>Why Choose Aurelia?</h2>
        <span>
          We make every journey extraordinary.
        </span>
      </div>

      <div className="why-grid">
        {features.map((feature, index) => (
          <div className="why-card" key={index}>

            <div className="why-icon">
              {feature.icon}
            </div>

            <h3>{feature.title}</h3>

            <p>{feature.description}</p>

          </div>
        ))}
      </div>

    </section>
  );
}

export default WhyChoose;
