import { ServiceItem, BeforeAfterItem, TestimonialReview, DirectMessageProof, AudioReview, VehicleTypeOption, HotspotArea } from '../types';

export const COMPANY_INFO = {
  name: 'Master Prime Estética Automotiva',
  tagline: 'LAVAGEM PREMIUM',
  subtagline: 'O padrão que seu carro merece.',
  slogan: 'Na Master Prime Estética Automotiva, cada detalhe faz a diferença. Trabalhamos com técnicas e produtos de alta qualidade para deixar seu veículo com aparência impecável.',
  instagram: 'masterprime_estetica',
  instagramUrl: 'https://instagram.com/masterprime_estetica',
  phone: '+55 74 98133-5940',
  whatsappRaw: '5574981335940',
  address: 'Rua Duque de Caxias, nº 430 – Centro – Jacobina/BA',
  googleMapsUrl: 'https://maps.google.com/?q=Rua+Duque+de+Caxias+430+Centro+Jacobina+BA',
  wazeUrl: 'https://waze.com/ul?q=Rua+Duque+de+Caxias+430+Centro+Jacobina+BA',
  logoUrl: 'https://i.imgur.com/krndDOK.png',
  studioImageUrl: 'https://i.imgur.com/rTSOaOG.jpeg',
  openingHours: 'Segunda a Sábado: 07:30 às 18:00',
  cityState: 'Jacobina - Bahia'
};

export const getWhatsAppLink = (customText?: string) => {
  const defaultText = `Olá Master Prime! Gostaria de fazer um orçamento e agendar um horário para o meu veículo.`;
  const textToUse = customText ? customText : defaultText;
  return `https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(textToUse)}`;
};

