import { useEffect, useRef, useState } from 'react'
import styled from 'styled-components'

const Panel = styled.div`display: grid; gap: 18px;`
const Instruction = styled.p`color: ${({ theme }) => theme.colors.textMuted}; font-size: 15px; line-height: 1.6; margin: 0;`
const Board = styled.div<{ $columns: number }>`display: grid; grid-template-columns: repeat(${({ $columns }) => $columns}, minmax(0, 1fr)); gap: 8px;`
const Tile = styled.button<{ $active?: boolean }>`min-width: 0; min-height: 0; aspect-ratio: 1; padding: 4px; border: 1px solid ${({ theme, $active }) => $active ? theme.colors.accent : theme.colors.border}; border-radius: 12px; background: ${({ theme, $active }) => $active ? theme.colors.accent : theme.colors.surfaceRaised}; color: ${({ $active, theme }) => $active ? theme.colors.background : theme.colors.text}; font-size: clamp(18px, 6vw, 32px); cursor: pointer; &:disabled { cursor: default; opacity: .85; }`
const Action = styled.button`min-height: 48px; border: 1px solid ${({ theme }) => theme.colors.border}; border-radius: 12px; background: ${({ theme }) => theme.colors.surfaceRaised}; color: ${({ theme }) => theme.colors.text}; font-weight: 700; padding: 10px; cursor: pointer;`
const Status = styled.p`color: ${({ theme }) => theme.colors.accent}; font-size: 13px; margin: 0; min-height: 20px;`

function shuffle<T>(items: T[]): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

const symbols = ['🎄', '🎁', '⭐', '🔔', '🧦', '❄️']

function Memory({ level, onComplete }: { level: number; onComplete: () => void }) {
  const pairCount = Math.min(4 + level, 6)
  const [cards] = useState(() => shuffle([...symbols.slice(0, pairCount), ...symbols.slice(0, pairCount)]))
  const [open, setOpen] = useState<number[]>([])
  const [matched, setMatched] = useState<number[]>([])
  const [moves, setMoves] = useState(0)
  useEffect(() => {
    if (open.length !== 2) return
    const timer = window.setTimeout(() => {
      if (cards[open[0]] === cards[open[1]]) setMatched(previous => [...previous, ...open])
      setOpen([])
    }, 650)
    return () => window.clearTimeout(timer)
  }, [open, cards])
  useEffect(() => { if (matched.length === cards.length) onComplete() }, [matched, cards.length, onComplete])
  function reveal(index: number) {
    if (open.length === 2 || open.includes(index) || matched.includes(index)) return
    if (open.length === 1) setMoves(value => value + 1)
    setOpen(value => [...value, index])
  }
  return <Panel><Instruction>Encontre todos os pares. Memorize as figuras antes que as cartas virem novamente.</Instruction><Board $columns={4}>{cards.map((card, i) => { const visible = open.includes(i) || matched.includes(i); return <Tile key={i} $active={visible} onClick={() => reveal(i)} disabled={matched.includes(i)} aria-label={visible ? card : `Virar carta ${i + 1}`}>{visible ? card : '✦'}</Tile> })}</Board><Status>{matched.length / 2} de {pairCount} pares · {moves} tentativas</Status></Panel>
}

