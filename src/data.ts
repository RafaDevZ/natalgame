export type Phase = {
  place: string
  title: string
  prompt: string
  options: string[]
  answer: number[]
  code: string
}

export const phases: Phase[] = [
  { place: 'guarda-roupa', title: 'Presente embrulhado', prompt: 'Toque nas partes do presente nesta ordem: fita, laço e caixa.', options: ['🎀 Laço', '🎁 Caixa', '🧵 Fita'], answer: [2, 0, 1], code: '012638117001c18090b63bb5' },
  { place: 'estante de livros', title: 'Pares de Natal', prompt: 'Qual destes pares combina?', options: ['🧦 e 🧦', '🎄 e ⭐', '🎁 e 🔔'], answer: [0], code: '1d342adc4a7d2531d11b24f2' },
  { place: 'lugar do secador', title: 'Estrelas brilhantes', prompt: 'Toque nas estrelas da menor para a maior.', options: ['⭐ Média', '🌟 Grande', '✦ Pequena'], answer: [2, 0, 1], code: '8ae4dbaebfa6dfc8ab5d7ba6' },
  { place: 'cama', title: 'Palavra escondida', prompt: 'Complete: N A _ A L', options: ['T', 'M', 'S'], answer: [0], code: 'c1a15f6956fd25346b80e0b4' },
  { place: 'mesa do computador', title: 'Montando a árvore', prompt: 'Enfeite a árvore: primeiro as luzes, depois as bolas e por fim a estrela.', options: ['⭐ Estrela', '💡 Luzes', '🔴 Bolas'], answer: [1, 2, 0], code: '8b7fdd3a8df4a4bbc96f47da' },
  { place: 'gavetinha de fios', title: 'Quebra-cabeça', prompt: 'Qual peça completa a sequência? 🎄 🎁 🎄 🎁 🎄 ...', options: ['⭐', '🎁', '🔔'], answer: [1], code: 'a07bb2ebdaeacf4507f5f0a6' },
  { place: 'lugar dos potes', title: 'Qual é diferente?', prompt: 'Encontre o enfeite diferente: 🔔 🔔 🎀 🔔', options: ['🔔 Sino', '🎀 Laço', '⭐ Estrela'], answer: [1], code: 'f01342e4a4dc2d7a4907b04b' },
  { place: 'lugar dos salgadinhos', title: 'Flocos de neve', prompt: 'Limpe a neve tocando em todos os flocos, da esquerda para a direita.', options: ['❄️ 1', '❄️ 2', '❄️ 3'], answer: [0, 1, 2], code: 'fd44ea4cfd279da0e6567d87' },
  { place: 'caixa de coisas de unha', title: 'Sequência de luzes', prompt: 'Repita a sequência: vermelho, verde, dourado.', options: ['🟢 Verde', '🟡 Dourado', '🔴 Vermelho'], answer: [2, 0, 1], code: 'b80c2640ddcd4099af5e71e8' },
  { place: 'rack da televisão', title: 'Caixas misteriosas', prompt: 'A estrela está na caixa com um laço vermelho. Qual é ela?', options: ['🎁 Laço azul', '🎁 Laço vermelho', '🎁 Laço verde'], answer: [1], code: '96085a3f266d56c867633c38' },
  { place: 'gaveta de temperos', title: 'Encontre os sinos', prompt: 'Quantos sinos aparecem? 🔔 🎄 🔔 ⭐ 🔔', options: ['2', '3', '4'], answer: [1], code: 'ad7b69098f1e5a663e28b7f1' },
  { place: 'máquina de lavar', title: 'Complete a frase', prompt: 'O melhor presente é estar com quem a gente ...', options: ['esquece', 'ama', 'procura'], answer: [1], code: 'd1e9b5c79053d8aef61785e6' },
  { place: 'cadeira', title: 'Caminho do presente', prompt: 'Siga o caminho até o presente: estrela, árvore, caixa.', options: ['🎄 Árvore', '🎁 Caixa', '⭐ Estrela'], answer: [2, 0, 1], code: 'f9bfbbfc2a0cff967bbb2cc2' },
  { place: 'armário da cozinha', title: 'Bola de Natal', prompt: 'Qual par tem duas bolas da mesma cor?', options: ['🔴 🟢', '🟡 🔴', '🟢 🟢'], answer: [2], code: '1455db8ec11d26f845ef14a7' },
  { place: 'gaveteiro da cozinha', title: 'Contagem natalina', prompt: 'Quantos presentes aparecem? 🎁 ⭐ 🎁 🎄 🎁 🎁', options: ['3', '4', '5'], answer: [1], code: 'ec98a35cc379f1d3b4b399b0' },
  { place: 'armário de limpeza', title: 'Carta embaralhada', prompt: 'Monte a frase: “Você é meu presente”.', options: ['meu', 'presente', 'Você é'], answer: [2, 0, 1], code: '4af2df785963d152ce5069dd' },
  { place: 'sapateira', title: 'Luzes de Natal', prompt: 'Acenda as luzes nesta ordem: verde, dourada, vermelha.', options: ['🔴 Vermelha', '🟢 Verde', '🟡 Dourada'], answer: [1, 2, 0], code: 'a68d91e166db4ba9a78fdfc0' },
  { place: 'penteadeira', title: 'Presente certo', prompt: 'Tenho laço, mas não sou sapato. Guardo surpresas. O que sou?', options: ['Um presente', 'Uma árvore', 'Um sino'], answer: [0], code: 'd74cffcb799ee5cba1b925ee' },
  { place: 'armário do banheiro', title: 'Céu estrelado', prompt: 'Ligue as estrelas tocando nos números em ordem.', options: ['⭐ 2', '⭐ 3', '⭐ 1'], answer: [2, 0, 1], code: '44d243f601a34594189c7abf' },
  { place: 'armário da lavanderia', title: 'Presente final', prompt: 'Para abrir o último presente, toque: coração, estrela, presente.', options: ['🎁 Presente', '❤️ Coração', '⭐ Estrela'], answer: [1, 2, 0], code: '33ecfeaf61077ab3c475ae5e' },
]

export const ticketValue = (phase: Phase) => `nosso-natal:${phase.code}`
