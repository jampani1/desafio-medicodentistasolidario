import { useState } from 'react'
import s from './voluntario.module.scss'
import Enviado from '../../assets/enviado.png'

const Voluntario = () => {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [enviado, setEnviado] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log({ nome, email, telefone, mensagem })
    setEnviado(true)
  }

  return (
    <main className={s.main}>
      <section className={s.header}>
        <h1>Seja Voluntário</h1>
        <p>Junte-se a nós e faça a diferença na vida de pessoas que precisam</p>
      </section>

      <section className={s.beneficios}>
        <article>
          <h3>Impacto Direto</h3>
          <p>Sua dedicação salva vidas e transforma comunidades</p>
        </article>
        <article>
          <h3>Crescimento Pessoal</h3>
          <p>Desenvolva habilidades e cresça profissionalmente</p>
        </article>
        <article>
          <h3>Comunidade</h3>
          <p>Faça parte de uma rede de profissionais comprometidos</p>
        </article>
      </section>

      <section className={s.formulario}>
        {enviado ? (
          <div className={s.sucesso}>
            <img src={Enviado} alt="Enviado com sucesso" />
            <p>Cadastro realizado com sucesso. Entraremos em contato para mais informações.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <h2>Inscrição para Voluntários</h2>
            <div className={s.dadosPessoais}>
              <h4>Dados Pessoais</h4>
              <div className={s.inputGroup}>
                <input
                  type="text"
                  placeholder="Seu Nome *"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  required
                />
                <input
                  type="email"
                  placeholder="Seu Email *"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <input
                type="tel"
                placeholder="Seu Telefone *"
                value={telefone}
                onChange={(e) => setTelefone(e.target.value)}
                required
              />
            </div>

            <div className={s.mensagemBox}>
              <h4>Mensagem Adicional</h4>
              <textarea
                placeholder="Conte-nos porque você quer ser voluntário..."
                value={mensagem}
                onChange={(e) => setMensagem(e.target.value)}
                rows={5}
              />
            </div>

            <p className={s.aviso}>Entraremos em contato para mais informações</p>

            <button type="submit" className={s.btnEnviar}>
              Enviar Inscrição
            </button>
          </form>
        )}
      </section>
    </main>
  )
}

export default Voluntario