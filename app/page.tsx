import Button from '@/components/button';
import Link from 'next/link';
import Input from '@/components/input';
import PersonalDataForm from '@/components/personalDataForm';
import PostCard from '@/components/postCard';
import SignInForm from '@/components/signInForm';
import TitleDescriptionInfo from '@/components/titleDescriptionInfo';

export default function Home() {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "20px",
      padding: "20px",
      width: "200px",
    }}>
      <Link href="/entrar" style={{color: "white"}}>Entrar</Link>
      <Link href="/exemplos/basico" style={{color: "white"}}>Exemplo Basico</Link>
      <Link href="/exemplos/avancado" style={{color: "white"}}>Exemplo Avançado</Link>
    </div>
  );
}