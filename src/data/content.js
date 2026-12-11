export const services = [
  {
    id: 'landing-page',
    tag: 'landing-page',
    title: 'Landing page',
    description:
      'Uma página, um objetivo: levar o visitante a pedir orçamento, agendar ou comprar.',
    features: [
      'Texto e ordem das seções pensados para a ação',
      'Layout responsivo, do celular ao desktop',
      'Botões de contato e WhatsApp no lugar certo',
      'Publicada no ar, pronta para divulgar',
    ],
    price: 'Peça o seu Orçamento',
    deadline: 'Prazo: A Definir',
  },
  {
    id: 'site-institucional',
    tag: 'site-institucional',
    title: 'Site institucional',
    description:
      'Para mostrar quem você é, o que faz e como falar com você, com a credibilidade de um endereço próprio.',
    features: [
      'Seções de apresentação, serviços e contato',
      'Visual alinhado às cores e ao tom da sua marca',
      'Acessível: contraste, teclado e leitores de tela',
      'Publicado no ar e funcionando em qualquer tela',
    ],
    price: 'Peça o seu Orçamento',
    deadline: 'Prazo: A Definir',
  },
]

export const steps = [
  {
    title: 'Conversa',
    text: 'Entendo o seu negócio, quem você quer atingir e qual ação a página precisa provocar.',
  },
  {
    title: 'Layout',
    text: 'Você vê a estrutura e o visual antes de eu começar a programar, e pede os ajustes.',
  },
  {
    title: 'Desenvolvimento',
    text: 'Construo em React e Tailwind, testando no celular e no computador durante o caminho.',
  },
  {
    title: 'Entrega',
    text: 'Publico o site no ar e confiro tudo com você antes de considerar o trabalho concluído.',
  },
]

export const principles = [
  { title: 'Celular primeiro.', text: 'A maioria dos visitantes chega por ele.' },
  {
    title: 'Acessível desde o início.',
    text: 'Contraste, foco e navegação por teclado.',
  },
  { title: 'Conversa direta.', text: 'Você fala comigo, sem intermediários.' },
]

// Trecho de código exibido no topo. Cada token: [tipo, texto].
// tipos: kw (palavra-chave), name (nome), punct (pontuação), prop (propriedade),
// str (texto), plain (espaços)
export const codeLines = [
  [['kw', 'const'], ['plain', ' '], ['name', 'leonardo'], ['plain', ' '], ['punct', '='], ['plain', ' '], ['punct', '{']],
  [['plain', '  '], ['prop', 'funcao'], ['punct', ':'], ['plain', ' '], ['str', '"Desenvolvedor front-end"'], ['punct', ',']],
  [['plain', '  '], ['prop', 'stack'], ['punct', ': ['], ['str', '"React"'], ['punct', ','], ['plain', ' '], ['str', '"Tailwind CSS"'], ['punct', ','], ['plain', ' '], ['str', '"JavaScript"'], ['punct', '],']],
  [['plain', '  '], ['prop', 'local'], ['punct', ':'], ['plain', ' '], ['str', '"Brasil"'], ['punct', ',']],
  [['plain', '  '], ['prop', 'servicos'], ['punct', ': [']],
  [['plain', '    '], ['str', '"Landing page"'], ['punct', ',']],
  [['plain', '    '], ['str', '"Site institucional"'], ['punct', ',']],
  [['plain', '  '], ['punct', '],']],
  [['plain', '  '], ['prop', 'abertoAProjetos'], ['punct', ':'], ['plain', ' '], ['kw', 'true'], ['punct', ',']],
  [['punct', '};']],
  [['name', 'leonardo'], ['punct', '.'], ['prop', 'responder'], ['punct', '();']],
]
