import { useState } from 'react';

function Card({ title, image }) {
  const [isLiked, setIsLiked] = useState(false);

  const handleToggleLike = () => {
    setIsLiked((prevLiked) => !prevLiked);
  };

  return (
    <article className={`card ${isLiked ? 'card--liked' : ''}`}>
      {image && (
        <div className="card__media">
          <img className="card__image" src={image} alt={title} />
        </div>
      )}

      <div className="card__body">
        <div className="card__header">
          <h2 className="card__title">{title}</h2>
          <span className={`card__badge ${isLiked ? 'card__badge--liked' : 'card__badge--not-liked'}`}>
            {isLiked ? 'Liked' : 'Not liked'}
          </span>
        </div>

        <button
          type="button"
          className={`card__button ${isLiked ? 'card__button--liked' : ''}`}
          onClick={handleToggleLike}
          aria-pressed={isLiked}
        >
          <span aria-hidden="true">{isLiked ? '♥' : '♡'}</span>
          <span>{isLiked ? 'Unlike' : 'Like'}</span>
        </button>
      </div>
    </article>
  );
}

export default Card;