function Sequence({ level, onComplete }: { level: number; onComplete: () => void }) {
  const [sequence] = useState(() => Array.from({ length: 4 + Math.min(level, 3) }, () => Math.floor(Math.random() * 4)))
  const [playing, setPlaying] = useState(false)
  const [active, setActive] = useState<number | null>(null)
  const [position, setPosition] = useState(0)
  const [message, setMessage] = useState('Observe a sequência e repita sem olhar.')
  const [round, setRound] = useState(0)
  useEffect(() => {
    if (!playing) return
    const timers: number[] = []
    sequence.forEach((item, index) => {
      timers.push(window.setTimeout(() => setActive(item), 500 + index * 850))
      timers.push(window.setTimeout(() => setActive(null), 1000 + index * 850))
    })
    timers.push(window.setTimeout(() => { setPlaying(false); setMessage('Sua vez! Toque na mesma ordem.') }, 500 + sequence.length * 850))
    return () => timers.forEach(window.clearTimeout)
  }, [playing, sequence, round])
  function start() { setPosition(0); setMessage('Observe com atenção...'); setRound(value => value + 1); setPlaying(true) }
  function choose(index: number) {
    if (playing || round === 0) return
    if (sequence[position] !== index) { setPosition(0); setMessage('Não foi dessa vez. Veja a sequência novamente.'); setRound(0); return }
    if (position + 1 === sequence.length) { onComplete(); return }
    setPosition(value => value + 1)
  }
  return <Panel><Instruction>Memorize as luzes e repita a sequência. São {sequence.length} sinais.</Instruction><Board $columns={2}>{['🔴', '🟢', '🟡', '🔵'].map((symbol, i) => <Tile key={symbol} $active={active === i} disabled={playing || round === 0} onClick={() => choose(i)} aria-label={`Luz ${['vermelha', 'verde', 'amarela', 'azul'][i]}`}>{symbol}</Tile>)}</Board><Status role="status">{message}{round > 0 && !playing ? ` ${position}/${sequence.length}` : ''}</Status><Action onClick={start} disabled={playing}>Ver sequência {round ? 'novamente' : ''}</Action></Panel>
}

function neighbors(index: number): number[] {
  return [index % 3 > 0 ? index - 1 : -1, index % 3 < 2 ? index + 1 : -1, index >= 3 ? index - 3 : -1, index < 6 ? index + 3 : -1].filter(value => value >= 0)
}
function newPuzzle(level: number): number[] {
  let tiles = [1, 2, 3, 4, 5, 6, 7, 8, 0]
  let blank = 8
  let previous = -1
  for (let i = 0; i < 14 + level * 4; i++) {
    const options = neighbors(blank).filter(index => index !== previous)
    const next = options[Math.floor(Math.random() * options.length)]
    ;[tiles[blank], tiles[next]] = [tiles[next], tiles[blank]]
    previous = blank; blank = next
  }
  if (tiles.every((value, index) => value === (index + 1) % 9)) tiles = [1, 2, 3, 4, 5, 6, 7, 0, 8]
  return tiles
}
function Puzzle({ level, onComplete }: { level: number; onComplete: () => void }) {
  const [tiles, setTiles] = useState(() => newPuzzle(level))
  const [moves, setMoves] = useState(0)
  function move(index: number) {
    const blank = tiles.indexOf(0)
    if (!neighbors(blank).includes(index)) return
    const next = [...tiles]; [next[index], next[blank]] = [next[blank], next[index]]
    setTiles(next); setMoves(value => value + 1)
    if (next.every((value, i) => value === (i + 1) % 9)) onComplete()
  }
  return <Panel><Instruction>Organize os números de 1 a 8. Toque em uma peça ao lado do espaço vazio para movê-la.</Instruction><Board $columns={3}>{tiles.map((value, index) => <Tile key={index} onClick={() => move(index)} disabled={value === 0} aria-label={value ? `Mover peça ${value}` : 'Espaço vazio'}>{value || ''}</Tile>)}</Board><Status>{moves} movimentos</Status><Action onClick={() => { setTiles(newPuzzle(level)); setMoves(0) }}>Embaralhar novamente</Action></Panel>
}

function toggle(board: boolean[], index: number): boolean[] {
  const affected = [index, ...neighbors(index)]
  return board.map((value, i) => affected.includes(i) ? !value : value)
}
function newLights(level: number): boolean[] {
  let board = Array<boolean>(9).fill(false)
  const positions = shuffle(Array.from({ length: 9 }, (_, i) => i)).slice(0, 3 + Math.min(level, 4))
  positions.forEach(index => { board = toggle(board, index) })
  return board.some(Boolean) ? board : toggle(board, 4)
}
function Lights({ level, onComplete }: { level: number; onComplete: () => void }) {
  const [board, setBoard] = useState(() => newLights(level))
  const [moves, setMoves] = useState(0)
  function press(index: number) {
    const next = toggle(board, index)
    setBoard(next); setMoves(value => value + 1)
    if (!next.some(Boolean)) onComplete()
  }
  return <Panel><Instruction>Apague todas as luzes. Cada toque muda a luz escolhida e as vizinhas de cima, baixo e lados.</Instruction><Board $columns={3}>{board.map((lit, index) => <Tile key={index} $active={lit} onClick={() => press(index)} aria-label={`Luz ${index + 1}, ${lit ? 'acesa' : 'apagada'}`}>{lit ? '✦' : '·'}</Tile>)}</Board><Status>{moves} movimentos</Status><Action onClick={() => { setBoard(newLights(level)); setMoves(0) }}>Criar outro desafio</Action></Panel>
}

