import { useRef, useState } from 'react'
import escudo from './assets/escudo.webp'
import { camisas, clube, levar, turmas } from './clube'

const idades = Array.from(
  { length: turmas[turmas.length - 1].idadeMax - turmas[0].idadeMin + 1 },
  (_, i) => turmas[0].idadeMin + i,
)

function Camisa({ numero }: { numero: number }) {
  return (
    <svg viewBox="0 0 300 300" className="camisa" aria-hidden="true">
      <path className="camisa-base" d="M108 18 L40 46 L4 138 L56 158 L68 128 L68 296 L232 296 L232 128 L244 158 L296 138 L260 46 L192 18 Q150 44 108 18Z" />
      <path className="camisa-lado" d="M68 170 Q92 240 84 296 L68 296Z M232 170 Q208 240 216 296 L232 296Z" />
      <path className="camisa-friso" d="M108 18 Q150 44 192 18 M4 138 L56 158 M296 138 L244 158" />
      <text x="150" y="208" textAnchor="middle">{numero}</text>
    </svg>
  )
}

export default function App() {
  const formulario = useRef<HTMLFormElement>(null)
  const [idade, setIdade] = useState(9)
  const [responsavel, setResponsavel] = useState('')
  const [aluno, setAluno] = useState('')
  const turma = turmas.find((t) => idade >= t.idadeMin && idade <= t.idadeMax)!

  const texto = `Olá! Sou ${responsavel.trim()} e quero agendar uma visita para ${aluno.trim()}, ${idade} anos (${turma.nome}).`
  const linkVisita = `https://wa.me/${clube.whatsapp}?text=${encodeURIComponent(texto)}`

  return (
    <>
      <header className="topo">
        <a href="#inicio" className="marca">Três Irmãos</a>
        <nav aria-label="Principal">
          <a href="#treino">Treino</a>
          <a href="#turmas">Turmas</a>
          <a href="#visita">Visita</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-branco">
            <img src={escudo} width={1000} height={1177} alt="Escudo do Três Irmãos Futebol Clube: três jogadores abraçados, de costas, com as camisas 10, 11 e 9" />
            <div className="hero-texto">
              <h1>Aqui ninguém joga sozinho</h1>
              <p>Escolinha de futebol para crianças e adolescentes de {idades[0]} a {idades[idades.length - 1]} anos.</p>
              <a className="botao" href="#visita">Agendar uma visita</a>
            </div>
          </div>
        </section>

        <section className="treino" id="treino">
          <div className="miolo">
            <h2>Três camisas, um treino completo</h2>
            <p className="intro">Os números do nosso escudo resumem o que cada aluno pratica, seja qual for a posição.</p>
            <ul className="trio">
              {camisas.map((c) => (
                <li key={c.numero}>
                  <Camisa numero={c.numero} />
                  <h3>{c.verbo}</h3>
                  <p>{c.texto}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="turmas" id="turmas">
          <div className="miolo">
            <h2>Qual é a turma do seu filho ou da sua filha?</h2>
            <fieldset className="idades">
              <legend>Toque na idade</legend>
              {idades.map((i) => (
                <label key={i}>
                  <input type="radio" name="idade" value={i} checked={i === idade} onChange={() => setIdade(i)} />
                  <span>{i}</span>
                </label>
              ))}
            </fieldset>
            <div className="resultado" aria-live="polite">
              <p className="turma-nome">{turma.nome}</p>
              <div>
                <p className="turma-foco">{turma.foco}</p>
                <p>Horário: {turma.horario || 'a confirmar'}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="visita" id="visita">
          <div className="miolo visita-grade">
            <div>
              <h2>Venha conhecer o campo</h2>
              <p className="intro">Preencha os dados e a mensagem abre pronta no WhatsApp.</p>
              <h3>O que levar no primeiro treino</h3>
              <ul className="levar">
                {levar.map((l) => <li key={l}>{l}</li>)}
              </ul>
            </div>
            <form ref={formulario} onSubmit={(e) => e.preventDefault()}>
              <label>
                Seu nome
                <input required autoComplete="name" value={responsavel} onChange={(e) => setResponsavel(e.target.value)} />
              </label>
              <label>
                Primeiro nome do aluno
                <input required value={aluno} onChange={(e) => setAluno(e.target.value)} />
              </label>
              <label>
                Idade
                <select value={idade} onChange={(e) => setIdade(Number(e.target.value))}>
                  {idades.map((i) => <option key={i} value={i}>{i} anos</option>)}
                </select>
              </label>
              {clube.whatsapp ? (
                <a
                  className="botao"
                  href={linkVisita}
                  target="_blank"
                  rel="noopener"
                  onClick={(e) => { if (!formulario.current?.reportValidity()) e.preventDefault() }}
                >
                  Abrir no WhatsApp
                </a>
              ) : (
                <p>O número de WhatsApp do clube será divulgado em breve.</p>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="miolo">
          <p className="marca">Três Irmãos Futebol Clube</p>
          {clube.whatsapp && <a href={`https://wa.me/${clube.whatsapp}`}>WhatsApp {clube.telefone}</a>}
          <p>Endereço: {clube.endereco || 'a confirmar'}</p>
          {clube.instagram && <a href={`https://instagram.com/${clube.instagram}`}>Instagram @{clube.instagram}</a>}
          <p>Fundado em 2026</p>
        </div>
      </footer>
    </>
  )
}
