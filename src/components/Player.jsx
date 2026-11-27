function Player({
  name = "Unknown Player",
  team = "Unknown Team",
  nationality = "Unknown",
  jerseyNumber = 0,
  age = 0,
  imageUrl = "https://placehold.co/300x200",
}) {
  return (
    <div
      className="card h-100 shadow"
      style={{ width: "18rem", margin: "15px" }}
    >
      <img
        src={imageUrl}
        className="card-img-top"
        alt={name}
        style={{ width: "100%", objectFit: "cover" }}
      />

      <div className="card-body">
        <h5 className="card-title">{name}</h5>

        <p className="card-text">
          <strong>Team:</strong> {team} <br />
          <strong>Nationality:</strong> {nationality} <br />
          <strong>Jersey Number:</strong> {jerseyNumber} <br />
          <strong>Age:</strong> {age}
        </p>
      </div>
    </div>
  );
}

export default Player;
