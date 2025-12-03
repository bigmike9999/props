import React from "react";
import Card from "react-bootstrap/Card";

const Player = ({
  name = "Unknown Player",
  team = "Unknown Team",
  nationality = "Unknown",
  jerseyNumber = 0,
  age = 0,
  image = "https://via.placeholder.com/300x400?text=No+Image"
}) => {
  const cardStyles = {
    card: {
      margin: "20px",
      width: "300px",
      boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
      cursor: "pointer"
    },
    image: {
      height: "300px",
      objectFit: "cover",
      borderRadius: "8px 8px 0 0"
    },
    cardBody: {
      padding: "20px",
      backgroundColor: "#f8f9fa"
    },
    playerName: {
      fontSize: "1.5rem",
      fontWeight: "bold",
      color: "#333",
      marginBottom: "10px"
    },
    info: {
      fontSize: "0.95rem",
      color: "#666",
      marginBottom: "8px",
      display: "flex",
      justifyContent: "space-between"
    },
    label: {
      fontWeight: "600",
      color: "#333"
    },
    value: {
      color: "#007bff",
      fontWeight: "500"
    }
  };

  return (
    <Card style={cardStyles.card} className="player-card">
      <Card.Img variant="top" src={image} style={cardStyles.image} alt={name} />
      <Card.Body style={cardStyles.cardBody}>
        <Card.Title style={cardStyles.playerName}>{name}</Card.Title>
        <div style={cardStyles.info}>
          <span style={cardStyles.label}>Team:</span>
          <span style={cardStyles.value}>{team}</span>
        </div>
        <div style={cardStyles.info}>
          <span style={cardStyles.label}>Nationality:</span>
          <span style={cardStyles.value}>{nationality}</span>
        </div>
        <div style={cardStyles.info}>
          <span style={cardStyles.label}>Jersey #:</span>
          <span style={cardStyles.value}>{jerseyNumber}</span>
        </div>
        <div style={cardStyles.info}>
          <span style={cardStyles.label}>Age:</span>
          <span style={cardStyles.value}>{age}</span>
        </div>
      </Card.Body>
    </Card>
  );
};

export default Player;
