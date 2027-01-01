import React from 'react';
import Lien from './Lien';

export default function Entete({ heros, recherche, surRecherche, surValider, surAccueil }) {
  const envoyer = (e) => {
    e.preventDefault();
    if (recherche.trim()) surValider();
  };
  return (
    <header className="entete cadre">
      <Lien slug={null} surChoix={surAccueil} className="marque">
        Justice League
      </Lien>
      <form role="search" onSubmit={envoyer}>
        <label htmlFor="recherche" className="invisible">
          Chercher un personnage
        </label>
        <input
          id="recherche"
          type="search"
          list="noms"
          placeholder="Personnage : Batman"
          autoComplete="off"
          value={recherche}
          onChange={(e) => surRecherche(e.target.value)}
        />
        <datalist id="noms">
          {[...new Set(heros.map((h) => h.name))].map((nom) => (
            <option key={nom} value={nom} />
          ))}
        </datalist>
        <button type="submit">Chercher</button>
      </form>
    </header>
  );
}
