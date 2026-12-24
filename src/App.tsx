import { useEffect, useRef, useState } from 'react'
import { Html5Qrcode } from 'html5-qrcode'
import { QRCodeSVG } from 'qrcode.react'
import styled, { keyframes } from 'styled-components'
import { phases, ticketValue } from './data'
import MiniGame, { gameNames } from './MiniGame'

const KEY = 'nosso-natal-progress-v1'
type Progress = { used: string[]; claimed: number[]; started: boolean; solved: boolean; skipsUsed: number }
const initial: Progress = { used: [], claimed: [], started: false, solved: false, skipsUsed: 0 }

function loadProgress(): Progress {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null')
    if (!saved || !Array.isArray(saved.used) || !Array.isArray(saved.claimed)) return initial
    const codes = phases.map(ticketValue)
    const used = [...new Set<string>((saved.used as unknown[]).filter((code): code is string => typeof code === 'string' && codes.includes(code)))]
    return { used, claimed: saved.claimed.filter((n: unknown): n is number => typeof n === 'number' && n >= 1 && n <= Math.floor(used.length / 5)), started: saved.started === true, solved: saved.solved === true && used.length < phases.length, skipsUsed: Number.isInteger(saved.skipsUsed) ? Math.max(0, Math.min(5, saved.skipsUsed)) : 0 }
  } catch { return initial }
}

const Page = styled.main`min-height: 100svh; padding: 24px 20px 48px; background: radial-gradient(ellipse at 50% 0%, #304437 0%, transparent 50%), ${({ theme }) => theme.colors.background};`
const Wrap = styled.div`width: min(100%, 520px); margin: 0 auto;`
const Header = styled.header`display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 36px;`
const Brand = styled.span`font: 22px ${({ theme }) => theme.fonts.display};`
const Badge = styled.span`border: 1px solid ${({ theme }) => theme.colors.border}; border-radius: 100px; padding: 8px 12px; color: ${({ theme }) => theme.colors.accent}; font-size: 12px; white-space: nowrap;`
const DebugButton = styled.button`border: 1px solid ${({ theme }) => theme.colors.border}; border-radius: 100px; padding: 8px 12px; background: transparent; color: ${({ theme }) => theme.colors.textMuted}; font-size: 12px; cursor: pointer;`
const Card = styled.section`background: ${({ theme }) => theme.colors.surface}; border: 1px solid ${({ theme }) => theme.colors.border}; border-radius: 24px; padding: clamp(24px, 7vw, 40px); box-shadow: 0 24px 80px #0003;`
const Eyebrow = styled.p`margin: 0 0 14px; color: ${({ theme }) => theme.colors.accent}; text-transform: uppercase; letter-spacing: .16em; font-size: 11px; font-weight: 700;`
const Title = styled.h1`font: 400 clamp(36px, 10vw, 54px)/1.05 ${({ theme }) => theme.fonts.display}; margin: 0 0 18px;`
const Heading = styled.h2`font: 400 30px/1.15 ${({ theme }) => theme.fonts.display}; margin: 0 0 14px;`
const Text = styled.p`color: ${({ theme }) => theme.colors.textMuted}; font-size: 15px; line-height: 1.7; margin: 0 0 22px;`
const Button = styled.button`width: 100%; min-height: 52px; border: 0; border-radius: 12px; background: ${({ theme }) => theme.colors.accent}; color: #172119; font-weight: 700; padding: 12px 16px; cursor: pointer; &:hover { filter: brightness(1.08); } &:disabled { opacity: .6; cursor: default; }`
const Secondary = styled(Button)`background: ${({ theme }) => theme.colors.surfaceRaised}; border: 1px solid ${({ theme }) => theme.colors.border}; color: ${({ theme }) => theme.colors.text};`
const Meter = styled.div`height: 5px; background: #ffffff18; border-radius: 5px; overflow: hidden; margin-bottom: 28px; span { display: block; height: 100%; background: ${({ theme }) => theme.colors.accent}; }`
const Notice = styled.p`color: ${({ theme }) => theme.colors.accent}; font-size: 14px; line-height: 1.5; margin: 16px 0 0;`
const ScannerBox = styled.div`overflow: hidden; border-radius: 12px; margin: 20px 0; video { width: 100% !important; }`
const Rewards = styled.section`margin-top: 28px; padding: 0 4px;`
const Reward = styled.div`display: flex; gap: 12px; align-items: center; justify-content: space-between; padding: 15px 0; border-top: 1px solid ${({ theme }) => theme.colors.border}; font-size: 14px; color: ${({ theme }) => theme.colors.textMuted}; button { width: auto; min-height: 38px; font-size: 12px; padding: 8px 12px; }`
const PhaseGrid = styled.div`display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; margin: 20px 0; button { min-height: 44px; padding: 8px; }`
const arrive = keyframes`from { opacity: 0; transform: translateY(18px) scale(.94); } to { opacity: 1; transform: translateY(0) scale(1); }`
const sparkle = keyframes`0%, 100% { transform: translateY(0) rotate(-8deg) scale(.9); opacity: .6; } 50% { transform: translateY(-8px) rotate(8deg) scale(1.1); opacity: 1; }`
const SuccessCard = styled(Card)`
  position: relative; overflow: hidden; text-align: center;
  background: radial-gradient(circle at 50% 24%, #405943, transparent 58%), ${({ theme }) => theme.colors.surface};
  animation: ${arrive} .5s ease-out both;
  @media (prefers-reduced-motion: reduce) { animation: none; }
`
const Garland = styled.div`color: ${({ theme }) => theme.colors.accent}; font-size: 20px; letter-spacing: .35em; margin-bottom: 28px;`
const Celebration = styled.div`
  font-size: 64px; line-height: 1; margin: 12px 0 28px;
  animation: ${sparkle} 1.8s ease-in-out infinite;
  @media (prefers-reduced-motion: reduce) { animation: none; }
`
const PrintPage = styled.main`color: #202020; background: white; padding: 24px; min-height: 100vh; font-family: sans-serif; h1 { margin-bottom: 8px; } p { line-height: 1.5; } button { padding: 12px 20px; cursor: pointer; } @media print { padding: 0; .no-print { display: none; } }`
const TicketGrid = styled.div`display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: 24px; @media (min-width: 650px) { grid-template-columns: repeat(4, 1fr); } @media print { grid-template-columns: repeat(4, 1fr); gap: 8px; }`
const Ticket = styled.div`border: 1px dashed #777; padding: 12px; text-align: center; break-inside: avoid; svg { width: 110px; height: 110px; max-width: 100%; } p { margin: 6px 0; font-size: 12px; }`

