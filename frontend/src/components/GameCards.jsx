import { Link } from 'react-router-dom';
import lolImg from '../assets/LOLBanner.png';
import valorantImg from '../assets/VALBanner.png';
import rocketImg from '../assets/RocketLeagueBanner.png'

const GAMES = [
  {
    slug: 'league-of-legends',
    title: 'League of Legends',
    image: lolImg,
    alt: 'League of Legends Cover Quelle: https://wallpapers.com/images/high/typeface-of-league-of-legends-logo-as4mpgdim6id9dfl.webp',
  },
  {
    slug: 'valorant',
    title: 'Valorant',
    image: valorantImg,
    alt: 'Valorant Cover Quelle: https://wallpapers.com/images/thumbnail/iphone-xs-valorant-background-1440-x-2560-23d0c8kcm5dm5c73.jpg',
  },
  {
    slug: 'rocketleague',
    title: 'RocketLeague',
    image: rocketImg,
    alt: 'Rocket League Cover',
  },
  
];

const GameCards = () => {
  return (
    <div className="games-grid">
      {GAMES.map((game) => (
        <Link
          key={game.slug}
          to={`/spiele/${game.slug}`}
          className="game-card game-card-link panel reveal is-visible"
          aria-label={`${game.title} Team ansehen`}
        >
          <img
            src={game.image}
            alt={game.alt}
            width="300"
            height="400"
            loading="lazy"
          />
        </Link>
      ))}
    </div>
  );
};

export default GameCards;
