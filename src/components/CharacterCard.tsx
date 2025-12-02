// A simple card to display the character in the character list

import React from 'react';
import type { Character } from '../types';
import { Link } from 'react-router-dom';

const CharacterCard: React.FC<{ c: Character }> = ({ c }) => {
  return (
    <div
      style={{
        border: '1px solid #ddd',
        padding: 12,
        borderRadius: 8,
        width: 220,
      }}
    >
      <Link
        to={`/character/${c.id}`}
        style={{ textDecoration: 'none', color: 'inherit' }}
      >
        {/* Character Image */}
        <img
          src={c.image}
          alt={c.name}
          width={180}
          height={180}
          style={{ borderRadius: 8 }}
        />

        {/* Character Name */}
        <h3 style={{ margin: '8px 0 4px' }}>{c.name}</h3>

        {/* Short Information under Name */}
        <div style={{ fontSize: 13, color: '#555' }}>
          {c.species} • {c.status}
        </div>
      </Link>
    </div>
  );
};

export default CharacterCard;
