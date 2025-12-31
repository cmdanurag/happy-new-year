import { useRef, useState } from "react";
import { gsap } from "gsap";

import photo1 from "./assets/images/photo1.jpg";

const CORRECT_NAME = "bhondu"; // <-- CHANGE THIS


const wrongResponses = ["nope", "nah", "try again", "almost", "wrong person"];

function App() {
    const textRef = useRef(null);
    const inputRef = useRef(null);
    const containerRef= useRef(null);
    const imageRef=useRef(null);

    const [stage, setStage] = useState(0);
    // 0 = hey
    // 1 = who is this
    // 2 = success

    const [displayText, setDisplayText] = useState("hey");

    const handleTap = () => {
        if (stage !== 0) return;

        gsap.to(textRef.current, {
            opacity: 0,
            duration: 0.4,
            onComplete: () => {
                setDisplayText("wait… who is this?");
                setStage(1);

                gsap.fromTo(
                    textRef.current,
                    { opacity: 0 },
                    { opacity: 1, duration: 0.6 }
                );

                setTimeout(() => {
                    inputRef.current?.focus();
                }, 500);
            },
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const value = inputRef.current.value.trim().toLowerCase();

        if (!value) return;

        if (value === CORRECT_NAME.toLowerCase()) {
            // SUCCESS
            setStage(2);
            setDisplayText("ohhh....this is Bhonduuu!!");

            // gsap.to(inputRef.current, {
            //     opacity: 0,
            //     duration: 0.4,
            //}
            const tl=gsap.timeline();
            tl.to(inputRef.current,{ //Input exists
                opacity:0,
                y:10,
                duration:0.4,
                ease:"power2.out",
            });

            tl.from(textRef.current,{
                opacity:0,
                y:-10,
                duration:0.6,
                ease:"power2.out",

            })
            tl.to(containerRef.current,{
                backgroundColor:'#1a1a1a',
                duration:0.6,
                ease:"power2.out",

            },
                "-0.4"
            );
            tl.call(()=>{
                setStage(3);
                setDisplayText("year highlights");
            })
            tl.fromTo(
                imageRef.current,
                {
                    opacity:0,scale:0.95
                },{
                    opacity:1,
                    scale:1,
                    duration:1,
                    ease:"power2.out",
                }

            );
        } else {
            // WRONG ANSWER
            const reaction =
                wrongResponses[Math.floor(Math.random() * wrongResponses.length)];
            setDisplayText(reaction);

            gsap.fromTo(
                inputRef.current,
                { x: -8 },
                {
                    x: 8,
                    duration: 0.07,
                    repeat: 5,
                    yoyo: true,
                    clearProps: "x",
                }
            );

            inputRef.current.value = "";
            inputRef.current.blur();

            setTimeout(() => {
                setDisplayText("wait… who is this?");
                inputRef.current.focus();
            }, 600);
        }
    };

    return (
        <div ref={containerRef}
            onClick={handleTap}
            style={{
                height: "100vh",
                background: "#111",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                color: "#f5f5f5",
                fontSize: "24px",
                textAlign: "center",
                gap: "20px",
                cursor: stage === 0 ? "pointer" : "default",
            }}
        >
            <div ref={textRef}>{displayText}</div>
            {stage===3 &&(
                <img
                    ref={imageRef}
                    src={photo1}
                    alt=""
                    style={{
                        width:"220px",
                        borderRadius:"12px",
                        opacity:0,
                    }}
                    />
            )}

            {stage === 1 && (
                <form onSubmit={handleSubmit}>
                    <input
                        ref={inputRef}
                        type="text"
                        autoComplete="off"
                        placeholder="type here"
                        style={{
                            background: "transparent",
                            border: "none",
                            borderBottom: "2px solid #555",
                            outline: "none",
                            color: "#f5f5f5",
                            fontSize: "20px",
                            textAlign: "center",
                            padding: "6px 4px",
                            width: "180px",
                        }}
                    />
                </form>
            )}
        </div>
    );
}

export default App;
