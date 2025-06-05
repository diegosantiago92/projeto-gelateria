import estilos from "./Sobre.module.css";
import Image from "next/image";
import SobreNos from "../../../public/sobre-image.jpg";
import Sorveteria from "../../../public/sorveteria.jpg";

export default function Sobre() {
  return (
    <main>
      <section className={estilos.banner_sobre}>
        <h1>A GELATERIA</h1>
      </section>

      <section className={estilos.container_sobre}>
        <div className={estilos.texto_sobre}>
          <h2>SOBRE NÓS</h2>
          <span>Nós simplesmente amamos sorvete!</span>
          <p>
            Somos uma empresa apaixonada pelo que faz. Colocamos amor em cada sorvete produzido. Fazemos o melhor sorvete para os nossos clientes e
            gostamos de receber elogios. Estamos operando desde 2009 com as melhores matérias-primas para a produção final do sorvete. Vendemos tanto
            para varejo como para atacado. Nossos clientes podem comprar os nossos sorvetes e degustar na nossa loja ou levar para sua residência e
            aproveitar junto com a família. Também vendemos para estabelecimentos e criamos eventos como festa de aniversário, formaturas e eventos
            empresariais. Para contratar os nossos serviços, basta entrar em contato conosco. Iremos proporcionar o melhor atendimento e os melhores
            produtos para você fazer a sua festa mais saborosa, com o melhor sorvete da cidade.
          </p>
        </div>
        <div className={estilos.container_imagens}>
          <div className={estilos.box_imagem}>
            <Image src={SobreNos} className={estilos.imagem} alt="Imagem Sobre Nós" />
          </div>
          <div className={estilos.box_imagem}>
            <Image src={Sorveteria} className={estilos.imagem} alt="Imagem da Sorveteria" />
          </div>
        </div>
      </section>
    </main>
  );
}
