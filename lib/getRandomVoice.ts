export default function getRandomVoice(voices) {
  const randomIndex = Math.floor(Math.random() * voices.length);
  return voices[randomIndex];
}