import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import { chercher, couleurs } from './heros';

const stats = { intelligence: 90, force: 20, vitesse: 30, resistance: 40, pouvoir: 50, combat: 99 };
const liste = [
  { slug: 'batman', name: 'Batman', fullName: 'Bruce Wayne', camp: 'heros', ligue: true, color: '#f5c518', power: ['Arts martiaux'], stats, image: '/heros/batman.webp' },
  { slug: 'green-lantern', name: 'Green Lantern', fullName: 'John Stewart', camp: 'heros', ligue: true, color: '#0d7336', power: ['Vol'], image: '/heros/green-lantern.webp' },
  { slug: 'joker', name: 'Joker', fullName: 'Jack Napier', camp: 'mechant', stats, image: '/heros/joker.webp' },
  { slug: 'batgirl', name: 'Batgirl', fullName: 'Barbara Gordon', camp: 'heros', stats, image: '/heros/batgirl.webp' },
];
const repondre = (ok, corps) => Promise.resolve({ ok, status: ok ? 200 : 500, json: async () => corps });
const taper = (texte) => {
  fireEvent.change(screen.getByLabelText('Chercher un personnage'), { target: { value: texte } });
  fireEvent.click(screen.getByRole('button', { name: 'Chercher' }));
};

beforeEach(() => {
  window.history.replaceState(null, '', '/');
  window.scrollTo = jest.fn();
  Element.prototype.scrollIntoView = jest.fn();
  global.fetch = jest.fn(() => repondre(true, liste));
});

test('la galerie se filtre par camp', async () => {
  render(<App />);
  fireEvent.click(await screen.findByText('Méchants'));
  expect(screen.getByText('1 personnage')).toBeInTheDocument();
  expect(within(screen.getByRole('region', { name: 'Tous les personnages' })).getByText('Joker')).toBeInTheDocument();
});

test('chercher un nom exact ouvre sa fiche, et le retour marche', async () => {
  render(<App />);
  await screen.findByText('Tous les personnages');
  taper('BATMAN');
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Batman');
  expect(screen.getByText('Arts martiaux')).toBeInTheDocument();
  expect(window.location.search).toBe('?heros=batman');
  fireEvent.click(screen.getByText('Tous les personnages'));
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Justice League');
});

test('les propositions se choisissent au clavier et à la souris', async () => {
  render(<App />);
  await screen.findByText('Tous les personnages');
  const champ = screen.getByRole('combobox');
  fireEvent.focus(champ);
  fireEvent.change(champ, { target: { value: 'bat' } });
  expect(screen.getAllByRole('option')).toHaveLength(2);
  fireEvent.keyDown(champ, { key: 'ArrowDown' });
  fireEvent.keyDown(champ, { key: 'ArrowDown' });
  expect(screen.getByRole('option', { selected: true })).toHaveTextContent('Batgirl');
  fireEvent.keyDown(champ, { key: 'Escape' });
  expect(screen.queryByRole('option')).toBeNull();
  fireEvent.change(champ, { target: { value: 'napier' } });
  fireEvent.click(screen.getByRole('option'));
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Joker');
  expect(champ).toHaveValue('');
});

test('plusieurs résultats ou aucun restent dans la galerie', async () => {
  render(<App />);
  await screen.findByText('Tous les personnages');
  taper('bat');
  expect(screen.getByText('2 personnages pour « bat »')).toBeInTheDocument();
  taper('zzz');
  fireEvent.click(screen.getByText('Revoir tous les personnages'));
  expect(screen.getByText('4 personnages')).toBeInTheDocument();
});

test('une adresse directe ouvre la fiche, même sans statistiques', async () => {
  window.history.replaceState(null, '', '/?heros=green-lantern');
  render(<App />);
  expect(await screen.findByText('John Stewart')).toBeInTheDocument();
  expect(screen.queryByText('Ses forces')).toBeNull();
});

test("si l'API ne répond pas, on peut réessayer", async () => {
  global.fetch.mockImplementationOnce(() => repondre(false));
  render(<App />);
  fireEvent.click(await screen.findByText('Réessayer'));
  expect(await screen.findByText('Tous les personnages')).toBeInTheDocument();
});

test('recherche sans accents et encre lisible', () => {
  expect(chercher(liste, 'bruce wáyne')).toHaveLength(1);
  expect(couleurs(liste[0])['--encre']).toBe('#0b0b0d');
  expect(couleurs(liste[1])['--encre']).toBe('#ffffff');
});
