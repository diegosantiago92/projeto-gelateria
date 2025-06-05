import Image from 'next/image';
import Logo from '../../../public/logo.png';
import estilos from './Rodape.module.css';

export default function Rodape(){
    return(
        <footer>
  <div className={estilos.container_rodape}>
    <div className={estilos.conteudo_rodape}>
      <Image src={Logo} alt="Logo da Gelateria" className={estilos.logo_rodape} />
      <div className={estilos.container_infos}>
        <div className={estilos.infos}>
          <h3>ENDEREÇO</h3>
          <p>Av. Bernardino de Campos, 98</p>
          <p>São Paulo, SP - 12345-678</p>
        </div>
        <div className={estilos.infos}>
          <h3>CONTATO</h3>
          <p>info@meusite.com</p>
          <p>Tel.: (11) 3456-7890</p>
        </div>
        <div className={estilos.infos}>
          <h3>HORÁRIOS</h3>
          <p>ABERTO TODOS OS DIAS</p>
          <p>10:00 – 22:00</p>
        </div>
      </div>
    </div>
  </div>
  <p className={estilos.creditos}>Gelateria. Orgulhosamente desenvolvido por "Diego Santiago".</p>
</footer>
    )
}