const destinations = [
  {
    name: "Paris",
    country: "France",
    price: "₹45,000",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800"
  },
  {
    name: "Maldives",
    country: "Indian Ocean",
    price: "₹32,000",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800"
  },
  {
    name: "Dubai",
    country: "United Arab Emirates",
    price: "₹25,000",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800"
  },
  {
    name: "London",
    country: "United Kingdom",
    price: "₹38,000",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800"
  }
];

function PopularDestinations() {
  return (
    <section className="destinations">
      <div className="destination-heading">
        <p>EXPLORE THE WORLD</p>
        <h2>Popular Destinations</h2>
        <span>
          Discover extraordinary places with Aurelia Airways.
        </span>
      </div>

      <div className="destination-grid">
        {destinations.map((place, index) => (
          <div className="destination-card" key={index}>
            <img src={place.image} alt={place.name} />

            <div className="destination-info">
              <p>{place.country}</p>
              <h3>{place.name}</h3>
              <span>Starting from {place.price}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PopularDestinations;
