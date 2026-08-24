import Button from '@/components/button';
import Input from '@/components/input';
import Link from 'next/link';  

export default function SignInForm() {
    return (
        <form>
            <div style={{ display: "flex", flexDirection: "row", justifyContent: "center" }}>
                <label style={{width: "50%" }}>
                    Celular:
                    <Input placeholder="Celular" type="tel"/>
                </label>
            </div>
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", marginTop: "20px", gap: "10px" }}>
                <Button type="button" width="50%" color="gray">Entrar</Button>
                <Button type="button" width="50%" color="#3f51b5" >Criar Conta</Button>
                <h2>Esqueceu sua senha? <Link href="/forgot-password" style={{color: "#3f51b5"}}>Recuperar Agora</Link></h2>
            </div>

        </form>
    );
}