function Word({ level, onComplete }: { level: number; onComplete: () => void }) {
  const word = level ? 'PRESENTE' : 'ESTRELA'
  const [letters] = useState(() => shuffle([...word].map((letter, id) => ({ letter, id }))))
  const [chosen, setChosen] = useState<number[]>([])
  const [message, setMessage] = useState('')
  function add(id: number) {
    if (chosen.includes(id)) return
    const next = [...chosen, id]
    setChosen(next)
    if (next.length === word.length) {
      if (next.map(item => letters.find(letter => letter.id === item)?.letter).join('') === word) onComplete()
      else setMessage('Não é essa palavra. Desfaça ou tente novamente.')
    }
  }
  return <Panel><Instruction>Organize as letras para formar {level ? 'algo que se dá a alguém' : 'o enfeite que fica no topo da árvore'}.</Instruction><Status aria-live="polite">{chosen.map(id => letters.find(letter => letter.id === id)?.letter).join(' ') || 'Toque nas letras para começar'} {message}</Status><Board $columns={4}>{letters.map(({ letter, id }) => <Tile key={id} disabled={chosen.includes(id)} onClick={() => add(id)}>{letter}</Tile>)}</Board><Action onClick={() => { setChosen(value => value.slice(0, -1)); setMessage('') }}>Desfazer última letra</Action></Panel>
}

const mazeWalls = [1, 3, 6, 8, 11, 16, 18, 23]
function Maze({ level, onComplete }: { level: number; onComplete: () => void }) {
  const walls = level ? mazeWalls.map(index => Math.floor(index / 5) * 5 + 4 - index % 5) : mazeWalls
  const goal = level ? 20 : 24
  const [position, setPosition] = useState(level ? 4 : 0)
  function move(target: number) {
    const adjacent = Math.abs(Math.floor(position / 5) - Math.floor(target / 5)) + Math.abs(position % 5 - target % 5) === 1
    if (!adjacent || walls.includes(target)) return
    setPosition(target)
    if (target === goal) onComplete()
  }
  return <Panel><Instruction>Leve a estrela até o presente. Toque em uma casa vizinha para andar; os pinheiros bloqueiam o caminho.</Instruction><Board $columns={5}>{Array.from({ length: 25 }, (_, index) => <Tile key={index} $active={index === position} onClick={() => move(index)} aria-label={`Casa ${index + 1}${walls.includes(index) ? ', bloqueada' : ''}${index === position ? ', sua posição' : ''}${index === goal ? ', presente' : ''}`}>{index === position ? '⭐' : index === goal ? '🎁' : walls.includes(index) ? '🌲' : '·'}</Tile>)}</Board></Panel>
}

function Code({ onComplete }: { onComplete: () => void }) {
  const [secret] = useState(() => shuffle(['1', '2', '3', '4', '5', '6']).slice(0, 3))
  const [guess, setGuess] = useState<string[]>([])
  const [history, setHistory] = useState<string[]>([])
  function choose(digit: string) {
    if (guess.includes(digit)) return
    const next = [...guess, digit]
    if (next.length < 3) { setGuess(next); return }
    if (next.every((value, index) => value === secret[index])) { onComplete(); return }
    const correct = next.filter((value, index) => value === secret[index]).length
    const misplaced = next.filter((value, index) => secret.includes(value) && value !== secret[index]).length
    setHistory(value => [`${next.join('')} · ${correct} no lugar, ${misplaced} fora do lugar`, ...value].slice(0, 5)); setGuess([])
  }
  return <Panel><Instruction>Descubra a senha de três números diferentes. Após cada tentativa, veja quantos estão no lugar certo ou fora de posição.</Instruction><Status>Senha: {guess.join(' ') || '—'} {guess.length < 3 && ' · · ·'.slice(guess.length * 2)}</Status><Board $columns={3}>{['1', '2', '3', '4', '5', '6'].map(digit => <Tile key={digit} disabled={guess.includes(digit)} onClick={() => choose(digit)}>{digit}</Tile>)}</Board><Action onClick={() => setGuess([])}>Limpar tentativa</Action>{history.map((entry, index) => <Status key={index}>{entry}</Status>)}</Panel>
}

