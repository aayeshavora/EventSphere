
function EventCard({ image, title, description }) {
  return (
    <div className="col-md-6 col-lg-3">
      <div className="theme-card h-100">
        <img src={image} alt={title} />

        <div className="p-3 text-center">
          <h5>{title}</h5>
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
}

export default EventCard;
