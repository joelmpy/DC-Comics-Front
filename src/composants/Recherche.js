import React, { useEffect, useRef, useState } from 'react';
import { CAMPS, chercher, simplifier } from '../heros';

const MAXIMUM = 6;

export default function Recherche({ heros, recherche, surRecherche, surValider, surChoix }) {
  const [ouvert, setOuvert] = useState(false);
  const [actif, setActif] = useState(-1);
  const champ = useRef(null);

  const mots = simplifier(recherche);
  // Les noms qui commencent par la recherche passent devant
  const trouves = mots
    ? chercher(heros, recherche).sort(
        (a, b) => simplifier(b.name).startsWith(mots) - simplifier(a.name).startsWith(mots)
      )
    : [];
  const proposes = trouves.slice(0, MAXIMUM);
  const visible = ouvert && mots !== '' && heros.length > 0;

  // La touche / amène directement à la recherche
  useEffect(() => {
    const raccourci = (e) => {
      if (e.key !== '/' || e.ctrlKey || e.metaKey || e.target.closest?.('input')) return;
      e.preventDefault();
      champ.current.focus();
    };
    window.addEventListener('keydown', raccourci);
    return () => window.removeEventListener('keydown', raccourci);
  }, []);

  const fermer = () => {
    setOuvert(false);
    setActif(-1);
  };
  const choisir = (hero) => {
    fermer();
    champ.current.blur();
    surChoix(hero.slug);
  };
  const envoyer = (e) => {
    e.preventDefault();
    if (visible && proposes[actif]) return choisir(proposes[actif]);
    if (!mots) return champ.current.focus();
    fermer();
    champ.current.blur();
    surValider();
  };
  const touche = (e) => {
    if (e.key === 'Escape') return fermer();
    if (!proposes.length || !['ArrowDown', 'ArrowUp'].includes(e.key)) return;
    e.preventDefault();
    setOuvert(true);
    const pas = e.key === 'ArrowDown' ? 1 : -1;
    setActif((n) => (n < 0 && pas < 0 ? proposes.length - 1 : (n + pas + proposes.length) % proposes.length));
  };

  return (
    <form
      role="search"
      className="recherche"
      onSubmit={envoyer}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && fermer()}
    >
      <label htmlFor="recherche" className="invisible">
        Chercher un personnage
      </label>
      <div className="barre">
        <button type="submit" aria-label="Chercher">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m20.5 20.5-5.2-5.2M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Z" />
          </svg>
        </button>
        <input
          ref={champ}
          id="recherche"
          type="text"
          enterKeyHint="search"
          role="combobox"
          aria-expanded={visible}
          aria-controls="propositions"
          aria-autocomplete="list"
          aria-activedescendant={visible && actif >= 0 ? `proposition-${actif}` : undefined}
          placeholder="Batman, Joker, Clark Kent…"
          autoComplete="off"
          spellCheck="false"
          value={recherche}
          onFocus={() => setOuvert(true)}
          onKeyDown={touche}
          onChange={(e) => {
            surRecherche(e.target.value);
            setOuvert(true);
            setActif(-1);
          }}
        />
        {recherche ? (
          <button
            type="button"
            aria-label="Effacer la recherche"
            onClick={() => {
              surRecherche('');
              champ.current.focus();
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        ) : (
          <kbd aria-hidden="true">/</kbd>
        )}
      </div>

      {visible && (
        <div className="propositions">
          <ul id="propositions" role="listbox" aria-label="Personnages proposés">
            {proposes.map((h, i) => (
              <li
                key={h.slug}
                id={`proposition-${i}`}
                role="option"
                aria-selected={i === actif}
                onMouseEnter={() => setActif(i)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => choisir(h)}
              >
                <img src={h.image} alt="" />
                <span>
                  <b>{h.name}</b>
                  {h.fullName}
                </span>
                <small>{CAMPS[h.camp]}</small>
              </li>
            ))}
          </ul>
          {proposes.length === 0 && <p>Aucun personnage à ce nom. Essaie Batman ou Joker.</p>}
          {trouves.length > MAXIMUM && <button type="submit">Voir les {trouves.length} résultats</button>}
        </div>
      )}
    </form>
  );
}
