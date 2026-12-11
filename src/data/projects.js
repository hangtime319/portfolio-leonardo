// Para mostrar o print de um projeto: salve a imagem em public/projects/
// e troque image: null por image: './projects/nome-do-arquivo.png'.
export const projects = [
  {
    id: 'economizae',
    featured: true,
    title: 'Economizaê',
    description:
      'App de gestão financeira pessoal completo, com login e dados salvos na nuvem.',
    tags: ['React', 'Tailwind', 'Supabase'],
    href: 'https://personal-finance-app-jade-delta.vercel.app',
    linkLabel: 'ver projeto',
    image: './projects/economizae-screen.jpg',
    imageLabel: 'Print do Economizaê',
  },
  {
    id: 'crowdfunding',
    featured: true,
    title: 'Crowdfunding',
    description:
      'Página de apoio a projeto: escolha de recompensa, barra de progresso e modais acessíveis.',
    tags: ['React', 'Tailwind', 'Responsivo'],
    href: 'https://hangtime319.github.io/crowdfunding-product-page-main',
    linkLabel: 'ver projeto',
    image: './projects/crowdfunding-screen.jpg',
    imageLabel: 'Print do Crowdfunding',
  },
  {
    id: 'todo',
    title: 'TODO app',
    description:
      'Tema claro e escuro e arrastar para reordenar, no mouse, no toque e no teclado.',
    tags: ['React', 'dnd-kit'],
    href: 'https://github.com/hangtime319',
    linkLabel: 'ver no github',
    image: './projects/todo-app-screen.jpg',
    imageLabel: 'Print do TODO app',
  },
  {
    id: 'rps',
    title: 'Pedra, Papel e Tesoura',
    description:
      'Modo clássico e modo bônus (Lizard e Spock), com placar salvo no navegador.',
    tags: ['React', 'localStorage'],
    href: 'https://github.com/hangtime319',
    linkLabel: 'ver no github',
    image: './projects/pedra-papel-tesoura-screen.png',
    imageLabel: 'Print do Pedra, Papel e Tesoura',
  },
  {
    id: 'multistep',
    title: 'Formulário multi-etapas',
    description:
      'Assinatura em etapas, com validação dos campos e layout que muda do celular para o desktop.',
    tags: ['React', 'Validação'],
    href: 'https://github.com/hangtime319',
    linkLabel: 'ver no github',
    image: './projects/formulario-multi-etapas-screen.png',
    imageLabel: 'Print do formulário multi-etapas',
  },
  {
    id: 'mortgage',
    title: 'Calculadora de financiamento',
    description:
      'Calcula parcelas e total a pagar a partir dos dados do usuário, com resultado na hora.',
    tags: ['React', 'GitHub Pages'],
    href: 'https://github.com/hangtime319',
    linkLabel: 'ver no github',
    image: './projects/calculadora-financiamento-screen.png',
    imageLabel: 'Print da calculadora',
  },
]
