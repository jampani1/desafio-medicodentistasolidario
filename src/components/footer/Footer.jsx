import s from './footer.module.scss'
import Logo from '../../assets/logo.png'

const Footer = () => {
  return (
    <footer className={s.footer}>
      <div className={s.container}>
        <div className={s.coluna}>
          <div className={s.logoBox}>
            <img src={Logo} alt="Logo" />
            <span>Médicos & Dentistas</span>
          </div>
          <p>Saúde e cuidado sem barreiras para toda comunidade.</p>
        </div>

        <div className={s.coluna}>
          <h4>Contato</h4>
          <p>contato@medico-dentista.org</p>
          <p>(11) 3000-0000</p>
          <p>São Paulo, Brasil</p>
        </div>

        {/* Coluna 3: Redes Sociais */}
        <div className={s.coluna}>
          <h4>Redes Sociais</h4>
          <p>Facebook</p>
          <p>Instagram</p>
          <p>LinkedIn</p>
        </div>
      </div>

      <p className={s.copyright}>
        © 2025 Médicos e Dentistas pela Comunidade. Todos os direitos reservados.
      </p>
    </footer>
  )
}

export default Footer