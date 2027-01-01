import React, { useCallback, useEffect, useState } from 'react';
import Accueil from './composants/Accueil';
import Entete from './composants/Entete';
import Fiche from './composants/Fiche';
import Pied from './composants/Pied';
import { chargerHeros, chercher, simplifier } from './heros';

const lireAdresse = () => new URLSearchParams(window.location.search).get('heros');

function App() {
  const [heros, setHeros] = useState([]);
  const [etat, setEtat] = useState('attente');
  const [essai, setEssai] = useState(0);
  const [slug, setSlug] = useState(lireAdresse);
  const [recherche, setRecherche] = useState('');

  useEffect(() => {
    const controle = new AbortController();
    setEtat('attente');
    chargerHeros(controle.signal)
      .then((liste) => {
        setHeros(liste);
        setEtat('pret');
      })
      .catch((erreur) => {
        if (erreur.name !== 'AbortError') setEtat('erreur');
      });
    return () => controle.abort();
  }, [essai]);

  // Boutons précédent et suivant du navigateur
  useEffect(() => {
    const suivre = () => setSlug(lireAdresse());
    window.addEventListener('popstate', suivre);
    return () => window.removeEventListener('popstate', suivre);
  }, []);

  const hero = heros.find((h) => h.slug === slug);

  useEffect(() => {
    document.title = hero ? `${hero.name} : DC Comics` : 'Justice League : les personnages de DC Comics';
  }, [hero]);

  const ouvrir = useCallback((suivant) => {
    window.history.pushState(null, '', suivant ? `?heros=${suivant}` : window.location.pathname);
    setSlug(suivant);
    window.scrollTo(0, 0);
  }, []);

  // Un seul résultat, ou le nom exact : on ouvre la fiche. Sinon on montre la galerie filtrée.
  const valider = () => {
    const exact = heros.find((h) => simplifier(h.name) === simplifier(recherche));
    const trouves = chercher(heros, recherche);
    const choix = exact || (trouves.length === 1 && trouves[0]);
    if (choix) {
      setRecherche('');
      ouvrir(choix.slug);
      return;
    }
    if (slug) ouvrir(null);
    setTimeout(() => document.getElementById('personnages')?.scrollIntoView());
  };

  const choisir = (suivant) => {
    setRecherche('');
    ouvrir(suivant);
  };

  const accueil = () => {
    setRecherche('');
    ouvrir(null);
  };

  return (
    <>
      <Entete
        heros={heros}
        recherche={recherche}
        surRecherche={setRecherche}
        surValider={valider}
        surChoix={choisir}
        surAccueil={accueil}
      />
      <main>
        {hero ? (
          <Fiche key={hero.slug} hero={hero} heros={heros} surChoix={ouvrir} surAccueil={accueil} />
        ) : (
          <Accueil
            heros={heros}
            etat={etat}
            inconnu={etat === 'pret' && Boolean(slug)}
            recherche={recherche}
            surRecherche={setRecherche}
            surChoix={ouvrir}
            surReessayer={() => setEssai((n) => n + 1)}
          />
        )}
      </main>
      <Pied />
    </>
  );
}

export default App;
