export const site = {
  name: "Grupo Terapêutico AH/SD",
  title: "Grupo Terapêutico para Adultos com Altas Habilidades/Superdotação",
  description:
    "Grupo terapêutico on-line de fortalecimento emocional para adultos superdotados, conduzido pela neuropsicóloga Letícia Modafari. Segundas, das 19h20 às 20h40. Vagas abertas.",
  url: "https://grupo.leticianeuropsi.com.br",
  whatsappNumber: "5518988264576",
  whatsappDisplay: "(18) 98826-4576",
  instagram: "https://www.instagram.com/leticianeuropsicologasd",
  instagramHandle: "@leticianeuropsicologasd",
  website: "https://leticianeuropsi.com.br/",
  crp: "CRP 06/221638",
};

/** Cada botão abre a conversa com a Letícia já com a mensagem do que a pessoa quer. */
const inicio = "Olá, Letícia! Vi a página do grupo terapêutico para adultos com altas habilidades/superdotação";

export const mensagens = {
  participar: `${inicio} e quero fazer parte do grupo.`,
  valor: `${inicio} e quero saber o valor atual e como participar.`,
  duvida: `${inicio} e tenho uma dúvida antes de participar.`,
} as const;

export type Assunto = keyof typeof mensagens;

export function whatsappLink(assunto: Assunto = "participar") {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(mensagens[assunto])}`;
}

export const schedule = {
  day: "Segundas-feiras",
  start: "19h20",
  end: "20h40",
  minutes: 80,
  perMonth: 3,
  format: "On-line, ao vivo",
};

export const benefits = [
  {
    title: "Entender o próprio funcionamento",
    text: "Compreensão do seu funcionamento mental e emocional, para que a intensidade deixe de ser um mistério.",
    icon: "brain",
  },
  {
    title: "Inteligência emocional e autorregulação",
    text: "Recursos para reconhecer o que sente e escolher como responder, em vez de ser levado pela onda.",
    icon: "waves",
  },
  {
    title: "Manejo da intensidade e da sobrecarga",
    text: "Estratégias para lidar com a intensidade emocional e a sobrecarga cognitiva do dia a dia.",
    icon: "gauge",
  },
  {
    title: "Autoestima, identidade e segurança interna",
    text: "Fortalecimento de quem você é, sem precisar se encolher para caber.",
    icon: "shield",
  },
  {
    title: "Autonomia para decidir",
    text: "Desenvolvimento da autonomia emocional e da capacidade de tomar decisões com mais clareza.",
    icon: "compass",
  },
  {
    title: "Relações mais leves",
    text: "Melhoria das relações interpessoais, com menos atrito e mais entendimento.",
    icon: "users",
  },
  {
    title: "Questões existenciais",
    text: "Espaço para compreender e elaborar as perguntas grandes que mentes muito ativas costumam carregar.",
    icon: "sparkles",
  },
  {
    title: "Habilidades metacognitivas",
    text: "Aprender a observar o próprio pensamento e a usá-lo a seu favor.",
    icon: "eye",
  },
  {
    title: "Pertencimento",
    text: "Sentimento de pertencimento e identificação com outras pessoas que funcionam de um jeito parecido.",
    icon: "heart",
  },
  {
    title: "Mais repertório",
    text: "Ampliação do repertório de estratégias para lidar com os desafios da vida.",
    icon: "layers",
  },
] as const;

export const recognitions = [
  "Sua cabeça não desliga, nem quando você quer descansar.",
  "Você sente tudo com uma intensidade que as pessoas ao redor nem sempre entendem.",
  "Desde cedo teve a sensação de não se encaixar, mesmo rodeado de gente.",
  "Perfeccionismo e autocobrança caminham junto com você.",
  "Muita coisa interessa ao mesmo tempo, e escolher uma vira um problema.",
  "Às vezes desconfia que não é tão capaz quanto dizem.",
  "Conversas rasas cansam, e conversas profundas são raras.",
  "Senso de justiça aguçado, que incomoda quando algo parece errado.",
];

export const marquee = [
  "Pensamento rápido",
  "Sensibilidade intensa",
  "Curiosidade insaciável",
  "Solidão intelectual",
  "Overthinking",
  "Senso de justiça",
  "Perfeccionismo",
  "Busca por sentido",
];

export const foundations = [
  { name: "Psicologia", text: "Base clínica para o direcionamento terapêutico de cada encontro." },
  { name: "Neuropsicologia", text: "Compreensão de como a mente superdotada processa, sente e reage." },
  { name: "Metacognição", text: "Pensar sobre o próprio pensar, para ganhar autonomia." },
  { name: "Método Modafari", text: "Os conceitos desenvolvidos pela Letícia no trabalho com adultos AH/SD." },
];

export const steps = [
  {
    title: "Chame a Letícia no WhatsApp",
    text: "O botão abre uma conversa direta com ela, com a mensagem pronta de que você quer fazer parte do grupo terapêutico.",
  },
  {
    title: "Converse com a Letícia",
    text: "Tire suas dúvidas, conheça o valor atual e veja se o grupo faz sentido para o seu momento.",
  },
  {
    title: "Participe do próximo encontro",
    text: "Segunda-feira, 19h20, on-line. Você entra, é acolhido e começa o processo.",
  },
];

export const faq = [
  {
    q: "O botão do WhatsApp já me coloca no grupo terapêutico?",
    a: "Não. O botão abre uma conversa direta com a Letícia, com a mensagem de que você quer participar. Ela responde, tira suas dúvidas e explica como entrar. O grupo terapêutico é fechado e reservado aos participantes, para preservar o sigilo.",
  },
  {
    q: "O grupo é só para quem já tem laudo de superdotação?",
    a: "O grupo é voltado a adultos com altas habilidades/superdotação. Se você suspeita que é superdotado mas ainda não passou por avaliação, converse com a Letícia. Ela também realiza avaliação neuropsicológica e vai orientar o melhor caminho para o seu caso.",
  },
  {
    q: "Como funcionam os encontros?",
    a: "São encontros on-line, ao vivo, às segundas-feiras, das 19h20 às 20h40, três vezes por mês. Cada encontro tem direcionamento terapêutico: há troca entre os participantes, mas também um percurso de desenvolvimento conduzido pela Letícia.",
  },
  {
    q: "Quanto custa?",
    a: "Hoje o grupo tem um valor simbólico, pensado para que mais pessoas superdotadas tenham acesso. Ele deve ser reajustado conforme a procura crescer. O valor atual é informado na conversa inicial.",
  },
  {
    q: "É a mesma coisa que terapia individual?",
    a: "Não. O grupo não substitui a psicoterapia individual, e muitas pessoas fazem os dois. A força do grupo está no pertencimento: ouvir e ser ouvido por quem funciona de um jeito parecido, com direcionamento profissional.",
  },
  {
    q: "O que é dito no grupo fica no grupo?",
    a: "Sim. O grupo é conduzido por uma psicóloga registrada no CRP e segue o sigilo profissional. Os participantes também se comprometem com a confidencialidade do que é compartilhado.",
  },
  {
    q: "Preciso falar nos encontros?",
    a: "Você participa no seu ritmo. Há quem chegue falando e há quem prefira ouvir primeiro. O ambiente é de acolhimento, não de cobrança.",
  },
];