export const FOUR_PILLARS = [
  {
    id: 'lavagem-profissional',
    title: 'LAVAGEM PROFISSIONAL',
    desc: 'Técnicas avançadas, método dois baldes com shampoo pH neutro, snow foam densa e atenção microscópica aos mínimos detalhes.',
    icon: 'Car',
    badge: 'Técnica & Cuidado'
  },
  {
    id: 'lavagem-impecavel',
    title: 'LAVAGEM IMPECÁVEL',
    desc: 'Resultado superior com acabamento de showroom que valoriza, protege e preserva o valor de mercado do seu veículo.',
    icon: 'Sparkles',
    badge: 'Acabamento Showroom'
  },
  {
    id: 'produtos-profissionais',
    title: 'PRODUTOS PROFISSIONAIS',
    desc: 'Uso exclusivo de insumos nobres importados e nacionais homologados (Vonixx, Menzerna, CarPro) para máximo brilho e proteção duradoura.',
    icon: 'ShieldCheck',
    badge: 'Linha Premium'
  },
  {
    id: 'atendimento-especializado',
    title: 'ATENDIMENTO ESPECIALIZADO',
    desc: 'Cuidado exclusivo e personalizado do início ao fim do serviço, com diagnóstico detalhado e entrega pontual com pós-atendimento.',
    icon: 'UserCheck',
    badge: 'VIP & Personalizado'
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'lavagem-tecnica',
    title: 'Lavagem Técnica e Detalhada',
    category: 'lavagem',
    shortDesc: 'Limpeza minuciosa sem riscar a pintura, cuidando de emblemas, caixas de roda, cantos de portas e grade frontal.',
    fullDesc: 'A lavagem técnica da Master Prime utiliza processo em etapas com snow foam de alta densidade, luvas de microfibra premium, pincéis de detalhamento ultra-macios e secagem com ar filtrado e toalhas especiais para eliminar qualquer risco de micro-riscos (swirls).',
    duration: '2h a 3h',
    iconName: 'Droplets',
    highlights: ['Snow Foam com pH neutro', 'Descontaminação ferrosa', 'Limpeza minuciosa de caixas e rodas', 'Condicionamento de plásticos e pneus com acabamento acetinado'],
    recommendedFor: 'Manutenção periódica de alto padrão para quem preza pela pintura intacta.',
    badge: 'Mais Procurado'
  },
  {
    id: 'higienizacao-ar',
    title: 'Higienização de Ar-Condicionado',
    category: 'interior',
    shortDesc: 'Eliminação profunda de fungos, ácaros, bactérias e odores desagradáveis com oxi-sanitização e troca de filtro.',
    fullDesc: 'Tratamento completo das tubulações e dutos do sistema de climatização veicular através de nebulização antibacteriana e aplicação de gerador de ozônio, promovendo ar 100% puro e saudável para sua família.',
    duration: '45min a 1h',
    iconName: 'Wind',
    highlights: ['Oxi-sanitização por Ozônio', 'Eliminação de ácaros e odores de mofo e cigarro', 'Fragrância exclusiva Master Prime de longa duração', 'Melhora o fluxo e eficiência do ar'],
    recommendedFor: 'Veículos de uso diário, alérgicos, crianças e quem busca conforto e saúde.',
    badge: 'Saúde & Conforto'
  },
  {
    id: 'restauracao-farois',
    title: 'Restauração de Faróis',
    category: 'restauracao',
    shortDesc: 'Recuperação de lentes amareladas, opacas e oxidadas, devolvendo a transparência cristalina e segurança noturna.',
    fullDesc: 'Lixamento técnico gradual em múltiplos grãos para remoção da camada de policarbonato queimada pelo sol, seguido de polimento térmico e aplicação de verniz vitrificador UV com proteção prolongada contra novo amarelamento.',
    duration: '1h a 2h',
    iconName: 'SunMedium',
    highlights: ['Transparência de farol novo', 'Aumento de até 120% no alcance da iluminação noturna', 'Proteção com selante UV / Vitrificador cerâmico', 'Excelente custo-benefício comparado a comprar faróis novos'],
    recommendedFor: 'Faróis amarelados, foscos, craquelados ou com baixa luminosidade.',
    badge: 'Segurança Noturna'
  },
  {
    id: 'polimento',
    title: 'Polimento Técnico',
    category: 'pintura',
    shortDesc: 'Nivelamento do verniz, eliminação de riscos superficiais, teias de aranha (swirls) e resgate do brilho espelhado.',
    fullDesc: 'Trabalho artesanal de correção em até 3 etapas (corte, refino e lustro) utilizando politrizes roto-orbitais e compostos polidores de alta tecnologia, restaurando a pureza e a profundidade de cor da pintura original.',
    duration: '6h a 12h',
    iconName: 'Flame',
    highlights: ['Remoção de até 95% dos micro-riscos', 'Espelhamento profundo e nitidez de reflexo', 'Recuperação da cor original sem desgastar o verniz excessivamente', 'Acabamento livre de hologramas'],
    recommendedFor: 'Veículos com pintura opaca, manchada, arranhada ou antes de receber vitrificação.',
    badge: 'Resultado Espelhado'
  },
  {
    id: 'hidratacao-couro',
    title: 'Hidratação de Bancos de Couro',
    category: 'interior',
    shortDesc: 'Limpeza profunda dos poros do couro e nutrição anti-ressecamento com acabamento original fosco e toque macio.',
    fullDesc: 'Higienização meticulosa com espumas apropriadas para couro automotivo e aplicação de bálsamo hidratante nobre com proteção UV, prevenindo rachaduras, descamações e mantendo o toque aveludado sem aspecto gorduroso ou brilhoso artificial.',
    duration: '1h30 a 2h30',
    iconName: 'Armchair',
    highlights: ['Limpeza profunda dos poros sem agredir', 'Nutrição contra ressecamento e rachaduras', 'Acabamento fosco nobre original de fábrica', 'Fragrância suave e proteção contra raios solares'],
    recommendedFor: 'Carros com bancos em couro natural ou sintético a cada 3 a 6 meses.',
    badge: 'Proteção Nobre'
  },
  {
    id: 'limpeza-motor',
    title: 'Limpeza de Motor',
    category: 'restauracao',
    shortDesc: 'Detalhamento a seco e técnico do cofre do motor com proteção térmica de plásticos e borrachas.',
    fullDesc: 'Limpeza técnica segura utilizando pincéis especiais, desengraxantes biodegradáveis e ar comprimido, sem jatos de água de alta pressão prejudiciais aos módulos elétricos. Finalizado com verniz de motor protetor que repele poeira e suporta altas temperaturas.',
    duration: '1h30 a 2h',
    iconName: 'Cpu',
    highlights: ['Total segurança aos componentes eletrônicos', 'Verniz protetor térmico de motor', 'Repele poeira e maresia', 'Aspecto de motor novo de concessionária'],
    recommendedFor: 'Motores com acúmulo de poeira, óleo ou que serão inspecionados / vendidos.',
    badge: 'Segurança Total'
  },
  {
    id: 'vitrificacao-pintura',
    title: 'Vitrificação e Proteção de Pintura',
    category: 'pintura',
    shortDesc: 'Aplicação de revestimento cerâmico (Ceramic Coating 9H) para brilho vitrificado extremo e repelência a água e sujeira.',
    fullDesc: 'O topo da tecnologia de proteção automotiva mundial. Cria uma camada de sílica/grafeno de alta dureza sobre o verniz que protege contra fezes de pássaros, seiva de árvores, raios UV e ação do tempo, proporcionando efeito auto-limpante e hidrofóbico extraordinário.',
    duration: '1 a 2 dias',
    iconName: 'ShieldAlert',
    highlights: ['Dureza 9H com durabilidade de 1 a 3 anos', 'Hidrorrepelência extrema (efeito lótus)', 'Brilho molhado ultra-intenso', 'Proteção química e térmica comprovada'],
    recommendedFor: 'Carros novos, seminovos e proprietários exigentes que desejam máxima proteção e facilidade de lavagem.',
    badge: 'Alta Performance'
  },
  {
    id: 'limpeza-teto',
    title: 'Limpeza de Teto e Estofados',
    category: 'interior',
    shortDesc: 'Higienização por extração e vapor para estofados, forro de teto, cintos e carpetes sem encharcar ou descolar.',
    fullDesc: 'Técnica especializada com extratora profissional e produtos flotadores de baixa umidade específicos para não danificar a cola do forro de teto. Remove manchas antigas de gordura, fuligem e sujeira encrustada.',
    duration: '2h a 4h',
    iconName: 'Layers',
    highlights: ['Extração profunda a quente/frio', 'Preserva a integridade da cola do teto', 'Remoção de manchas e odores', 'Secagem rápida e toque renovado'],
    recommendedFor: 'Teto encardido, manchas de umidade ou bancos de tecido manchados.',
    badge: 'Interior Renovado'
  },
  {
    id: 'protecao-pintura',
    title: 'Proteção de Pintura (Selantes & Ceras Nobres)',
    category: 'pintura',
    shortDesc: 'Blindagem da pintura com ceras de carnaúba pura e selantes sintéticos de alto rendimento.',
    fullDesc: 'Aplicação de selantes sintéticos poliméricos de alta ancoragem e ceras puras de carnaúba brasileira, proporcionando toque aveludado, hidrorrepelência e realce da profundidade de cores escuras e metálicas por até 6 meses.',
    duration: '1h30 a 2h',
    iconName: 'Sparkle',
    highlights: ['Toque aveludado inigualável', 'Proteção contra poeira e chuva ácida', 'Realce de cor em pinturas metálicas e perolizadas', 'Excelente relação custo x benefício'],
    recommendedFor: 'Quem quer brilho e proteção rápida com valor super acessível.',
    badge: 'Brilho Intenso'
  }
];

