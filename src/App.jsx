import {useEffect} from 'react';
import {gsap} from "gsap";


function App() {
    useEffect(() => {
        gsap.from("div",{opacity:0,duration:1});
    },[])
    return (
        <div
            style={{
                height: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '48px',
                background: '#000',
                color: "#fff"

            }}>
            hey
        </div>
    );
}
    export default App;