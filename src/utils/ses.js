// Süre bitince kısa bir "dıt dıt dıt" sesi çalar.
// Ses dosyası gerekmez: tarayıcının Web Audio özelliğiyle üretilir.
export function bitisSesiCal() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    const ctx = new AudioCtx()
    ;[0, 0.35, 0.7].forEach((gecikme) => {
      const osilator = ctx.createOscillator()
      const kazanc = ctx.createGain()
      osilator.type = 'sine'
      osilator.frequency.value = 880
      kazanc.gain.setValueAtTime(0.0001, ctx.currentTime + gecikme)
      kazanc.gain.exponentialRampToValueAtTime(0.3, ctx.currentTime + gecikme + 0.02)
      kazanc.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + gecikme + 0.25)
      osilator.connect(kazanc).connect(ctx.destination)
      osilator.start(ctx.currentTime + gecikme)
      osilator.stop(ctx.currentTime + gecikme + 0.3)
    })
  } catch {
    // Tarayıcı sesi desteklemiyorsa sessizce devam et
  }
}