function Dots({ level, onComplete }: { level: number; onComplete: () => void }) {
  const total = level ? 16 : 12
  const [numbers] = useState(() => shuffle(Array.from({ length: total }, (_, index) => index + 1)))
  const [next, setNext] = useState(1)
  const [mistakes, setMistakes] = useState(0)
  function press(number: number) {
    if (number !== next) { setMistakes(value => value + 1); return }
    if (number === total) onComplete(); else setNext(value => value + 1)
  }
  return <Panel><Instruction>Encontre e toque nos números em ordem crescente, de 1 até {total}.</Instruction><Board $columns={4}>{numbers.map(number => <Tile key={number} disabled={number < next} $active={number < next} onClick={() => press(number)}>{number < next ? '✓' : number}</Tile>)}</Board><Status>Próximo: {next} · Erros: {mistakes}</Status></Panel>
}

function Sort({ level, onComplete }: { level: number; onComplete: () => void }) {
  const [items] = useState(() => shuffle([{ icon: '🎄', group: 0 }, { icon: '⭐', group: 0 }, { icon: '🔔', group: 0 }, { icon: '🎀', group: 0 }, { icon: '🍪', group: 1 }, { icon: '🍫', group: 1 }, { icon: '🍬', group: 1 }, { icon: '🍰', group: 1 }, ...(level ? [{ icon: '🧁', group: 1 }, { icon: '🧦', group: 0 }] : [])]))
  const [index, setIndex] = useState(0)
  const [message, setMessage] = useState('')
  function sort(group: number) {
    if (items[index].group !== group) { setMessage('Essa peça pertence à outra caixa.'); return }
    setMessage('Boa!')
    if (index + 1 === items.length) onComplete(); else setIndex(value => value + 1)
  }
  return <Panel><Instruction>Organize os itens nas caixas certas: enfeites de Natal ou doces.</Instruction><div style={{ textAlign: 'center', fontSize: 64 }} aria-label="Item atual">{items[index].icon}</div><Board $columns={2}><Action onClick={() => sort(0)}>🎄 Enfeites</Action><Action onClick={() => sort(1)}>🍬 Doces</Action></Board><Status>{index} de {items.length} separados. {message}</Status></Panel>
}

function Equation({ level, onComplete }: { level: number; onComplete: () => void }) {
  const questions = level ? [[9, 7], [8, 6], [7, 9], [6, 8]] : [[4, 7], [8, 5], [6, 9]]
  const [round, setRound] = useState(0)
  const [value, setValue] = useState('')
  const [message, setMessage] = useState('')
  function submit() {
    if (Number(value) === questions[round][0] + questions[round][1] && value !== '') {
      if (round + 1 === questions.length) { onComplete(); return }
      setRound(current => current + 1); setValue(''); setMessage('Acertou!')
    } else { setValue(''); setMessage('Tente novamente.') }
  }
  return <Panel><Instruction>Resolva {questions.length} contas para arrumar os presentes.</Instruction><HeadingText>{questions[round][0]} + {questions[round][1]} = {value || '?'}</HeadingText><Board $columns={3}>{['1','2','3','4','5','6','7','8','9','0','⌫','✓'].map(digit => <Tile key={digit} onClick={() => digit === '✓' ? submit() : digit === '⌫' ? setValue(v => v.slice(0, -1)) : setValue(v => (v + digit).slice(0, 2))} aria-label={digit === '✓' ? 'Conferir' : digit === '⌫' ? 'Apagar' : digit}>{digit}</Tile>)}</Board><Status>{round} de {questions.length} · {message}</Status></Panel>
}
const HeadingText = styled.div`text-align: center; font-size: 30px; color: ${({ theme }) => theme.colors.accent};`