export const BEFORE_AFTER_CASES: BeforeAfterItem[] = [
  {
    id: 'farol-onix',
    title: 'Restauração de Farol - Chevrolet Onix',
    vehicle: 'Chevrolet Onix',
    service: 'Restauração de Faróis + Vitrificação de Lentes UV',
    beforeImg: 'https://i.imgur.com/NcUsw27.jpeg',
    afterImg: 'https://i.imgur.com/1AQa0Nc.jpeg',
    description: 'Farol completamente oxidado, opaco e com perda de 70% da visibilidade noturna restaurado ao estado cristalino de fábrica com proteção selante UV.',
    benefits: ['100% de transparência recuperada', 'Segurança total em viagens noturnas', 'Economia de mais de R$ 800 em relação a comprar farol novo']
  },
  {
    id: 'farol-carro',
    title: 'Restauração de Farol Profissional',
    vehicle: 'Sedan Executivo',
    service: 'Restauração de Faróis com Polímero Vaporizado',
    beforeImg: 'https://i.imgur.com/rK2WwK9.png',
    afterImg: 'https://i.imgur.com/AaEqRgU.jpeg',
    description: 'Remoção cirúrgica do amarelamento severo e micro-fissuras causadas pelo sol intenso do sertão baiano.',
    benefits: ['Lente translúcida sem marcas', 'Foco de luz perfeito no corte de farol', 'Verniz protetor anti-UV de longa duração']
  },
  {
    id: 'limpeza-carro-1',
    title: 'Detalhamento Técnico & Limpeza Profunda 1',
    vehicle: 'Hatch Premium',
    service: 'Lavagem Técnica Detalhada + Descontaminação',
    beforeImg: 'https://i.imgur.com/omVwcSP.png',
    afterImg: 'https://i.imgur.com/kuXqUA6.png',
    description: 'Veículo com sujeira encrustada e resíduos de terra/minério transformado com acabamento impecável, rodas brilhando e lataria espelhada.',
    benefits: ['Descontaminação ferrosa de pintura', 'Pneus e plásticos com aspecto nobre acetinado', 'Sem nenhum risco adicionado']
  },
  {
    id: 'limpeza-carro-2',
    title: 'Detalhamento Técnico & Limpeza Profunda 2',
    vehicle: 'SUV Médio',
    service: 'Higienização Completa + Proteção de Pintura',
    beforeImg: 'https://i.imgur.com/pSTTvrL.png',
    afterImg: 'https://i.imgur.com/WYzyPxx.png',
    description: 'Cuidado extremo em cada fresta, friso e grade frontal, entregando o veículo pronto para eventos ou showroom com aroma exclusivo Master Prime.',
    benefits: ['Remoção de sujidades em cantos difíceis', 'Brilho espelhado e toque liso', 'Fragrância premium de carro zero']
  }
];

