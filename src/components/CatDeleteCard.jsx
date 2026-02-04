function CatDeleteCard({ selectCat, hdlDelete }) {
    return (
        <div style={{
            height: "220px",
            width: "300px",
            border: "1px solid blue",
            margin: "8px"
        }}>
            <div style={{ height: "150px", overflow: "hidden" }}>
                <img src={selectCat?.url}
                    style={{ objectFit: "cover", maxWidth: "300px" }} />
            </div>

            <div style={{
                display: "flex",
                justifyContent: "space-evenly",
                margin: "3px"
            }}>
                <p>catID: {selectCat?.id}</p>
                <button style={{ backgroundColor: "coral" }} onClick={() => { hdlDelete(selectCat?.id) }}> Delete </button>
            </div>

        </div>
    )
}
export default CatDeleteCard