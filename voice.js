let voices = [];
let utterance;
let isSpeaking = false; 
let isPaused = false; 
function loadVoices() {
  voices = window.speechSynthesis.getVoices();
  const voiceSelect = document.getElementById("voiceSelect");
  voiceSelect.innerHTML = "";

  voices.forEach((voice, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = `${voice.name} (${voice.lang})`;
    voiceSelect.appendChild(option);
  });
}

window.speechSynthesis.onvoiceschanged = loadVoices;

function toggleSpeech() {
  const text = document.getElementById("text").value;
  const speakBtn = document.getElementById("speakBtn");

  if (!text.trim()) {
    alert("please write something !");
    return;
  }

  if (!isSpeaking) {
    const voiceSelect = document.getElementById("voiceSelect");
    const selectedVoice = voices[voiceSelect.value];

    utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = selectedVoice;
    utterance.rate = 1;
    utterance.pitch = 1;

    utterance.onend = () => {
      isSpeaking = false;
      isPaused = false;
      speakBtn.innerHTML = `<i class="fa-solid fa-play"></i> Start`;
    };

    window.speechSynthesis.speak(utterance);
    isSpeaking = true;
    speakBtn.innerHTML = `<i class="fa-solid fa-pause"></i> Pause`;
  }
  else if (!isPaused) {
    window.speechSynthesis.pause();
    isPaused = true;
    speakBtn.innerHTML = `<i class="fa-solid fa-play"></i> Resume`;
  }
  else {
    window.speechSynthesis.resume();
    isPaused = false;
    speakBtn.innerHTML = `<i class="fa-solid fa-pause"></i> Pause`;
  }
}
