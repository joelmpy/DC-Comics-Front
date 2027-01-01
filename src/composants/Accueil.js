import React from 'react';
import accueil1440 from '../images/accueil-1440.webp';
import accueil2560 from '../images/accueil-2560.webp';
import equipe from '../images/equipe.webp';
import ligue from '../images/ligue.webp';
import { couleurs } from '../heros';
import Galerie from './Galerie';
import Lien from './Lien';

export default function Accueil({ heros, etat, inconnu, recherche, surRecherche, surChoix, surReessayer }) {
  const septs = heros.filter((h) => h.ligue);
  return (
    <>
      <section className="affiche">
        <img
          src={accueil1440}
          srcSet={`${accueil1440} 1440w, ${accueil2560} 2560w`}
          sizes="(max-width: 800px) 200vw, 100vw"
          alt="Planche de bande dessinée : Superman, Batman, Wonder Woman et la Ligue au combat"
        />
        <div className="cadre">
          <h1>Justice League</h1>
          <p>
            Il est temps d'être l'équipe qu'ils pensaient que nous étions, au lieu de l'équipe que nous avons été ces
            cinq dernières années.
          </p>
        </div>
      </section>

      {inconnu && <p className="message cadre">Ce personnage n'est pas dans la liste. Choisis-en un autre ici.</p>}

      {etat === 'erreur' && (
        <div className="message cadre" role="alert">
          <p>Les personnages n'ont pas pu être chargés.</p>
          <button type="button" onClick={surReessayer}>
            Réessayer
          </button>
        </div>
      )}
      {etat === 'attente' && (
        <p className="message cadre" role="status">
          Chargement des personnages…
        </p>
      )}

      {septs.length > 0 && (
        <ul className="cases" aria-label="Les sept de la Ligue">
          {septs.map((h, i) => (
            <li key={h.slug} style={{ ...couleurs(h), '--rang': i }}>
              <Lien slug={h.slug} surChoix={surChoix}>
                <img src={h.image} alt="" />
                <span>{h.name}</span>
              </Lien>
            </li>
          ))}
        </ul>
      )}

      <section className="ligue cadre">
        <div>
          <h2>La Ligue</h2>
          <p>
            La Justice League est une organisation composée des plus grands super-héros du monde. Ensemble, ils
            luttent contre le crime et l'injustice, et forment la première ligne de défense de la Terre contre les
            menaces terrestres, extraterrestres et interdimensionnelles.
          </p>
          <p>
            Les membres fondateurs sont Aquaman, Batman, Cyborg, Flash, Green Lantern, Superman et Wonder Woman.
          </p>
        </div>
        <img src={equipe} alt="La Justice League réunie, en dessin" width="791" height="1200" loading="lazy" />
      </section>

      <section className="combat">
        <img src={ligue} alt="Flash, Cyborg, Wonder Woman, Superman, Batman et Aquaman côte à côte" loading="lazy" />
        <p className="cadre">L'équipe fait la force de la Justice League.</p>
      </section>

      {heros.length > 0 && (
        <Galerie heros={heros} recherche={recherche} surRecherche={surRecherche} surChoix={surChoix} />
      )}
    </>
  );
}
