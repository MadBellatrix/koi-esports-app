import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import PlayerGroup from '../components/PlayerGroup';
import { GAME_TEAMS } from '../data/players';

const GameTeam = () => {
  const { gameSlug } = useParams();
  const gameConfig = gameSlug ? GAME_TEAMS[gameSlug] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [gameSlug]);

  if (!gameConfig) {
    return (
      <section className="section">
        <div className="section-inner">
          <p className="eyebrow">Spiele</p>
          <h2 className="section-title">Spiel nicht gefunden</h2>
          <Link to="/team" className="btn">
            Zurück zu den Spielen
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section" id="game-team">
      <div className="section-inner section-inner-wide">
        <Link to="/team" className="game-back-link">
          ← Zurück zu den Spielen
        </Link>

        <p className="eyebrow">{gameConfig.eyebrow}</p>
        <h2 className="section-title">{gameConfig.title}</h2>

        {gameConfig.groups.map(({ groupName, title }) => (
          <PlayerGroup key={groupName} groupName={groupName} title={title} />
        ))}
      </div>
    </section>
  );
};

export default GameTeam;
