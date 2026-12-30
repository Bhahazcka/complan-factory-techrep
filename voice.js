/* ==========================================================================
   MOTOR DE VOZ LATINA NEUTRAL - FÁBRICA DE PLANES DE COMPENSACIÓN
   By TechRep SRL (2027)
   ========================================================================== */

const VoiceAssistant = (() => {
  let isEnabled = true;
  let lastSpokenText = "";
  let selectedVoice = null;

  const preferredFemaleKeywords = [
    "sabina", "paulina", "dalia", "paloma", "monica", "mónica",
    "camila", "sofia", "sofía", "valeria", "lupe", "mia", "mía",
    "helena", "elena", "laura", "isabella", "google español", "natural"
  ];

  function loadBestLatinaVoice() {
    if (!("speechSynthesis" in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return;

    const spanishVoices = voices.filter(v =>
      v.lang.toLowerCase().includes("es-mx") ||
      v.lang.toLowerCase().includes("es-419") ||
      v.lang.toLowerCase().includes("es-us") ||
      v.lang.toLowerCase().includes("es-co") ||
      v.lang.toLowerCase().includes("es-ar") ||
      v.lang.toLowerCase().startsWith("es")
    );

    if (!spanishVoices.length) return;

    // Priorizar voz femenina latina neutral
    for (const kw of preferredFemaleKeywords) {
      const match = spanishVoices.find(v =>
        v.name.toLowerCase().includes(kw) &&
        !v.name.toLowerCase().includes("male") &&
        !v.name.toLowerCase().includes("jorge") &&
        !v.name.toLowerCase().includes("raul") &&
        !v.name.toLowerCase().includes("pablo")
      );
      if (match) {
        selectedVoice = match;
        return;
      }
    }

    // Fallback a primera voz en español latino
    const latinFallback = spanishVoices.find(v =>
      v.lang.toLowerCase().includes("mx") ||
      v.lang.toLowerCase().includes("419") ||
      v.lang.toLowerCase().includes("us")
    );
    selectedVoice = latinFallback || spanishVoices[0];
  }

  function updateTeleprompter(text) {
    const el = document.getElementById("teleprompterText");
    if (el && text) {
      el.textContent = text;
    }
  }

  function setSpeakingVisual(speaking) {
    const bar = document.getElementById("voiceControlBar");
    if (!bar) return;
    if (speaking) {
      bar.classList.add("speaking");
    } else {
      bar.classList.remove("speaking");
    }
  }

  function speak(text, forceSpeak = false) {
    if (!text) return;
    lastSpokenText = text;
    updateTeleprompter(text);

    if (!isEnabled && !forceSpeak) return;
    if (!("speechSynthesis" in window)) return;

    try {
      window.speechSynthesis.cancel();
      if (!selectedVoice) loadBestLatinaVoice();

      const cleanText = text
        .replace(/\/\/+/g, ". ")
        .replace(/\$us/g, "dólares")
        .replace(/\bBs\b/g, "bolivianos")
        .replace(/\bCV\b/g, "valor comisionable")
        .replace(/\bPV\b/g, "puntos de volumen")
        .replace(/\bWFDSA\b/g, "Federación Mundial de Asociaciones de Venta Directa")
        .replace(/\bFTC\b/g, "Comisión Federal de Comercio");

      const utterance = new SpeechSynthesisUtterance(cleanText);
      if (selectedVoice) {
        utterance.voice = selectedVoice;
        utterance.lang = selectedVoice.lang;
      } else {
        utterance.lang = "es-MX";
      }

      utterance.rate = 1.0;  // Velocidad normal
      utterance.pitch = 1.05; // Tono femenino claro y profesional
      utterance.volume = 1.0;

      utterance.onstart = () => setSpeakingVisual(true);
      utterance.onend = () => setSpeakingVisual(false);
      utterance.onerror = () => setSpeakingVisual(false);

      window.speechSynthesis.speak(utterance);
    } catch (err) {
      setSpeakingVisual(false);
    }
  }

  function stop() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingVisual(false);
  }

  function replay() {
    if (lastSpokenText) {
      speak(lastSpokenText, true);
    }
  }

  function toggle() {
    isEnabled = !isEnabled;
    const btn = document.getElementById("btnToggleVoice");
    const label = document.getElementById("voiceStatusLabel");

    if (isEnabled) {
      if (btn) btn.classList.add("active");
      if (label) label.textContent = "VOZ ACTIVA";
      speak("Asistente de voz activado.");
    } else {
      stop();
      if (btn) btn.classList.remove("active");
      if (label) label.textContent = "VOZ SILENCIADA";
    }
    return isEnabled;
  }

  function init() {
    if ("speechSynthesis" in window) {
      loadBestLatinaVoice();
      window.speechSynthesis.onvoiceschanged = loadBestLatinaVoice;
    }

    const btnToggle = document.getElementById("btnToggleVoice");
    const btnReplay = document.getElementById("btnReplayVoice");
    const btnStop = document.getElementById("btnStopVoice");

    if (btnToggle) btnToggle.addEventListener("click", toggle);
    if (btnReplay) btnReplay.addEventListener("click", replay);
    if (btnStop) btnStop.addEventListener("click", stop);

    lastSpokenText = document.getElementById("teleprompterText")?.textContent.trim() || "";
  }

  return { init, speak, stop, replay, toggle };
})();
