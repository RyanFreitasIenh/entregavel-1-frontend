export default function TitleDescriptionInfo(props: any) {
    return (
        <div style={{
            display: "flex",
            flexDirection: "column",
        }}>
            <h1 style={{
                fontSize: "30px"
            }}>{props.title}</h1>
            <p>{props.description}</p>
        </div>
    );
} 