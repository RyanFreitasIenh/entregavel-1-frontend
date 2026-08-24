import Input from "./input";
import Button from "./button";

export default function personalDataForm() {
    return (
        <form style={{width: "80%", margin: "0 auto", display: "flex", flexDirection: "column", gap: "20px", marginBottom: "40px"}}>
            <div style={{ display: "flex", flexDirection: "row"}}>
                <label style={{ marginRight: "10px", width: "40%" }}>
                    Nome:
                    <Input placeholder="Digite seu Nome" type="text"/>
                </label>
                <label style={{ width: "60%" }}>
                    Sobrenome:
                    <Input placeholder="Digite seu Sobrenome" type="text"/>
                </label>
            </div>
            <div style={{ display: "flex", flexDirection: "row"}}>
                <label style={{ marginRight: "10px", width: "60%" }}>
                    Email:
                    <Input placeholder="Digite seu Email" type="email"/>
                </label>
                <label style={{ width: "40%" }}>
                    Celular:
                    <Input placeholder="Digite seu Celular" type="tel"/>
                </label>
            </div>
                <Button type="submit" width="100%" color="gray">Enviar</Button>
        </form>
    );
}