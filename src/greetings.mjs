export function buildGreetings(name, isNaughty = false) {
  const n = name || 'Friend';

  const nice = [
    { text: `Ho Ho Ho, ${n}! 🎁`, style: 'candy' },
    { text: `Merry Christmas, ${n}! ✨`, style: 'gold' },
    { text: `Warm cocoa wishes to you, ${n}! ☕️`, style: 'evergreen' },
    { text: `May your season sparkle, ${n}! ❄️`, style: 'frost' },
    { text: `Joy, peace, and presents for ${n}! 🎄`, style: 'evergreen' },
    { text: `From the North Pole with love, ${n}! 🧭`, style: 'candy' },
  ];

  const naughty = [
    { text: `Well now, ${n}… a tiny bit naughty, eh? 😉`, style: 'coal' },
    { text: `Consider this a friendly nudge, ${n}. You’ve got this! 🎯`, style: 'ginger' },
    { text: `A little mischief never hurt, ${n} — but maybe not too much. 😇`, style: 'mistle' },
    { text: `We’ll keep this between us, ${n}. Santa believes in comebacks. 🔔`, style: 'frost' },
    { text: `No coal today, ${n} — just encouragement. Onward! ✊`, style: 'coal' },
    { text: `Fresh start starts now, ${n}. Cheers to kind choices! 🌟`, style: 'gold' },
  ];

  const pool = isNaughty ? naughty : nice;

  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  return pool.slice(0, 5);
}
