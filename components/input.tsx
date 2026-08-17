export default function Input(props: any) {
    return (
        <input
            type="tel"
            label={props.label}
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