import React from "react";
import "./Card.css";

const Card = ({ title, description, image }) => {
  return (
    <div className="card">
      <div className="card-border">
        <div className="card-content">
          {image && <img src={image} alt={title} className="card-img" />}
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
};

export default Card;