export const DIRECT_MESSAGES_PROOFS: DirectMessageProof[] = [
  {
    id: 'dm-1',
    platform: 'whatsapp',
    author: 'Dr. Marcos Silveira (Jacobina/BA)',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    time: 'Hoje às 17:42',
    messages: [
      { sender: 'masterprime', text: 'Boa tarde Dr. Marcos! Seu Corolla Cross está 100% finalizado com a vitrificação e higienização interna. Aguardando sua retirada! 🚗✨', time: '17:35' },
      { sender: 'client', text: 'Rapaz do céu... Acabei de chegar aqui na frente da Master Prime e não acreditei! O carro tá mais brilhoso que no dia que tirei da concessionária!', time: '17:38' },
      { sender: 'client', text: 'O farol do Onix da minha esposa que vcs fizeram semana passada também ficou um espetáculo. Podem contar comigo sempre, virei cliente fiel!', time: '17:40' },
      { sender: 'masterprime', text: 'Muito obrigado pela confiança, Dr. Marcos! Cuidamos de cada detalhe com a máxima dedicação! 🤝🔥', time: '17:42' }
    ]
  },
  {
    id: 'dm-2',
    platform: 'instagram',
    author: '@lucas_ferreiraba',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    time: 'Ontem às 19:15',
    messages: [
      { sender: 'client', text: 'Mano do céu, que trabalho absurdo no polimento da minha BMW! 😱🔥', time: '19:10' },
      { sender: 'client', text: 'Tinha uns arranhões que pensei que só repintando... vcs tiraram tudo sem danificar nada!', time: '19:12' },
      { sender: 'masterprime', text: 'Fala Lucas! Ficamos felizes demais que curtiu o resultado! A Master Prime trabalha com os melhores compostos da Alemanha para entregar esse padrão! 🚀', time: '19:14' },
      { sender: 'client', text: 'Vou postar nos meus stories agora e marcar vcs! Padrão Jacobina nunca viu igual!', time: '19:15' }
    ]
  },
  {
    id: 'dm-3',
    platform: 'whatsapp',
    author: 'Camila Andrade (Centro - Jacobina)',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    time: 'Segunda às 11:20',
    messages: [
      { sender: 'client', text: 'Oi pessoal da Master Prime! Vim agradecer pela higienização do ar-condicionado e dos bancos do meu Renegade!', time: '11:15' },
      { sender: 'client', text: 'Minha filha tem rinite forte e depois que vcs fizeram a oxi-sanitização com ozônio o ar ficou super limpo e com um cheirinho muito gostoso!', time: '11:18' },
      { sender: 'masterprime', text: 'Que maravilha Camila! A saúde da sua família é prioridade para nós. O ozônio elimina 99,9% de fungos e bactérias. Gratidão!', time: '11:20' }
    ]
  }
];

