let audio: AudioContext | undefined
/** A short rattle of dice, made on the spot. */
export function rattle(): void {
	try {
		audio ??= new AudioContext()
		void audio.resume()
		for (let i = 0; i < 7; i++) {
			const at = audio.currentTime + i * 0.055 + Math.random() * 0.03, length = 0.035
			const noise = audio.createBuffer(1, Math.ceil(audio.sampleRate * length), audio.sampleRate), data = noise.getChannelData(0)
			for (let n = 0; n < data.length; n++) data[n] = (Math.random() * 2 - 1) * (1 - n / data.length) ** 3
			const source = audio.createBufferSource(), filter = audio.createBiquadFilter(), volume = audio.createGain()
			source.buffer = noise
			filter.type = 'bandpass'
			filter.frequency.value = 1500 + Math.random() * 1800
			volume.gain.value = 0.7 - i * 0.07
			source.connect(filter).connect(volume).connect(audio.destination)
			source.start(at)
		}
	} catch { /* no sound is not a reason to lose a roll */ }
}
