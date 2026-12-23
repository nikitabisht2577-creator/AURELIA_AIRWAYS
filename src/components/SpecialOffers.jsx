const offers = [
  {
    city: "Paris",
    country: "France",
    discount: "20% OFF",
    price: "₹45,000",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800"
  },
  {
    city: "Dubai",
    country: "UAE",
    discount: "15% OFF",
    price: "₹25,000",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800"
  },
  {
    city: "Maldives",
    country: "Indian Ocean",
    discount: "25% OFF",
    price: "₹32,000",
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800"
  }
];

function SpecialOffers() {
  return (
    <section className="offers-section">

      <div className="offers-heading">
        <p>EXCLUSIVE DEALS</p>
        <h2>Special Flight Offers</h2>
        <span>
          Extraordinary journeys, exceptional savings.
        </span>
      </div>

      <div className="offers-grid">

        {offers.map((offer, index) => (
          <div className="offer-card" key={index}>

            <img src={offer.image} alt={offer.city} />

            <div className="discount-tag">
              {offer.discount}
            </div>

            <div className="offer-content">
              <p>{offer.country}</p>
              <h3>{offer.city}</h3>
              <span>
                Starting from {offer.price}
              </span>

              <button>
                Explore Offer →
              </button>
            </div>

          </div>
        ))}

      </div>
    </section>
  );
}

export default SpecialOffers;
