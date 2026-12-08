import { useEffect } from 'react';
import GameCards from '../components/GameCards';

const Team = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <section className="section" id="team">
      <div className="section-inner">
        <p className="eyebrow">Wer wir sind</p>
        <h2 className="section-title">Unsere Teams</h2>

        <GameCards />
      </div>
    </section>
  );
};

export default Team;
