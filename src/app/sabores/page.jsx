import Image from "next/image";
import estilos from "./Sabores.module.css";
import Oreo from "../../../public/sabor-oreo.png";
import Pistache from "../../../public/sabor-pistache.png";
import Avela from "../../../public/sabor-cookies-avela.png";
import Kiwi from "../../../public/sorbet-kiwi.png";
import Morango from "../../../public/sorbet-morango.png";
import Siciliano from "../../../public/sorbet-limao.png";

export default function Sabores() {
  return (
    <main>
      <section className={estilos.banner_sabores}>
        <h1>NOSSOS SABORES</h1>
      </section>

      <section className={estilos.container_sabores}>
        <h2>SABORES DE SORVETE</h2>
        <div className={estilos.grid_card}>
          <div className={estilos.sabor_card}>
            <Image src={Oreo} alt="Sorvete de Oreo" />
            <h3>Sorvete de Oreo</h3>
            <p>Delicioso sorvete sabor Oreo. Uma explosão de sabor.</p>
          </div>
          <div className={estilos.sabor_card}>
            <Image src={Pistache} alt="Sorvete de Pistache" />
            <h3>Sorvete de Pistache</h3>
            <p>Cremoso sorvete sabor pistache com pedacinhos de semente.</p>
          </div>
          <div className={estilos.sabor_card}>
            <Image src={Avela} alt="Sorvete Cookies & Avelã" />
            <h3>Sorvete Cookies & Avelã</h3>
            <p>O nosso melhor sorvete. Você vai adorar o sabor.</p>
          </div>
          <div className={estilos.sabor_card}>
            <Image src={Kiwi} alt="Sorvete de Kiwi" />
            <h3>Sorvete de Kiwi</h3>
            <p>Delicioso e refrescante sorvete sabor kiwi. Rico em vitamina C.</p>
          </div>
          <div className={estilos.sabor_card}>
            <Image src={Morango} alt="Sorvete de Morango" />
            <h3>Sorvete de Morango</h3>
            <p>Sorvete de morango gourmet. Tradicional e saboroso.</p>
          </div>
          <div className={estilos.sabor_card}>
            <Image src={Siciliano} alt="Sorvete de Limão Siciliano" />
            <h3>Sorvete de Limão Siciliano</h3>
            <p>O incrível sorvete gourmet de limão siciliano vai te encantar.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