function Tickets() {
  return <PrintPage><div className="no-print"><h1>Tickets de Natal</h1><p>Imprima e coloque um ticket junto de cada bombom. Qualquer ticket funciona em qualquer fase, uma única vez.</p><button onClick={() => window.print()}>Imprimir tickets</button><p><a href={window.location.pathname}>Voltar ao jogo</a></p></div><TicketGrid>{phases.map((phase, index) => <Ticket key={phase.code}><p>✦ NOSSO NATAL ✦</p><QRCodeSVG value={ticketValue(phase)} size={110} /><p>Ticket {String(index + 1).padStart(2, '0')} · Vale 1 ponto</p></Ticket>)}</TicketGrid></PrintPage>
}

function Scanner({ onScan, onClose }: { onScan: (value: string) => void; onClose: () => void }) {
  const callback = useRef(onScan)
  callback.current = onScan
  const [error, setError] = useState('')
  useEffect(() => {
    const scanner = new Html5Qrcode('ticket-scanner')
    let disposed = false
    let started = false
    void scanner.start({ facingMode: 'environment' }, { fps: 10, qrbox: { width: 220, height: 220 } }, value => callback.current(value), () => {}).then(async () => {
      started = true
      if (disposed) await scanner.stop()
    }).catch(() => { if (!disposed) setError('Não foi possível abrir a câmera. Confira a permissão e use uma conexão HTTPS.') })
    return () => { disposed = true; if (started) void scanner.stop().catch(() => {}) }
  }, [])
  return <><ScannerBox id="ticket-scanner" />{error && <Notice role="alert">{error}</Notice>}<Secondary onClick={onClose}>Fechar câmera</Secondary></>
}

