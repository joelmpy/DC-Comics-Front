const API = process.env.REACT_APP_API || 'https://dc-comics-back-d5y4.vercel.app';

export async function chargerHeros(signal) {
  const reponse = await fetch(`${API}/hero`, { signal });
  if (!reponse.ok) throw new Error(`L'API répond ${reponse.status}`);
  return reponse.json();
}

export const CAMPS = { heros: 'Héros', mechant: 'Méchant', neutre: 'Neutre' };
const COULEURS = { heros: '#1f4fc4', mechant: '#7a2a8c', neutre: '#4d5560' };

export const STATS = {
  intelligence: 'Intelligence',
  force: 'Force',
  vitesse: 'Vitesse',
  resistance: 'Résistance',
  pouvoir: 'Pouvoir',
  combat: 'Combat',
};

// La couleur de la fiche, et l'encre qui se lit dessus
export function couleurs(hero) {
  const fond = hero.color || COULEURS[hero.camp];
  const [r, v, b] = [1, 3, 5].map((i) => {
    const c = parseInt(fond.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const clarte = 0.2126 * r + 0.7152 * v + 0.0722 * b;
  return { '--fiche': fond, '--encre': clarte > 0.18 ? '#0b0b0d' : '#ffffff' };
}

// Sans accents, majuscules ni tirets, pour comparer deux noms
export const simplifier = (texte = '') =>
  texte
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

export function chercher(heros, texte) {
  const mots = simplifier(texte);
  if (!mots) return heros;
  return heros.filter((h) => simplifier(`${h.name} ${h.fullName || ''}`).includes(mots));
}
