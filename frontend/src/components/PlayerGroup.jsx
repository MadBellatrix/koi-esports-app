import { useState } from 'react';
import { placeholderBase, players } from '../data/players';

const PLAYER_CARD_CLASSES = {
  'Nils "Noran" Gellenbeck': ' player-card-nils',
  'Kyle Steven Tauchmann': ' player-card-kyle',
  'Manuel Rankl': ' player-card-manuel',
  'Dennis Roelofs': ' player-card-dennis',
  'Jey': ' player-card-jey',
  'Fabian "Johannes" Prebeck': ' player-card-fabian',
  'Moritz "Mo" Hallmann': ' player-card-mo',
  'Anno': ' player-card-anno',
};

const PlayerGroup = ({ groupName, title }) => {
  const [openPlayerName, setOpenPlayerName] = useState(null);
  const groupPlayers = players.filter((player) => player.group === groupName);

  if (groupPlayers.length === 0) return null;

  const handleCardClick = (event, playerName) => {
    if (event.target.closest('a')) return;
    setOpenPlayerName((prev) => (prev === playerName ? null : playerName));
  };

  return (
    <div style={{ marginBottom: '4rem' }}>
      <h3
        style={{
          color: 'var(--color-gold)',
          borderBottom: '1px solid var(--color-border)',
          paddingBottom: '0.5rem',
          marginBottom: '1.5rem',
          fontFamily: 'var(--font-display)',
          fontSize: '1.8rem',
        }}
      >
        {title}
      </h3>

      <div
        className={`team-grid ${groupName === 'Team 1' ? 'team-grid-team-1' : ''} ${
          groupName === 'Team 2' ? 'team-grid-team-2' : ''
        }`}
      >
        {groupPlayers.map((player, index) => {
          const imgSrc =
            player.image || `${placeholderBase}${encodeURIComponent(player.name)}`;
          const cardClass = PLAYER_CARD_CLASSES[player.name] || '';
          const isOpen = openPlayerName === player.name;

          return (
            <article
              key={player.name}
              tabIndex={0}
              style={{ '--card-index': index }}
              className={`player-card panel reveal is-visible${cardClass}${
                isOpen ? ' is-open' : ''
              }`}
              onClick={(event) => handleCardClick(event, player.name)}
              onMouseLeave={() => {
                if (isOpen) setOpenPlayerName(null);
              }}
            >
              <div className="player-media">
                <img
                  className="player-photo"
                  src={imgSrc}
                  alt={player.name}
                  loading="lazy"
                  style={{
                    objectPosition: player.imagePosition || '50% 50%',
                    objectFit: player.imageFit || 'cover',
                    padding: player.imageFit === 'contain' ? '0.6rem' : undefined,
                  }}
                  onError={(e) => {
                    e.target.src = `${placeholderBase}${encodeURIComponent(player.name)}`;
                  }}
                />
              </div>

              <div className="player-body">
                <h3 className="player-name">
                  {player.name}
                  {player.countryCode && (
                    <span
                      className="player-country"
                      aria-label={`Nationalität: ${player.countryName}`}
                      title={player.countryName}
                    >
                      {player.countryCode.split('-').map((countryCode) => (
                        <span
                          key={countryCode}
                          className={`country-flag country-flag-${countryCode}`}
                          aria-hidden="true"
                        />
                      ))}
                    </span>
                  )}
                </h3>

                {(player.role || player.gamertag) && (
                  <p className="player-role">
                    {[player.role, player.gamertag].filter(Boolean).join(' | ')}
                  </p>
                )}

                {player.twitch && (
                  <a
                    className="live-status"
                    href={`https://twitch.tv/${player.twitch}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span
                      className="live-dot"
                      style={{ backgroundColor: '#b7b2a5' }}
                    ></span>
                    <span className="live-label">Twitch Kanal</span>
                  </a>
                )}

                {player.imageSource && (
                  <p className="image-credit">
                    Bildquelle:{' '}
                    {player.imageSource.url ? (
                      <a
                        href={player.imageSource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {player.imageSource.label}
                      </a>
                    ) : (
                      player.imageSource.label
                    )}
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

export default PlayerGroup;
