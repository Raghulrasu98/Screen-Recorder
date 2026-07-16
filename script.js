let screenStream, micStream, combinedStream;
let recorder, chunks = [];
let timerInterval, seconds = 0;

const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resumeBtn = document.getElementById('resumeBtn');
const stopBtn = document.getElementById('stopBtn');
const preview = document.getElementById('preview');
const downloadLink = document.getElementById('downloadLink');
const statusEl = document.getElementById('status');
const timerEl = document.getElementById('timer');

startBtn.onclick = startFlow;
pauseBtn.onclick = () => {
  recorder.pause();
  setStatus('paused', 'Paused');
  clearInterval(timerInterval);
  pauseBtn.disabled = true;
  resumeBtn.disabled = false;
};
resumeBtn.onclick = () => {
  recorder.resume();
  setStatus('recording', 'Recording');
  startTimer();
  pauseBtn.disabled = false;
  resumeBtn.disabled = true;
};
stopBtn.onclick = stopEverything;

async function startFlow() {
  try {
    screenStream = await navigator.mediaDevices.getDisplayMedia({
      video: { frameRate: 30 },
      audio: true
    });

    micStream = await navigator.mediaDevices.getUserMedia({ audio: true });

    combinedStream = buildCombinedStream(screenStream, micStream);

    preview.srcObject = combinedStream;
    preview.muted = true;

    startRecording();

    // If the user clicks Chrome's own "Stop sharing" bar
    screenStream.getVideoTracks()[0].onended = stopEverything;

    startBtn.disabled = true;
    pauseBtn.disabled = false;
    stopBtn.disabled = false;

  } catch (err) {
    alert('Could not start recording: ' + err.message);
    console.error(err);
  }
}

function buildCombinedStream(screen, mic) {
  const audioCtx = new AudioContext();
  const dest = audioCtx.createMediaStreamDestination();

  if (screen.getAudioTracks().length > 0) {
    const screenSource = audioCtx.createMediaStreamSource(
      new MediaStream(screen.getAudioTracks())
    );
    screenSource.connect(dest);
  }

  const micSource = audioCtx.createMediaStreamSource(mic);
  micSource.connect(dest);

  const mixedAudioTrack = dest.stream.getAudioTracks()[0];

  return new MediaStream([
    screen.getVideoTracks()[0],
    mixedAudioTrack
  ]);
}

function startRecording() {
  chunks = [];

  let options = { mimeType: 'video/webm; codecs=vp9,opus' };
  if (!MediaRecorder.isTypeSupported(options.mimeType)) {
    options = { mimeType: 'video/webm' };
  }

  recorder = new MediaRecorder(combinedStream, options);

  recorder.ondataavailable = (e) => {
    if (e.data.size > 0) chunks.push(e.data);
  };

  recorder.onstop = () => {
    const blob = new Blob(chunks, { type: 'video/webm' });
    const url = URL.createObjectURL(blob);

    preview.srcObject = null;
    preview.src = url;
    preview.muted = false;

    downloadLink.href = url;
    downloadLink.download = `recording-${Date.now()}.webm`;
    downloadLink.style.display = 'inline-block';
  };

  recorder.start();
  setStatus('recording', 'Recording');
  seconds = 0;
  startTimer();
}

function stopEverything() {
  if (recorder && recorder.state !== 'inactive') {
    recorder.stop();
  }

  if (screenStream) screenStream.getTracks().forEach(t => t.stop());
  if (micStream) micStream.getTracks().forEach(t => t.stop());

  clearInterval(timerInterval);
  setStatus('idle', 'Idle');

  startBtn.disabled = false;
  pauseBtn.disabled = true;
  resumeBtn.disabled = true;
  stopBtn.disabled = true;
}

function setStatus(cssClass, label) {
  statusEl.className = 'status ' + cssClass;
  statusEl.textContent = label;
}

function startTimer() {
  timerInterval = setInterval(() => {
    seconds++;
    const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
    const secs = String(seconds % 60).padStart(2, '0');
    timerEl.textContent = `${mins}:${secs}`;
  }, 1000);
}