function Game() {
  const [progress, setProgress] = useState(loadProgress)
  const [feedback, setFeedback] = useState('')
  const [scanning, setScanning] = useState(false)
  const [debug, setDebug] = useState(false)
  const [testPhase, setTestPhase] = useState<number | null>(null)
  const [testComplete, setTestComplete] = useState(false)
  const [testRun, setTestRun] = useState(0)
  const [celebrating, setCelebrating] = useState(false)
  const count = progress.used.length
  const phase = phases[count]
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(progress)) }, [progress])
  function scan(value: string) {
    if (!phases.some(item => ticketValue(item) === value)) { setFeedback('Esse QR code não é um ticket do jogo.'); return }
    if (progress.used.includes(value)) { setFeedback('Este ticket já foi usado. Procure outro!'); return }
    setScanning(false); setFeedback('')
    setProgress(current => current.used.includes(value) ? current : ({ ...current, used: [...current.used, value], solved: false }))
  }
  const rewards = Math.floor(count / 5)
  return <Page><Wrap>
    <Header><Brand>✦ Nosso Natal</Brand><div><DebugButton onClick={() => { setDebug(value => !value); setScanning(false); setTestPhase(null); setTestComplete(false); setCelebrating(false) }}>{debug ? 'Fechar teste' : '🐞 Testar'}</DebugButton>{' '}<Badge>{count} / 20 pontos</Badge></div></Header>
    {celebrating ? <SuccessCard><Garland aria-hidden="true">✦ ❄ ✦ ❄ ✦</Garland><Celebration aria-hidden="true">🎄✨🎁</Celebration><Eyebrow>Uma pequena vitória</Eyebrow><Heading>Você conseguiu!</Heading><Text>{debug ? 'Desafio concluído no modo de teste.' : 'Muito bem! Sua próxima dica está esperando por você.'}</Text><Button autoFocus onClick={() => setCelebrating(false)}>{debug ? 'Continuar' : 'Ver minha dica ✦'}</Button></SuccessCard> : debug ? <Card><Eyebrow>Modo de teste</Eyebrow>{testPhase === null ? <><Heading>Escolha uma fase</Heading><Text>Teste qualquer minigame sem alterar pontos ou progresso.</Text><PhaseGrid>{phases.map((_, index) => <Secondary key={index} onClick={() => { setTestPhase(index); setTestComplete(false) }} aria-label={`Testar fase ${index + 1}`}>{index + 1}</Secondary>)}</PhaseGrid><Secondary onClick={() => setDebug(false)}>Voltar ao jogo</Secondary></> : <><Heading>Fase {testPhase + 1}: {gameNames[testPhase % gameNames.length]}</Heading>{testComplete ? <><Text>Desafio concluído! O progresso do jogo não foi alterado.</Text><Button onClick={() => { setTestComplete(false); setTestRun(value => value + 1) }}>Testar novamente</Button></> : <MiniGame key={`${testPhase}-${testRun}`} phase={testPhase} onComplete={() => { setTestComplete(true); setCelebrating(true) }} />}<div style={{ marginTop: 20 }}><Secondary onClick={() => { setTestPhase(null); setTestComplete(false) }}>Escolher outra fase</Secondary></div></>}</Card> : <>
    <Meter aria-label={`${count} de 20 pontos`}><span style={{ width: `${count * 5}%` }} /></Meter>
    {!progress.started ? <Card><Eyebrow>Uma surpresa para você</Eyebrow><Title>Um Natal cheio de carinho.</Title><Text>Resolva pequenos desafios, encontre os bombons e escaneie os tickets. Cada um vale um ponto; a cada cinco, um bilhete dourado espera por você.</Text><Button onClick={() => setProgress(current => ({ ...current, started: true }))}>Começar a aventura ✦</Button></Card>
      : !phase ? <Card><Eyebrow>Você conseguiu!</Eyebrow><Title>Que aventura linda.</Title><Text>Você encontrou todos os 20 tickets e conquistou quatro bilhetes dourados. Agora é hora de trocar por seus presentes!</Text></Card>
      : <Card><Eyebrow>Fase {count + 1} de 20</Eyebrow>{!progress.solved ? <><Heading>{gameNames[count % gameNames.length]}</Heading><MiniGame key={count} phase={count} onComplete={() => { setProgress(current => ({ ...current, solved: true })); setCelebrating(true) }} /><div style={{ marginTop: 20 }}><Secondary disabled={progress.skipsUsed >= 5} onClick={() => setProgress(current => current.solved || current.skipsUsed >= 5 ? current : { ...current, solved: true, skipsUsed: current.skipsUsed + 1 })}>Pular desafio · {5 - progress.skipsUsed} restantes</Secondary></div></> : <><Heading>Hora de procurar ✦</Heading><Text>Procure seu bombom aqui: <strong>{phase.place}</strong>. Encontre o ticket e escaneie o QR code para ganhar um ponto.</Text>{scanning ? <Scanner onScan={scan} onClose={() => { setScanning(false); setFeedback('') }} /> : <Button onClick={() => { setFeedback(''); setScanning(true) }}>Escanear ticket</Button>}{feedback && <Notice role="status">{feedback}</Notice>}</>}</Card>}
    <Rewards><Eyebrow>Seus bilhetes dourados</Eyebrow>{[1, 2, 3, 4].map(number => <Reward key={number}><span>✦ Bilhete {number} · {number * 5} pontos</span>{number <= rewards ? <Secondary disabled={progress.claimed.includes(number)} onClick={() => setProgress(current => ({ ...current, claimed: [...current.claimed, number] }))}>{progress.claimed.includes(number) ? 'Resgatado' : 'Resgatar'}</Secondary> : <span>Bloqueado</span>}</Reward>)}</Rewards></>}
  </Wrap></Page>
}

export default function App() {
  return new URLSearchParams(window.location.search).has('tickets') ? <Tickets /> : <Game />
}
