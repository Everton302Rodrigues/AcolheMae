import { PostpartumTopic, CareGuideItem } from '../types';

export const QUICK_TOPICS: PostpartumTopic[] = [
  {
    id: 'pega-amamentacao',
    title: 'Pega Correta na Amamentação',
    description: 'Como evitar dores e fissuras ao amamentar seu bebê',
    category: 'amamentacao',
    prompt: 'Como saber se o bebê está fazendo a pega correta no peito e o que fazer se sentir dor ao amamentar?',
    iconName: 'Heart',
  },
  {
    id: 'coto-umbilical',
    title: 'Cuidado com Coto Umbilical',
    description: 'Higienização diária, álcool 70% e sinais normais de queda',
    category: 'bebe',
    prompt: 'Como higienizar o coto umbilical do bebê no dia a dia e quais os sinais de infecção que devo observar?',
    iconName: 'ShieldCheck',
  },
  {
    id: 'colica-sono',
    title: 'Cólicas e Sono do Bebê',
    description: 'Massagens, compressas mornas e ambiente de sono seguro',
    category: 'bebe',
    prompt: 'O que posso fazer para aliviar a cólica do meu bebê recém-nascido e como garantir um sono seguro?',
    iconName: 'Moon',
  },
  {
    id: 'cicatriz-cesarea',
    title: 'Recuperação de Cesárea / Parto Normal',
    description: 'Cuidados com os pontos, sangramento (lóquios) e repouso',
    category: 'mae',
    prompt: 'Quais cuidados devo ter com a cicatrização da cesárea ou episiotomia e o que é normal no sangramento pós-parto?',
    iconName: 'Activity',
  },
  {
    id: 'baby-blues',
    title: 'Tristeza Pós-Parto (Baby Blues)',
    description: 'Entenda oscilações hormonais, ansiedade e quando pedir ajuda',
    category: 'saude-mental',
    prompt: 'Sinto vontade de chorar sem motivo nos primeiros dias. Isso é o Baby Blues? Qual a diferença para a depressão pós-parto?',
    iconName: 'Smile',
  },
  {
    id: 'febre-bebe',
    title: 'Temperatura e Febre no Recém-Nascido',
    description: 'Quando considerar febre no bebê com menos de 3 meses',
    category: 'bebe',
    prompt: 'A partir de qual temperatura é considerada febre no recém-nascido e o que devo fazer se ele esquentar?',
    iconName: 'Thermometer',
  },
];

export const CARE_GUIDE_ITEMS: CareGuideItem[] = [
  {
    id: 'guide-amamentacao',
    title: 'Guia de Amamentação sem Dor',
    category: 'amamentacao',
    summary: 'A amamentação em livre demanda deve ser confortável. A boca do bebê deve abranger quase toda a aréola, não apenas o bico.',
    tips: [
      'Boca bem aberta tipo "peixinho" com lábios virados para fora.',
      'Queixo do bebê encostado na mama e nariz livre.',
      'Você deve ouvir o som de deglutição (engolindo), não barulho de estalido ou chupar canudinho.',
      'Passe o próprio leite materno nos mamilos ao final de cada mamada para auxiliar na cicatrização.',
    ],
    warningSigns: [
      'Mamas muito duras, quentes, vermelhas com febre na mãe (sinal de mastite).',
      'Dor insuportável contínua durante toda a mamada.',
      'Bebê que dorme rápido demais e não ganha peso.',
    ],
  },
  {
    id: 'guide-bebe',
    title: 'Cuidados com o Recém-Nascido',
    category: 'bebe',
    summary: 'Nos primeiros 28 dias, o recém-nascido precisa de ambiente calmo, aquecimento adequado, pele a pele e higiene suave.',
    tips: [
      'Limpe o coto umbilical com gaze e álcool 70% a cada troca de fralda até cair (geralmente entre 7 e 15 dias).',
      'Banho com água morna (36.5°C a 37°C) e sabonete neutro infantil suave.',
      'Sempre coloque o bebê para dormir de barriga para cima (decúbito dorsal) em berço firme sem cobertores soltos ou bichos de pelúcia.',
      'O cocô varia de meconio (escuro e pegajoso nos primeiros dias) para amarelo esverdeado com grumos normais.',
    ],
    warningSigns: [
      'Temperatura axilar >= 37.8°C ou < 35.5°C.',
      'Pele e olhos muito amarelados até a barriga e pernas (icterícia intensa).',
      'Coto umbilical com cheiro forte, pus ou vermelhidão na pele ao redor.',
      'Menos de 4 fraldas com xixi em 24 horas após o 5º dia de vida.',
    ],
  },
  {
    id: 'guide-mae',
    title: 'Recuperação Física da Mãe',
    category: 'mae',
    summary: 'O puerpério é um período de intensa reorganização hormonal e física. Respeite o ritmo do seu corpo e priorize o descanso.',
    tips: [
      'O sangramento pós-parto (lóquios) dura cerca de 4 a 6 semanas, mudando gradativamente de vermelho vivo para rosado e castanho.',
      'Mantenha a cicatriz de cesárea ou períneo limpa e seca. Lave com água e sabonete neutro durante o banho.',
      'Beba bastante água (pelo menos 3 litros por dia), essencial para a produção de leite e funcionamento do intestino.',
      'Evite carregar pesos maiores que o seu próprio bebê durante os primeiros 30 a 45 dias.',
    ],
    warningSigns: [
      'Sangramento vaginal muito abundante (encharcando mais de 1 absorvente noturno por hora).',
      'Saída de pus, secreção com mau cheiro ou abertura de pontos na cicatriz.',
      'Febre superior a 37.8°C ou calafrios súbitos.',
      'Dor ou inchaço forte em apenas uma das pernas (sinal de possível trombose).',
    ],
  },
  {
    id: 'guide-mental',
    title: 'Saúde Mental & Bem-Estar Emocional',
    category: 'mental',
    summary: 'Sentir-se sobrecarregada nos primeiros dias é comum. Divida as tarefas com a rede de apoio e não sinta vergonha de pedir ajuda.',
    tips: [
      'O Baby Blues atinge até 80% das mães nos primeiros 10 a 14 dias devido à queda hormonal abrupta.',
      'Aceite ajuda para cozinhar, limpar a casa e segurar o bebê para você tomar um banho demorado ou dormir.',
      'Tente dormir quando o bebê dormir nos primeiros dias para repor as baterias.',
      'Lembre-se: você está aprendendo a ser mãe assim como seu bebê está aprendendo a viver no mundo.',
    ],
    warningSigns: [
      'Tristeza profunda, choro frequente ou ansiedade incapacitante que persiste por mais de 2 semanas.',
      'Incapacidade de se conectar com o bebê ou rejeição intensa.',
      'Insônia severa mesmo quando o bebê está dormindo tranquilamente.',
      'Pensamentos assustadores de fazer mal a si mesma ou ao bebê.',
    ],
  },
];