export const AUDIO_REVIEWS: AudioReview[] = [
  {
    id: 'audio-1',
    clientName: 'Rodrigo Medeiros',
    vehicle: 'Toyota Hilux SRX',
    audioDuration: '0:34',
    rating: 5,
    clientAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    highlight: 'Polimento Técnico + Proteção de Chassi e Motor',
    transcript: '"Fala galera da Master Prime! Passando pra dar os parabéns pelo serviço na minha Hilux. Eu pego muita poeira de fazenda aqui na região de Jacobina e o carro tava judiado. Vocês entregaram a caminhonete como se tivesse saído da fábrica hoje! O motor tá brilhando e a pintura parece um espelho. Parabéns pelo profissionalismo!"'
  },
  {
    id: 'audio-2',
    clientName: 'Fernanda Valença',
    vehicle: 'Jeep Compass Limited',
    audioDuration: '0:28',
    rating: 5,
    clientAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    highlight: 'Higienização de Bancos de Couro + Vitrificação',
    transcript: '"Gente, meu Compass tava com o couro do banco do motorista bem ressecado e sem vida. O atendimento do pessoal da Master Prime foi impecável, me explicaram tudo certinho. Quando peguei o carro, o couro tava macio, fosco igual zero km e sem aquele brilho gorduroso. Recomendo de olhos fechados!"'
  },
  {
    id: 'audio-3',
    clientName: 'Cleber Souza',
    vehicle: 'Honda Civic G10',
    audioDuration: '0:41',
    rating: 5,
    clientAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    highlight: 'Restauração de Faróis + Lavagem Detalhada',
    transcript: '"Eu ia gastar mais de mil reais trocando os dois faróis do meu Civic porque na vistoria reclamaram que tava amarelo. Um amigo me indicou a Master Prime na Rua Duque de Caxias. Fiz a restauração de faróis e a lavagem técnica. Ficou sensacional, parece vidro novo! Economizei um dinheirão e o atendimento foi nota 10."'
  }
];

