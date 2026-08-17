export default function Input(props: any) {
    return (
        <input
            type="tel"
            placeholder={props.placeholder}
            value={props.value}
            style={{
                width: "100%",
                height: "50px",
                borderRadius: "5px",
                fontSize: "16px",
            }}
        />
    );
}