
function ServiceCard({ icon, title, description }) {
  return (
    <div className="col-md-4 col-lg-3">
      <div className="service-card text-center h-100">
        <div className="service-icon">{icon}</div>
        <h5>{title}</h5>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default ServiceCard;
