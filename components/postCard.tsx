export default function postCard() {
    return (
        <div style={{
            position: "relative",
            width: "750px",
            height: "500px",
            margin: "20px auto",
            background: "#fff",
            borderRadius: "12px",
            boxShadow: "0 2px 10px rgba(0, 0, 0, 0.1)",
            overflow: "hidden",
            fontFamily: "sans-serif",
        }}>
            <div style={{
                width: "100%",
                height: "40%",
                top: "0",
                left: "0",
                backgroundImage: "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVt1766JL1dZNf_RODL3nfDKX2cfp5sJ0XA1aSvgW7lw&s=1024')",
                backgroundSize: "cover",
                backgroundPosition: "center"
            }}></div>

            <div style={{
                width: "100px",
                height: "100px",
                borderRadius: "50%",
                backgroundImage: "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1CS2Ko-BZPEPEabq5l1pPYYRGBmA1iXK9_6cQzMhKELWM8l3Vc72m6n7153oNeleNKBF6SJn0dJv5i8raz4DQ38xW_qojWOAVb-J5wXQ&s=10')",
                backgroundSize: "cover",
                margin: "-50px auto 0",
            }}>
            </div>

            <div style={{
                display: "flex",
                flexDirection: "row",
                gap: "5px",
                color: "black",
                marginLeft: "30px",
                listStyleType: "none",
                }}>
                <li style={{ background: "lightgray", padding: "5px 10px", borderRadius: "15px" }}>Tag A</li>
                <li style={{ background: "lightgray", padding: "5px 10px", borderRadius: "15px" }}>Tag B</li>
                <li style={{ background: "lightgray", padding: "5px 10px", borderRadius: "15px" }}>Tag C</li>
            </div>

            <div style={{
                color: "black",
                marginTop: "40px",
                marginLeft: "38px"
            }}>
                <h2>17, ago, 2026</h2>
                <h1 style={{fontStyle: "italic", fontSize: "24px"}}>Charles do Bronx</h1>
                <h3>37-11</h3>
            </div>

            <div style={{
                display: "flex",
                flexDirection: "row",
                gap: "10px",
                listStyleType: "none",
            }}>
    
            <div style={{
                display: "flex",
                flexDirection: "row",
                gap: "200px",
                listStyleType: "none",
                marginLeft: "17%",
                marginTop: "40px",
                color: "black",
            }}>
                <li style={{
                    display: "flex",
                    flexDirection: "row",}}><img src="https://cdn.iconscout.com/icon/free/png-256/free-coracao-icon-svg-download-png-2202976.png?f=webp" alt="Image 1" style={{ width: "20px", height: "20px" }} />34</li>
                <li style={{
                    display: "flex",
                    flexDirection: "row",}}><img src="https://pixsector.com/cache/31d7efc8/av02e62f6a8621196a740.png" alt="Image 2" style={{ width: "20px", height: "20px" }} />67</li>
                <li style={{
                    display: "flex",
                    flexDirection: "row",}}><img src="https://cdn.iconscout.com/icon/free/png-256/free-comente-logo-icon-svg-download-png-2724645.png?f=webp&w=128" alt="Image 3" style={{ width: "20px", height: "20px" }} />00</li>
            </div>
            
            </div>
        </div>
    );
}