export const RED_FLAGS_LIST = [
  {
    target: 'Bebê',
    icon: 'Baby',
    color: 'red',
    items: [
      'Febre (temperatura axilar >= 37,8°C) em bebês com menos de 3 meses.',
      'Bebê muito prostrado, "molinho", gemente ou hipoativo (difícil de acordar para mamar).',
      'Dificuldade para respirar (resfolegando, afundamento das costelas ao puxar o ar, lábios arroxeados).',
      'Recusa total do peito/mamadeira em mamadas consecutivas.',
      'Goma de secreção amarelada/pus no umbigo ou vermelhidão extensa no abdômen.',
      'Icterícia que avança para as pernas e pés (bebê muito amarelado).',
    ],
  },
  {
    target: 'Mãe',
    icon: 'UserCheck',
    color: 'rose',
    items: [
      'Sangramento vaginal de início súbito muito volumoso (com coágulos grandes como punho).',
      'Febre acima de 37.8°C, calafrios ou dor intensa no pé da barriga.',
      'Dor no peito, falta de ar ou tosse súbita.',
      'Dor de cabeça forte e persistente acompanhada de visão embaçada ou zumbido no ouvido.',
      'Vermelhidão, calor e dor forte na mama acompanhada de febre ou nódulo duro.',
      'Pensamentos de desespero, ideação suicida ou medo incontrolável de machucar o bebê.',
    ],
  },
];

export const FAQS = [
  {
    question: 'A AcolheMãe substitui uma consulta médica com o pediatra ou obstetra?',
    answer: 'Não. A AcolheMãe é um assistente virtual baseado em inteligência artificial e protocolos médicos atualizados, criado exclusivamente para acolher, orientar e tirar dúvidas do dia a dia do puerpério. Em qualquer situação de emergência ou sintomas persistentes, você deve procurar seu médico ou pronto-socorro.',
  },
  {
    question: 'Como funciona a IA treinada em dados médicos da AcolheMãe?',
    answer: 'A nossa inteligência artificial utiliza o modelo Gemini 3.6 Flash parametrizado com diretrizes de saúde do Ministério da Saúde do Brasil, OMS e Sociedade Brasileira de Pediatria. Ela consegue responder perguntas específicas sobre amamentação, pós-parto e cuidados com recém-nascidos de forma empática e precisa.',
  },
  {
    question: 'O que devo fazer se o assistente detectar um Sinal de Alerta?',
    answer: 'Se durante a conversa o assistente identificar qualquer sintoma de risco (como febre alta no recém-nascido ou sangramento hemorrágico), uma barra vermelha com orientações diretas de emergência será exibida no chat, indicando a necessidade de consulta médica imediata.',
  },
  {
    question: 'Como saber se meu bebê está mamando o suficiente?',
    answer: 'O principal indicador de que o bebê está mamando bem é a quantidade de fraldas molhadas (pelo menos 5 a 6 fraldas de xixi claro ao dia a partir do 5º dia de vida), o ganho de peso avaliado pelo pediatra e um bebê relaxado e satisfeito ao final das mamadas.',
  },
  {
    question: 'É normal sentir cólica na barriga enquanto amamento nos primeiros dias?',
    answer: 'Sim! Durante a amamentação, a oxitocina liberada estimula contrações do útero (chamadas de cólicas de involução uterina) para ajudar o útero a voltar ao seu tamanho normal e reduzir o sangramento.',
  },
];
