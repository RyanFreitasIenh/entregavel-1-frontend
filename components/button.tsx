export default function button(props: any) {
    return (
        <button 
            type={props.type || "button"}
            style={{ 
                backgroundColor: props.color,
                width: props.width,
                height: "50px",
                borderRadius: "5px",
                border: "none",
                color: "black",
                fontSize: "16px",
                cursor: "pointer"
            }}>
                {props.children}
        </button>
    );
}