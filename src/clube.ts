// Todos os dados do clube ficam aqui. Campos vazios aparecem como "a confirmar".
export const clube = {
  nome: 'Três Irmãos Futebol Clube',
  /** Só números, com DDI e DDD. Ex.: '5571999999999' */
  whatsapp: '5553999252906',
  telefone: '(53) 99925-2906',
  /** Usuário sem @ */
  instagram: '',
  endereco: '',
}

export type Turma = {
  nome: string
  idadeMin: number
  idadeMax: number
  foco: string
  /** Ex.: 'Terça e quinta, 17h às 18h' */
  horario: string
}

export const turmas: Turma[] = [
  { nome: 'Sub-7', idadeMin: 5, idadeMax: 6, foco: 'Brincar com a bola, correr, equilibrar e aprender a dividir o campo.', horario: '' },
  { nome: 'Sub-9', idadeMin: 7, idadeMax: 8, foco: 'Condução, passe curto e os primeiros jogos em espaço reduzido.', horario: '' },
  { nome: 'Sub-11', idadeMin: 9, idadeMax: 10, foco: 'Domínio, drible e noção de posição dentro do time.', horario: '' },
  { nome: 'Sub-13', idadeMin: 11, idadeMax: 12, foco: 'Passe sob pressão, marcação e jogo coletivo.', horario: '' },
  { nome: 'Sub-15', idadeMin: 13, idadeMax: 14, foco: 'Tática, finalização e preparo físico adequado à idade.', horario: '' },
  { nome: 'Sub-17', idadeMin: 15, idadeMax: 16, foco: 'Leitura de jogo, intensidade e rotina de competição.', horario: '' },
]

export const camisas = [
  { numero: 10, verbo: 'Criar', texto: 'Levantar a cabeça, enxergar o companheiro e acertar o passe.' },
  { numero: 11, verbo: 'Avançar', texto: 'Conduzir em velocidade, driblar e ter coragem de tentar de novo.' },
  { numero: 9, verbo: 'Finalizar', texto: 'Se posicionar na área, bater com as duas pernas e manter a calma.' },
]

export const levar = ['Chuteira ou tênis', 'Caneleira', 'Meião e roupa leve', 'Garrafa de água']
