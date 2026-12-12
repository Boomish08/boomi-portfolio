
import React, { useState, useRef, useEffect } from "react";
import catImage from "../assets/images/orange-cat.png";
import sleepingCatImage from "../assets/images/sleeping-cat.png";
import "./OrangeCat.css";

export default function OrangeCat() {
  const catRef = useRef(null);

  const previousPosition = useRef({
    x: 20,
    y: window.innerHeight - 190,
  });

  const dragOffset = useRef({ x: 0, y: 0 });

  const [position, setPosition] = useState({
    x: 20,
    y: window.innerHeight - 190,
  });

  const [dragging, setDragging] = useState(false);
  const [sleeping, setSleeping] = useState(false);

  // Detect when the visitor reaches the top or bottom
  useEffect(() => {
    const checkScroll = () => {
      const atTop = window.scrollY <= 10;

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 10;

      // Cat goes home and sleeps at the bottom
      if (atBottom && !atTop && !sleeping && !dragging) {
        previousPosition.current = { ...position };

        setPosition({
          x: 20,
          y: window.innerHeight - 190,
        });

        setSleeping(true);
      }

      // Cat wakes up and returns to its previous position
      if (atTop && sleeping) {
        setSleeping(false);
        setPosition({ ...previousPosition.current });
      }
    };

    window.addEventListener("scroll", checkScroll);
    checkScroll();

    return () => {
      window.removeEventListener("scroll", checkScroll);
    };
  }, [position, sleeping, dragging]);

  // Start dragging
  const handlePointerDown = (event) => {
    if (sleeping) return;
    if (event.button !== undefined && event.button !== 0) return;

    const rect = catRef.current.getBoundingClientRect();

    dragOffset.current = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };

    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
  };

  // Move cat with the pointer
  const handlePointerMove = (event) => {
    if (!dragging || sleeping) return;

    const cat = catRef.current;
    if (!cat) return;

    const x = Math.max(
      0,
      Math.min(
        window.innerWidth - cat.offsetWidth,
        event.clientX - dragOffset.current.x
      )
    );

    const y = Math.max(
      0,
      Math.min(
        window.innerHeight - cat.offsetHeight,
        event.clientY - dragOffset.current.y
      )
    );

    setPosition({ x, y });
  };

  // Stop dragging
  const handlePointerUp = () => {
    setDragging(false);
  };

  return (
    <div
      ref={catRef}
      className={`orange-cat ${dragging ? "dragging" : ""} ${
        sleeping ? "sleeping" : ""
      }`}
      style={{
        position: "fixed",
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      role="group"
      aria-label="Draggable orange cat companion"
    >
      <img
        src={sleeping ? sleepingCatImage : catImage}
        alt={sleeping ? "Sleeping orange cat" : "Cute orange tabby cat"}
        className="orange-cat-image"
        draggable="false"
      />

      {!sleeping && (
        <span className="cat-hint">
          Pick me up! 🐾
        </span>
      )}
    </div>
  );
}
