import React, { useEffect, useState, useRef } from "react";
import "./ScrollButtons.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUp, faArrowDown } from "@fortawesome/free-solid-svg-icons";

const ScrollButtons = () => {
  const [scrollPercent, setScrollPercent] = useState(0);
  const [show, setShow] = useState(false);
  const [holding, setHolding] = useState(null);
  const timerRef = useRef(null);

  // 🔊 صوت
  // const clickSound = new Audio("/click.mp3");

  // 📊 حساب السكرول + إظهار الزرار
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const height =
        document.documentElement.scrollHeight - window.innerHeight;

      setScrollPercent((scrollTop / height) * 100);
      setShow(scrollTop > 200);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 🔁 التنقل بين السكاشن
  const scrollStep = (direction) => {
    const sections = document.querySelectorAll("section");
    let currentIndex = 0;

    sections.forEach((sec, i) => {
      if (sec.getBoundingClientRect().top <= 100) currentIndex = i;
    });

    if (direction === "down" && currentIndex < sections.length - 1) {
      sections[currentIndex + 1].scrollIntoView({ behavior: "smooth" });
    }

    if (direction === "up" && currentIndex > 0) {
      sections[currentIndex - 1].scrollIntoView({ behavior: "smooth" });
    }
  };

  // 📳 اهتزاز
  const vibrate = () => {
    if (navigator.vibrate) navigator.vibrate(30);
  };

  // ⏱️ بداية الضغط
  const handlePressStart = (direction) => {
    setHolding(direction);
    vibrate();

    timerRef.current = setTimeout(() => {
      // long press: scroll للأخير أو للأول
      if (direction === "down") {
        window.scrollTo({
          top: document.body.scrollHeight,
          behavior: "smooth",
        });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }

      // clickSound.play(); // لو حابب تشغله
      setHolding(null);
      timerRef.current = null;
    }, 200);
  };

  // ✋ نهاية الضغط
  const handlePressEnd = (direction) => {
    if (timerRef.current) {
      clearTimeout(timerRef.current); // لو الضغط قصير
      scrollStep(direction); // scroll للسكشن التالي/السابق
      // clickSound.play();
    }
    timerRef.current = null; // مهم جدًا: يمنع أي حركة بعد رفع الزرار
    setHolding(null);
  };

  // 🌊 Ripple
  const createRipple = (e) => {
    const button = e.currentTarget;
    const circle = document.createElement("span");
    const size = Math.max(button.clientWidth, button.clientHeight);
    circle.style.width = circle.style.height = `${size}px`;
    circle.style.left = `${e.clientX - button.offsetLeft - size / 2}px`;
    circle.style.top = `${e.clientY - button.offsetTop - size / 2}px`;
    circle.classList.add("ripple");

    const old = button.querySelector(".ripple");
    if (old) old.remove();

    button.appendChild(circle);
  };

  return (
    <div className={`scroll-buttons ${show ? "show" : ""}`}>
      {/* 🔼 UP */}
      <div
        className={`btn-wrapper ${holding === "up" ? "holding" : ""}`}
        style={{ "--progress": scrollPercent + "%" }}
        onMouseDown={(e) => { createRipple(e); handlePressStart("up"); }}
        onMouseUp={() => handlePressEnd("up")}
        onMouseLeave={() => handlePressEnd("up")}
        onTouchStart={(e) => { createRipple(e); handlePressStart("up"); }}
        onTouchEnd={() => handlePressEnd("up")}
      >
        <FontAwesomeIcon icon={faArrowUp} />
        <span className="circle-progress"></span>
      </div>

      {/* 🔽 DOWN */}
      <div
        className={`btn-wrapper ${holding === "down" ? "holding" : ""}`}
        style={{ "--progress": scrollPercent + "%" }}
        onMouseDown={(e) => { createRipple(e); handlePressStart("down"); }}
        onMouseUp={() => handlePressEnd("down")}
        onMouseLeave={() => handlePressEnd("down")}
        onTouchStart={(e) => { createRipple(e); handlePressStart("down"); }}
        onTouchEnd={() => handlePressEnd("down")}
      >
        <FontAwesomeIcon icon={faArrowDown} />
        <span className="circle-progress"></span>
      </div>
    </div>
  );
};

export default ScrollButtons;