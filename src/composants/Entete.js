import React from 'react';
import Lien from './Lien';
import Recherche from './Recherche';

export default function Entete({ surAccueil, ...recherche }) {
  return (
    <header className="entete">
      <div className="cadre">
        <Lien slug={null} surChoix={surAccueil} className="marque">
          Justice League
        </Lien>
        <Recherche {...recherche} />
      </div>
    </header>
  );
}
