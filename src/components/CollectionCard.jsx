import React from 'react';

/**
 * CollectionCard — displays a single collection category in the masonry grid.
 *
 * Props:
 *   name    — collection name (e.g. "Bridal")
 *   count   — number of pieces (e.g. "24 pieces")
 *   image   — image src path (from public/images/)
 *   alt     — image alt text
 *   href    — link destination. Default: "#"
 */
const CollectionCard = ({ name, count, image, alt, href = '#' }) => {
  return (
    <a href={href} className="collection-item">
      <div className="collection-image">
        <img src={image} alt={alt} />
      </div>
      <div className="collection-overlay">
        <h3 className="collection-name">{name}</h3>
        <p className="collection-count">{count}</p>
      </div>
    </a>
  );
};

export default CollectionCard;
