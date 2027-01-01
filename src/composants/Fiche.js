import React from 'react';
import { CAMPS, STATS, couleurs } from '../heros';
import Lien from './Lien';

export default function Fiche({ hero, heros, surChoix, surAccueil }) {
  const rang = heros.indexOf(hero);
  const avant = heros[(rang - 1 + heros.length) % heros.length];
  const apres = heros[(rang + 1) % heros.length];
  const infos = [
    ['Camp', CAMPS[hero.camp]],
    ['Espèce', hero.espece],
    ['Taille', hero.taille],
    ['Poids', hero.poids],
    ['Première apparition', hero.apparition],
  ].filter(([, valeur]) => valeur);

  return (
    <article className="fiche" style={couleurs(hero)}>
      <div className="portrait">
        <img src={hero.image} alt={`Portrait de ${hero.name}`} />
      </div>
      <div className="texte">
        <Lien slug={null} surChoix={surAccueil} className="retour">
          Tous les personnages
        </Lien>
        <h1>{hero.name}</h1>
        {hero.fullName && <p className="vrai-nom">{hero.fullName}</p>}
        {hero.intro && <p className="intro">{hero.intro}</p>}
        {hero.description && <p className="description">{hero.description}</p>}
        {hero.citation && (
          <blockquote>
            <p>« {hero.citation.texte} »</p>
            <footer>{hero.citation.auteur}</footer>
          </blockquote>
        )}

        {hero.power?.length > 0 && (
          <section>
            <h2>Ses pouvoirs</h2>
            <ul className="pouvoirs">
              {hero.power.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>
        )}

        {hero.stats && (
          <section>
            <h2>Ses forces</h2>
            <dl className="stats">
              {Object.entries(STATS).map(([cle, nom], i) => (
                <div key={cle} style={{ '--part': `${hero.stats[cle]}%`, '--rang': i }}>
                  <dt>{nom}</dt>
                  <dd>{hero.stats[cle]}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <dl className="infos">
          {infos.map(([nom, valeur]) => (
            <div key={nom}>
              <dt>{nom}</dt>
              <dd>{valeur}</dd>
            </div>
          ))}
        </dl>

        <nav className="voisins" aria-label="Autres personnages">
          <Lien slug={avant.slug} surChoix={surChoix}>
            <small>Précédent</small>
            {avant.name}
          </Lien>
          <Lien slug={apres.slug} surChoix={surChoix}>
            <small>Suivant</small>
            {apres.name}
          </Lien>
        </nav>
      </div>
    </article>
  );
}
