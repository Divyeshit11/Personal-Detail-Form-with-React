import { useState,useEffect } from "react";

export default function TimeNow() {
    const [now, setNow] = useState(new Date())

    useEffect(() =>{
        const id = setInterval(() => setNow(new Date()), 1000)
        return () => clearInterval(id)
    }, [])


function fmt(n) {return String(n).padStart(2, '0')}
const s = `${now.getFullYear()}-${fmt(now.getMonth() + 1)}-${fmt(now.getDate())} ${fmt(now.getHours())}:${fmt(now.getSeconds())}`

return <div className="time-now">{s}</div>
}