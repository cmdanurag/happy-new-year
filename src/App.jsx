import {useEffect} from 'react';
import {gsap} from "gsap";
import {useRef, useState} from "react";



function App() {
    const textRef = useRef(null);
    const hasStarted = useRef(false);

    const handleTap = () => {
        if (hasStarted.current) return;
        hasStarted.current = true;

        gsap.fromTo(
            textRef.current,
            { opacity: 0, y: 20 },
            {
                opacity: 1,
                y: 0,
                duration: 1.2,
                ease: "power2.out",
            }
        );
    };

    return (
        <div
            onClick={handleTap}
            style={{
                height: "100vh",
                background: "#000",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontSize: "24px",
                cursor: "pointer",
            }}
        >
            <div ref={textRef} style={{ opacity: 0 }}>
                hey
            </div>
        </div>
    );
}

export default App;