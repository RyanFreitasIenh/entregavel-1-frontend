export default function button(props: any) {
    return (
        <button style={{ 
            backgroundColor: props.color,
            width: "100%",
            height: "50px",
            borderRadius: "5px",
            border: "none",
            color: "blue",
            fontSize: "16px",
            cursor: "pointer"
        }}>
            {props.children}
        </button>
    );
}