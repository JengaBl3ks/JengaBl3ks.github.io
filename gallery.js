const sets = {
  alt: [
    ['rev-b.mp4','Motor test on the Rev B board · team demo'],
    ['hand.jpg','Prosthetic hand on the test bench'],
    ['sensors.jpg','Palm board and sensor wiring'],
    ['wiring.mp4','Motor assembly and wiring'],
    ['bank.jpg','Motor bank and controller boards'],
    ['closeup.mp4','Controller wiring up close'],
    ['assembly.jpg','Motor controller detail'],
    ['motors.jpg','Controllers and wiring harness'],
    ['header.jpg','Ribbon cable and board header'],
    ['control.jpg','Bench setup for the electronics']
  ],
  embedded: [
    ['stm.jpg','ECE 153B lab · powered STM32 board'],
    ['stm-lab.jpg','ECE 153B lab · header connections']
  ],
  digital: [
    ['fpga-demo.mp4','ECE 152A · FPGA logic driving external LEDs'],
    ['logic.jpg','FPGA and lit LED outputs'],
    ['board.jpg','FPGA jumper connections'],
    ['fpga.jpg','DigiLab board and breadboard'],
    ['breadboard.jpg','Digital logic lab wiring'],
    ['display.jpg','Seven-segment display circuit']
  ],
  circuits: [
    ['network.jpg','Resistor network'],
    ['cmos.jpg','CMOS circuit'],
    ['transistor.png','Transistor circuit under test'],
    ['mirror.jpg','Current mirror'],
    ['amp.jpg','Op-amp circuit'],
    ['filter.jpg','RC and op-amp wiring'],
    ['bench.jpg','Oscilloscope setup'],
    ['scope.png','RLC response traces']
  ],
  arduino: [
    ['rfid.jpg','RFID prototype with card and fobs'],
    ['rfid-lcd.jpg','Reader and LCD'],
    ['reader.jpg','RFID reader detail'],
    ['seven.mp4','Four-digit display lab'],
    ['lcd.mp4','LCD lab demonstration'],
    ['button.jpg','Pushbutton and LED lab'],
    ['digits.jpg','Display wiring']
  ]
};
const viewer = document.createElement('dialog');
viewer.setAttribute('aria-label','Project gallery');
viewer.innerHTML = '<div class="toolbar"><button aria-label="Previous">←</button><span></span><button aria-label="Next">→</button><button aria-label="Close">×</button></div><div class="stage"></div><p aria-live="polite"></p>';
document.body.append(viewer);
const stage = viewer.querySelector('.stage');
let items, current;
function show(i) {
  current = (i + items.length) % items.length;
  const [file, label] = items[current];
  const media = file.endsWith('.mp4') ? document.createElement('video') : new Image();
  if (media.tagName === 'VIDEO') {
    media.controls = media.playsInline = true;
    media.poster = file.replace('.mp4','.jpg');
    media.setAttribute('aria-label',label);
  } else media.alt = label;
  media.src = file;
  stage.replaceChildren(media);
  viewer.querySelector('span').textContent = (current+1)+' / '+items.length;
  viewer.querySelector('p').textContent = label;
}
const [prev,next,exit] = viewer.querySelectorAll('button');
prev.onclick = () => show(current-1);
next.onclick = () => show(current+1);
exit.onclick = () => viewer.close();
viewer.onclose = () => stage.replaceChildren();
viewer.onclick = e => { if (e.target === viewer) viewer.close(); };
viewer.onkeydown = e => {
  if (e.target.tagName === 'VIDEO') return;
  if (e.key === 'ArrowLeft') prev.click();
  if (e.key === 'ArrowRight') next.click();
};
for (const box of document.querySelectorAll('.album')) {
  const group = sets[box.dataset.set];
  const videos = group.filter(([f]) => f.endsWith('.mp4')).length;
  const count = document.createElement('small');
  count.textContent = (box.dataset.set === 'embedded' ? 'STM32 lab work · ' : '') +
    (group.length-videos)+' photos'+(videos ? ' · '+videos+' video'+(videos>1?'s':'') : '');
  box.append(count);
  group.forEach(([file,label],i) => {
    const button = document.createElement('button');
    const img = new Image();
    img.loading = 'lazy';
    img.alt = label;
    img.src = file.replace('.mp4','.jpg');
    button.append(img);
    button.title = label;
    if (file.endsWith('.mp4')) {
      button.className = 'clip';
      button.setAttribute('aria-label','Video · '+label);
    }
    button.onclick = () => { items = group; show(i); viewer.showModal(); exit.focus(); };
    box.append(button);
  });
}
