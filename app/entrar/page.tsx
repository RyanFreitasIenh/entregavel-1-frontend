import SignInForm from '@/components/signInForm';
import Link from 'next/link';

export default function Page() {
    return (
        <div style={{display: "flex", flexDirection: "column", gap: "60px", marginTop: "20px", padding: "20px"}}>
            <SignInForm />

            <Link href="/" style={{color: "white", margin: "0 auto"}}>VOLTAR</Link>
        </div>
    );
}