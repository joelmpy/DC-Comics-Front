import React, { useEffect, useState } from 'react';
import { CAMPS, chercher, couleurs } from '../heros';
import Lien from './Lien';

const PAS = 24;
const FILTRES = { tous: 'Tous', heros: 'Héros', mechant: 'Méchants', neutre: 'Neutres' };

export default function Galerie({ heros, recherche, surRecherche, surChoix }) {
  const [camp, setCamp] = useState('tous');
  const [combien, setCombien] = useState(PAS);
  useEffect(() => setCombien(PAS), [camp, recherche]);

  const trouves = chercher(heros, recherche).filter((h) => camp === 'tous' || h.camp === camp);

  return (
    <section id="personnages" className="galerie cadre" aria-labelledby="titre-galerie">
      <h2 id="titre-galerie">Tous les personnages</h2>
      <div className="filtres" role="group" aria-label="Filtrer par camp">
        {Object.entries(FILTRES).map(([cle, nom]) => (
          <button key={cle} type="button" aria-pressed={camp === cle} onClick={() => setCamp(cle)}>
            {nom}
          </button>
        ))}
      </div>
      <p role="status">
        {trouves.length} {trouves.length > 1 ? 'personnages' : 'personnage'}
        {recherche.trim() && ` pour « ${recherche.trim()} »`}
      </p>
      {trouves.length === 0 && (
        <button
          type="button"
          className="action"
          onClick={() => {
            surRecherche('');
            setCamp('tous');
          }}
        >
          Revoir tous les personnages
        </button>
      )}
      <ul className="tuiles">
        {trouves.slice(0, combien).map((h) => (
          <li key={h.slug} style={couleurs(h)}>
            <Lien slug={h.slug} surChoix={surChoix}>
              <img src={h.image} alt="" loading="lazy" />
              <span>
                <b>{h.name}</b>
                {h.fullName || CAMPS[h.camp]}
              </span>
            </Lien>
          </li>
        ))}
      </ul>
      {combien < trouves.length && (
        <button type="button" className="action" onClick={() => setCombien((n) => n + PAS)}>
          Voir plus de personnages
        </button>
      )}
    </section>
  );
}