export const GOOGLE_REVIEWS: TestimonialReview[] = [
  {
    id: 'rev-1',
    author: 'Anderson Costa',
    vehicle: 'BMW 320i M Sport',
    rating: 5,
    date: 'Há 3 dias',
    content: 'A melhor estética automotiva de Jacobina e de toda a região! O cuidado com os detalhes, produtos de ponta e o respeito com o cliente são de outro nível. Meu carro nunca brilhou tanto.',
    verified: true,
    serviceType: 'Vitrificação Cerâmica 9H'
  },
  {
    id: 'rev-2',
    author: 'Beatriz Vasconcelos',
    vehicle: 'Hyundai Creta',
    rating: 5,
    date: 'Há 1 semana',
    content: 'Fiz a lavagem técnica detalhada e higienização interna. O carro voltou impecável, cheiroso e sem nenhum resíduo em cantos de porta ou no motor. Super pontuais na entrega!',
    verified: true,
    serviceType: 'Lavagem Técnica & Higienização'
  },
  {
    id: 'rev-3',
    author: 'Gabriel Queiroz',
    vehicle: 'VW Nivus Highline',
    rating: 5,
    date: 'Há 2 semanas',
    content: 'Restaurei os faróis e fiz polimento comercial. O resultado superou todas as expectativas. Ambiente super limpo, equipe educada e preço justo pela qualidade extrema entregue.',
    verified: true,
    serviceType: 'Restauração de Faróis & Polimento'
  },
  {
    id: 'rev-4',
    author: 'Renata Peixoto',
    vehicle: 'Fiat Toro Ranch',
    rating: 5,
    date: 'Há 3 semanas',
    content: 'A limpeza de motor e a hidratação dos bancos de couro salvaram minha caminhonete. Estava cheia de barro vermelho e agora parece que acabou de sair da concessionária!',
    verified: true,
    serviceType: 'Limpeza de Motor & Couro'
  }
];

export const VEHICLE_TYPES: VehicleTypeOption[] = [
  {
    id: 'hatch',
    name: 'Hatch / Compacto',
    category: 'Porte Pequeno',
    icon: 'Car',
    multiplier: 1.0,
    examples: 'Ex: Onix, HB20, Polo, Gol, Mobi, Kwid'
  },
  {
    id: 'sedan',
    name: 'Sedan Médio',
    category: 'Porte Médio',
    icon: 'CarFront',
    multiplier: 1.15,
    examples: 'Ex: Corolla, Civic, Virtus, Cruze, Sentra'
  },
  {
    id: 'suv',
    name: 'SUV / Crossover',
    category: 'Porte Médio/Grande',
    icon: 'Truck',
    multiplier: 1.3,
    examples: 'Ex: Compass, Renegade, Creta, T-Cross, Tracker'
  },
  {
    id: 'picape',
    name: 'Picape / Grande / 7 Lugares',
    category: 'Porte Grande',
    icon: 'Truck',
    multiplier: 1.5,
    examples: 'Ex: Hilux, Ranger, S10, Toro, SW4, Commander'
  },
  {
    id: 'moto',
    name: 'Motocicleta Premium',
    category: 'Duas Rodas',
    icon: 'Bike',
    multiplier: 0.75,
    examples: 'Ex: BMW GS, Tiger, Hornet, MT-09, Harley'
  }
];

export const VEHICLE_CONDITIONS = [
  { id: 'boa', name: 'Bem Cuidado', desc: 'Sem danos graves, apenas sujeira de rotina e pequenos swirls.', multiplier: 1.0 },
  { id: 'moderada', name: 'Marcas de Uso / Opaco', desc: 'Pintura sem brilho, riscos superficiais visíveis ao sol e interior com manchas.', multiplier: 1.2 },
  { id: 'critica', name: 'Necessita Recuperação Profunda', desc: 'Faróis amarelados, pintura muito áspera, estofados sujos ou motor encardido.', multiplier: 1.4 }
];

