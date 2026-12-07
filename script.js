const wrapper = document.querySelector('.wrapper');
const video = document.querySelector('video');
const speed = document.querySelector('.speed');
const speedBar = document.querySelector('.speed-bar');

video.removeAttribute('controls');
video.src = 'https://www.w3schools.com/html/mov_bbb.mp4';

const controls = document.createElement('div');
controls.className = 'player__controls';

const progress = document.createElement('div');
progress.className = 'progress';

const progressFilled = document.createElement('div');
progressFilled.className = 'progress__filled';
progress.appendChild(progressFilled);

const toggle = document.createElement('button');
toggle.className = 'player__button toggle';
toggle.textContent = '►';

const volumeInput = document.createElement('input');
volumeInput.type = 'range';
volumeInput.name = 'volume';
volumeInput.className = 'player__slider';
volumeInput.min = '0';
volumeInput.max = '1';
volumeInput.step = '0.05';
volumeInput.value = '1';

const speedInput = document.createElement('input');
speedInput.type = 'range';
speedInput.name = 'playbackSpeed';
speedInput.className = 'player__slider';
speedInput.min = '0.5';
speedInput.max = '2';
speedInput.step = '0.1';
speedInput.value = '1';

const rewindBtn = document.createElement('button');
rewindBtn.className = 'player__button';
rewindBtn.dataset.skip = '-10';
rewindBtn.textContent = '« 10s';

const forwardBtn = document.createElement('button');
forwardBtn.className = 'player__button';
forwardBtn.dataset.skip = '25';
forwardBtn.textContent = '25s »';

controls.append(progress, toggle, volumeInput, speedInput, rewindBtn, forwardBtn);
wrapper.appendChild(controls);

function updateButton() {
  toggle.textContent = video.paused ? '►' : '❚ ❚';
}

function togglePlay() {
  if (video.paused) {
    toggle.textContent = '❚ ❚';
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {});
    }
  } else {
    video.pause();
    toggle.textContent = '►';
  }
}

function skip() {
  video.currentTime += parseFloat(this.dataset.skip);
}

function handleRangeUpdate() {
  if (this.name === 'playbackSpeed') {
    video.playbackRate = this.value;
    if (speedBar) {
      speedBar.textContent = `${Number(this.value).toFixed(1)}×`;
    }
  } else {
    video[this.name] = this.value;
  }
}

function handleProgress() {
  const percent = (video.currentTime / video.duration) * 100 || 0;
  progressFilled.style.flexBasis = `${percent}%`;
}

function scrub(e) {
  const scrubTime = (e.offsetX / progress.offsetWidth) * video.duration;
  video.currentTime = scrubTime;
}

function handleMove(e) {
  const y = e.pageY - this.offsetTop;
  const percent = y / this.offsetHeight;
  const min = 0.4;
  const max = 4;
  const height = Math.round(percent * 100) + '%';
  const playbackRate = percent * (max - min) + min;
  speedBar.style.height = height;
  speedBar.textContent = playbackRate.toFixed(2) + '×';
  video.playbackRate = playbackRate;
}

video.addEventListener('click', togglePlay);
video.addEventListener('play', updateButton);
video.addEventListener('pause', updateButton);
video.addEventListener('timeupdate', handleProgress);

toggle.addEventListener('click', togglePlay);
rewindBtn.addEventListener('click', skip);
forwardBtn.addEventListener('click', skip);

volumeInput.addEventListener('input', handleRangeUpdate);
volumeInput.addEventListener('change', handleRangeUpdate);
speedInput.addEventListener('input', handleRangeUpdate);
speedInput.addEventListener('change', handleRangeUpdate);

let mousedown = false;
progress.addEventListener('click', scrub);
progress.addEventListener('mousemove', (e) => mousedown && scrub(e));
progress.addEventListener('mousedown', () => (mousedown = true));
progress.addEventListener('mouseup', () => (mousedown = false));

if (speed) {
  speed.addEventListener('mousemove', handleMove);
}