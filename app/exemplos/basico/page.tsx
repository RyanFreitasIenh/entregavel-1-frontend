import Button from "@/components/button";
import Input from "@/components/input";
import TitleDescriptionInfo from "@/components/titleDescriptionInfo";
import Link from "next/link";

export default function Page() {
    return (
        <div style={{display: "flex", flexDirection: "column", gap: "60px", justifyContent: "center", alignItems: "center", marginTop: "40px"}}>
            <TitleDescriptionInfo title="Meu titulo" description="Essa é a descrição. huehuheuheuhe"/>

            <Button width="600px" color="whitesmoke">Um BOTÃO!!!</Button>

            <Input width="600px" placeholder="Digite seu Telefone" />

            <Link href="/" style={{color: "white"}}>VOLTAR</Link>
        </div>
    );
} 