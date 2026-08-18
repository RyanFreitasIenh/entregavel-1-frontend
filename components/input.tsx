import InputMask from "react-input-mask";

export default function Input(props: any) {
    return (
        <div>
            <label>
                <input
                    type="tel"
                    placeholder={props.placeholder}
                    style={{
                        width: props.width || "100%",
                        height: "40px",
                        borderRadius: "5px",
                        border: "1px solid #ccc",
                        padding: "0 10px",
                        fontSize: "16px"
                    }}
                />
            </label>
        </div>
    );
}