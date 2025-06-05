import Image from 'next/image';
import Logo from '../../../public/logo.png';
import Link from 'next/link';
import estilos from './Topo.module.css';

export default function Topo(){
    return(
        <div className={estilos.container_topo}>
            <Image src={Logo} alt="Logo da Gelateria" />
            <nav className={estilos.links}>
                <Link href="/">Home</Link>
                <Link href="/sabores">Sabores</Link>
                <Link href="/sobre">Sobre</Link>
            </nav>
        </div>
    )
}