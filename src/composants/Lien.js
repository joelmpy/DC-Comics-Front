import React from 'react';

// Un vrai lien (nouvel onglet possible), mais qui change de fiche sans recharger la page
export default function Lien({ slug, surChoix, children, ...reste }) {
  const clic = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    surChoix(slug);
  };
  return (
    <a href={slug ? `?heros=${slug}` : '/'} onClick={clic} {...reste}>
      {children}
    </a>
  );
}
