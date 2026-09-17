/**
 * Generates a clean synthetic PCM WAV audio buffer for demonstration calls,
 * creating realistic acoustic speech cadence tones for Speaker A and Speaker B.
 */

export function generateSyntheticCallWav(durationSeconds: number, segments: { startSeconds: number; endSeconds: number; speaker: 'Speaker A' | 'Speaker B' }[]): string {
  const sampleRate = 22050;
  const numChannels = 1;
  const totalSamples = Math.floor(sampleRate * durationSeconds);
  const bytesPerSample = 2; // 16-bit PCM
  const blockAlign = numChannels * bytesPerSample;
  const byteRate = sampleRate * blockAlign;
  const dataSize = totalSamples * bytesPerSample;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);

  // RIFF chunk descriptor
  writeString(view, 0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeString(view, 8, 'WAVE');

  // fmt sub-chunk
  writeString(view, 12, 'fmt ');
  view.setUint32(16, 16, true); // SubChunk1Size (16 for PCM)
  view.setUint16(20, 1, true);  // AudioFormat (1 = PCM)
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, 16, true); // BitsPerSample

  // data sub-chunk
  writeString(view, 36, 'data');
  view.setUint32(40, dataSize, true);

  // Generate pleasant, organic speech-like conversational acoustic cadence
  // Speaker A has fundamental pitch ~180Hz with formants
  // Speaker B has fundamental pitch ~140Hz with formants
  let offset = 44;
  for (let i = 0; i < totalSamples; i++) {
    const t = i / sampleRate;

    // Determine which speaker is currently talking
    const activeSeg = segments.find(s => t >= s.startSeconds && t <= s.endSeconds);

    let sample = 0;
    if (activeSeg) {
      const isSpeakerA = activeSeg.speaker === 'Speaker A';
      const f0 = isSpeakerA ? 190 : 135;
      const cadenceMod = 0.5 + 0.5 * Math.sin(2 * Math.PI * 4.2 * t); // Speech syllabic rate (~4Hz)
      const pauseBreather = Math.sin(2 * Math.PI * 0.4 * t) > -0.85 ? 1 : 0.1;

      // Harmonic synthesis mimicking voice tract resonance
      const osc1 = Math.sin(2 * Math.PI * f0 * t);
      const osc2 = 0.5 * Math.sin(2 * Math.PI * (f0 * 2) * t);
      const osc3 = 0.25 * Math.sin(2 * Math.PI * (f0 * 3) * t);
      const formant = 0.15 * Math.sin(2 * Math.PI * (isSpeakerA ? 850 : 620) * t);

      sample = (osc1 + osc2 + osc3 + formant) * 0.22 * cadenceMod * pauseBreather;

      // Soft envelope at segment boundary to prevent clicks
      const distFromStart = t - activeSeg.startSeconds;
      const distFromEnd = activeSeg.endSeconds - t;
      const edge = Math.min(distFromStart, distFromEnd);
      if (edge < 0.1) {
        sample *= Math.max(0, edge / 0.1);
      }
    } else {
      // Room acoustic noise (subtle warmth)
      sample = (Math.random() * 2 - 1) * 0.003;
    }

    // Clamp and write 16-bit PCM
    const clamped = Math.max(-1, Math.min(1, sample));
    view.setInt16(offset, clamped < 0 ? clamped * 0x8000 : clamped * 0x7FFF, true);
    offset += 2;
  }

  const blob = new Blob([view], { type: 'audio/wav' });
  return URL.createObjectURL(blob);
}

function writeString(view: DataView, offset: number, string: string) {
  for (let i = 0; i < string.length; i++) {
    view.setUint8(offset + i, string.charCodeAt(i));
  }
}