export const HOTSPOT_AREAS: HotspotArea[] = [
  {
    id: 'farol',
    label: 'Faróis & Lanternas',
    x: 28,
    y: 62,
    problem: 'Lentes amareladas pelo sol, foscas e com baixa luminosidade à noite.',
    solution: 'Restauração Técnica de Faróis com Lixamento Gradual e Vitrificador UV.',
    serviceId: 'restauracao-farois',
    iconName: 'SunMedium'
  },
  {
    id: 'capo-pintura',
    label: 'Pintura & Capô',
    x: 50,
    y: 52,
    problem: 'Micro-riscos (swirls), perda de brilho, manchas de chuva ácida e contaminações.',
    solution: 'Polimento Técnico em 3 etapas e Vitrificação Cerâmica 9H / Selante Nobre.',
    serviceId: 'polimento',
    iconName: 'Sparkles'
  },
  {
    id: 'interior-ar',
    label: 'Interior & Ar-Condicionado',
    x: 62,
    y: 38,
    problem: 'Odores desagradáveis, ácaros, poeira nos dutos de ar e teto encardido.',
    solution: 'Oxi-sanitização por Ozônio + Higienização de Teto e Estofados a Vapor.',
    serviceId: 'higienizacao-ar',
    iconName: 'Wind'
  },
  {
    id: 'bancos-couro',
    label: 'Bancos de Couro',
    x: 48,
    y: 36,
    problem: 'Couro ressecado, endurecido, brilhoso artificial de gordura e risco de rasgar.',
    solution: 'Higienização Profunda dos Poros + Hidratação Nobre com toque acetinado fosco.',
    serviceId: 'hidratacao-couro',
    iconName: 'Armchair'
  },
  {
    id: 'motor',
    label: 'Cofre do Motor',
    x: 40,
    y: 68,
    problem: 'Terra de estrada, pó de minério, graxa acumulada e mangueiras ressecadas.',
    solution: 'Limpeza Técnica a Seco com Pincéis e Verniz Térmico Protetor de Motor.',
    serviceId: 'limpeza-motor',
    iconName: 'Cpu'
  }
];

export const FAQS = [
  {
    question: 'Por que fazer uma lavagem técnica em vez de uma lavagem comum?',
    answer: 'Na lavagem comum de lava-rápidos tradicionais, utilizam-se produtos alcalinos agressivos (solupã/limpa-baú) e panos sujos com areia que riscam e mancham o verniz do seu carro. Na Master Prime, usamos o método de dois baldes, luvas de microfibra macia, shampoo com pH balanceado, desengraxantes específicos e sopradores de ar filtrado, garantindo limpeza profunda com preservação total da pintura.'
  },
  {
    question: 'Quanto tempo dura a Restauração de Faróis?',
    answer: 'Ao contrário de polimentos simples com cera que amarelam em 2 semanas, nossa restauração remove fisicamente a oxidação e aplica um selante/verniz UV de alta performance, mantendo as lentes cristalinas por 1 a 2 anos, dependendo da exposição ao sol.'
  },
  {
    question: 'Qual a diferença entre Cera, Selante e Vitrificação de Pintura?',
    answer: 'A cera nobre oferece um brilho quente com durabilidade de 30 a 60 dias. O selante sintético oferece proteção química por até 6 meses. Já a vitrificação de pintura (Ceramic Coating 9H) cria uma película de vidro/sílica rígida sobre o verniz com durabilidade de 1 a 3 anos, repelência extrema a água e sujeira, proteção contra fezes de pássaros e brilho espelhado inigualável.'
  },
  {
    question: 'A limpeza de motor é segura para os componentes eletrônicos?',
    answer: 'Sim! Na Master Prime não utilizamos mangueiras de pressão descontroladas ou água direta sobre módulos e chicotes elétricos. Trabalhamos com detalhamento a seco, pincéis de cerdas suaves, produtos biodegradáveis e finalizamos com verniz térmico especial que repele poeira e maresia.'
  },
  {
    question: 'Onde fica a Master Prime e como agendar?',
    answer: 'Estamos localizados na 📍 Rua Duque de Caxias, nº 430 – Centro – Jacobina/BA. Você pode agendar de forma rápida pelo nosso WhatsApp (+55 74 98133-5940) ou pelo formulário/simulador do site.'
  },
  {
    question: 'Quais são as formas de pagamento aceitas?',
    answer: 'Aceitamos Pix (com desconto especial), Cartões de Débito e Crédito em até 12x, além de faturamento para empresas e frotas executivas.'
  }
];
