import { useEffect, useState } from "react"
import CatAddCard from "../components/CatAddCard"
import CatDeleteCard from "../components/CatDeleteCard"

function Home() {
    const [cats, setCats] = useState([])
    const [isLoading, setIsloading] = useState(true)
    const [selected, setSelected] = useState([])
    useEffect(() => {
        hdlFetch()
    }, [])

    const hdlFetch = () => {
        setIsloading(true)
        fetch('https://api.thecatapi.com/v1/images/search?limit=10')
            .then((res) => res.json())
            .then((data) => {
                setCats(data)
                setIsloading(false)
            })
    }

    const hdlAdd = (id) => {
        const index = cats.findIndex((item) => { return item.id === id })
        setSelected(prv => [...prv, cats[index]])

    }
    const hdlDelete = (id) => {
        const index = selected.findIndex((item) => { return item.id === id })
        const clone = [...selected]
        console.log("clone", clone)
        clone.splice(index, 1)
        setSelected(clone)
    }
    // console.log(selected)
    // console.log("selected", selected)

    return (
        <div>
            <div style={{
                height: "50px",
                backgroundColor: "cornsilk",
                textAlign: "center",
                color: "black",
                fontSize: "30px"
            }}>
                My Cat
            </div>

            <div style={{
                display: "flex",
                justifyContent: "center",
                margin: "18px"
            }}>
                <button style={{ backgroundColor: "chocolate" }}
                    onClick={hdlFetch}>
                    Random Cat</button>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap" }}>
                {isLoading ?
                    (<p>Loading</p>) :
                    (cats.map((e) => <CatAddCard cats={e} hdlAdd={hdlAdd} />))
                }
            </div>

            <hr />

            <div style={{ display: "flex", flexWrap: "wrap" }}>
                {selected.length == 0
                    ? (<p>No cat Selected</p>)
                    : (selected.map((e) => <CatDeleteCard selectCat={e} hdlDelete={hdlDelete} />))
                }
            </div>


        </div>
    )
}
export default Home