function Catch({ level, onComplete }: { level: number; onComplete: () => void }) {
  const goal = level ? 10 : 8
  const [target, setTarget] = useState(() => Math.floor(Math.random() * 16))
  const [found, setFound] = useState(0)
  const [mistakes, setMistakes] = useState(0)
  function hit(index: number) {
    if (index !== target) { setMistakes(value => value + 1); return }
    if (found + 1 === goal) { onComplete(); return }
    setFound(value => value + 1)
    setTarget(current => { const next = Math.floor(Math.random() * 15); return next >= current ? next + 1 : next })
  }
  return <Panel><Instruction>Capture {goal} estrelas. A cada toque certo, ela muda de lugar!</Instruction><Board $columns={4}>{Array.from({ length: 16 }, (_, i) => <Tile key={i} $active={target === i} onClick={() => hit(i)} aria-label={target === i ? 'Capturar estrela' : 'Casa vazia'}>{target === i ? '⭐' : '·'}</Tile>)}</Board><Status>{found} de {goal} estrelas · {mistakes} erros</Status></Panel>
}

const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]
function winner(board: string[], mark: string) { return lines.some(line => line.every(index => board[index] === mark)) }
function TicTacToe({ onComplete }: { onComplete: () => void }) {
  const [board, setBoard] = useState<string[]>(Array(9).fill(''))
  const [message, setMessage] = useState('')
  function play(index: number) {
    if (board[index] || message) return
    const next = [...board]; next[index] = '⭐'
    if (winner(next, '⭐')) { setBoard(next); onComplete(); return }
    const empty = next.map((value, i) => value ? -1 : i).filter(i => i >= 0)
    if (!empty.length) { setBoard(next); setMessage('Empate! Tente novamente.'); return }
    const bot = empty.find(i => { const copy = [...next]; copy[i] = '🎄'; return winner(copy, '🎄') }) ?? empty.find(i => { const copy = [...next]; copy[i] = '⭐'; return winner(copy, '⭐') }) ?? empty[Math.floor(Math.random() * empty.length)]
    next[bot] = '🎄'; setBoard(next)
    if (winner(next, '🎄')) setMessage('A árvore venceu! Tente novamente.')
    else if (next.every(Boolean)) setMessage('Empate! Tente novamente.')
  }
  return <Panel><Instruction>Jogo da velha: forme uma linha de três estrelas antes da árvore.</Instruction><Board $columns={3}>{board.map((cell, i) => <Tile key={i} onClick={() => play(i)} disabled={!!cell || !!message} aria-label={`Casa ${i + 1}${cell ? `, ${cell}` : ', vazia'}`}>{cell || '·'}</Tile>)}</Board><Status>{message}</Status><Action onClick={() => { setBoard(Array(9).fill('')); setMessage('') }}>Reiniciar partida</Action></Panel>
}

export const gameNames = ['Pares de Natal', 'Luzes da memória', 'Presente embaralhado', 'Apague as luzes', 'Palavra secreta', 'Labirinto de Natal', 'Senha do presente', 'Estrelas numeradas', 'Organize os presentes', 'Contas de Natal', 'Capture as estrelas', 'Jogo da velha']

export default function MiniGame({ phase, onComplete }: { phase: number; onComplete: () => void }) {
  const complete = useRef(onComplete)
  complete.current = onComplete
  const [done] = useState(() => () => complete.current())
  const level = Math.floor(phase / 12)
  switch (phase % 12) {
    case 0: return <Memory level={level} onComplete={done} />
    case 1: return <Sequence level={level} onComplete={done} />
    case 2: return <Puzzle level={level} onComplete={done} />
    case 3: return <Lights level={level} onComplete={done} />
    case 4: return <Word level={level} onComplete={done} />
    case 5: return <Maze level={level} onComplete={done} />
    case 6: return <Code onComplete={done} />
    case 7: return <Dots level={level} onComplete={done} />
    case 8: return <Sort level={level} onComplete={done} />
    case 9: return <Equation level={level} onComplete={done} />
    case 10: return <Catch level={level} onComplete={done} />
    default: return <TicTacToe onComplete={done} />
  }
}
