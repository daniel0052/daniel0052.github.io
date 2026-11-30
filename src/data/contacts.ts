// Fonte: docs/content.md › Contato (C-CONT-*).
// US-04.AC-3 / NFR-SEC-05: o e-mail fica em partes invertidas e só é montado no navegador.
const reverse = (s: string) => s.split('').reverse().join('');

export const email = {
  user: reverse('daniel.farias.lima'), // C-CONT-1
  domain: reverse('gmail.com'),
};

export const links = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/daniel-farias-lima-7b8458296/' }, // C-CONT-2
  { label: 'GitHub', href: 'https://github.com/daniel0052' }, // C-CONT-3
];

export const contactSection = {
  title: 'Vamos conversar?', // C-CONT-4
  text: 'Quer trocar uma ideia sobre desenvolvimento ou sobre algum projeto? Fale comigo.', // C-CONT-5
};
