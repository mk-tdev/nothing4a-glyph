const leds = Array.from(document.querySelectorAll('.glyph-led.white'));
const redLed = document.querySelector('.glyph-led.red');
const flash = document.querySelector('.flash');

let currentInterval = null;
let currentTimeout = null;
let recordingInterval = null;
let isRecording = false;

// Helper to set white LED states
function setLeds(stateArray) {
  leds.forEach((led, index) => {
    if (stateArray[index]) {
      led.classList.add('active');
    } else {
      led.classList.remove('active');
    }
  });
}

function clearEffects() {
  if (currentInterval) {
    clearInterval(currentInterval);
    currentInterval = null;
  }
  if (currentTimeout) {
    clearTimeout(currentTimeout);
    currentTimeout = null;
  }
  setLeds([false, false, false, false, false, false]);
  flash.classList.remove('active');
}

function stopAll() {
  clearEffects();
  if (recordingInterval) {
    clearInterval(recordingInterval);
    recordingInterval = null;
  }
  isRecording = false;
  redLed.classList.remove('active');
}

// 1. Notification Effect (Wings/Dolphin - Double Pulse)
function playNotification() {
  clearEffects();

  // Custom rapid pulsing pattern on the 4a vertical bar
  setLeds([true, true, true, true, true, true]);

  currentTimeout = setTimeout(() => {
    setLeds([false, false, false, false, false, false]);

    setTimeout(() => {
      setLeds([true, true, true, true, true, true]);

      setTimeout(() => {
        setLeds([false, false, false, false, false, false]);
      }, 150);
    }, 100);
  }, 150);
}

// 2. Sand Timer / Glyph Progress
function playSandTimer() {
  clearEffects();

  // Turn all on first
  setLeds([true, true, true, true, true, true]);

  let currentOffCount = 0;

  currentInterval = setInterval(() => {
    if (currentOffCount < leds.length) {
      leds[currentOffCount].classList.remove('active');
      currentOffCount++;
    } else {
      clearInterval(currentInterval);
      // Final blink to signify time is up
      setTimeout(() => {
        setLeds([true, true, true, true, true, true]);
        setTimeout(() => clearEffects(), 200);
      }, 400);
    }
  }, 1000); // turns off one LED per second
}

// 3. Camera Countdown Indicator
function playCamera() {
  clearEffects();

  // Starting state: Top 3 LEDs on to indicate 3 seconds
  setLeds([true, true, true, false, false, false]);

  currentTimeout = setTimeout(() => {
    setLeds([true, true, false, false, false, false]); // 2 seconds

    setTimeout(() => {
      setLeds([true, false, false, false, false, false]); // 1 second

      setTimeout(() => {
        setLeds([false, false, false, false, false, false]);
        // Photo snapped! Flash the physical camera flash and the whole bar
        flash.classList.add('active');
        setLeds([true, true, true, true, true, true]);

        setTimeout(() => {
          flash.classList.remove('active');
          setLeds([false, false, false, false, false, false]);
        }, 150);
      }, 1000);
    }, 1000);
  }, 1000);
}

// 4. Recording Indicator (Red LED)
function toggleRecording() {
  if (isRecording) {
    // Turn off
    isRecording = false;
    clearInterval(recordingInterval);
    recordingInterval = null;
    redLed.classList.remove('active');
  } else {
    // Turn on
    isRecording = true;

    // Slow blinking red LED, typical of recording
    let isOn = false;
    recordingInterval = setInterval(() => {
      isOn = !isOn;
      if (isOn) {
        redLed.classList.add('active');
      } else {
        redLed.classList.remove('active');
      }
    }, 800);
  }
}
