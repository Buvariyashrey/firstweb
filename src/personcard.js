// src/PersonCard.js
import React from 'react';
import person from './person';

function PersonCard() {
  return (
    <div>
      <h2>Name: {person.name}</h2>
      <h3>Surname: {person.surname}</h3>
    </div>
  );
}

export default PersonCard;
