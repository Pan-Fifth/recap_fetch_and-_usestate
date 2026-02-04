function CatAddCard({ cats, hdlAdd }) {
    // console.log(cats)

    return (
        <div style={{
            height: "220px",
            width: "300px",
            border: "1px solid red",
            margin: "8px"
        }}>
            <div style={{ height: "150px", overflow: "hidden" }}>
                <img src={cats?.url}
                    style={{ objectFit: "cover", maxWidth: "300px" }} />
            </div>

            <div style={{
                display: "flex",
                justifyContent: "space-evenly",
                margin: "3px"
            }}>
                <p>catID: {cats.id}</p>
                <button style={{ backgroundColor: "coral" }} onClick={() => { hdlAdd(cats.id) }}> ADD </button>
            </div>

        </div>
    )
}
export default CatAddCard