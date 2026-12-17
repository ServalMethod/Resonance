# Resonance

A frequency resonance generator for Windows 11. Layer Solfeggio tones, Schumann resonances, binaural beats, and custom frequencies into a warm, humming soundscape, add nature ambience, and watch a slow, glowing visualizer respond to the sound.

Built for calm, focus, and self-regulation, especially for people who find hums and tones soothing.

> **Please note:** Resonance is a sound and relaxation tool. It is not a medical device or a treatment. "Rife" frequencies are included as tones you can listen to, but there is no scientific evidence that they treat or cure disease.

---

## Features

- **Four tone libraries**
  - **Solfeggio:** 174, 285, 396, 417, 528, 639, 741, 852, and 963 Hz
  - **Schumann:** 7.83, 14.3, 20.8, 27.3, and 33.8 Hz, delivered as binaural beats on a 136.1 Hz carrier, plus a 7.83 Hz pulse option
  - **Binaural:** delta (2.5 Hz), theta (6 Hz), alpha (10 Hz), beta (18 Hz), and gamma (40 Hz)
  - **Rife:** 465, 727, 787, 880, 2127, and 2489 Hz
- **Exact control:** every setting has both a slider and a number box, so you can type any value, including decimals
- **Hum engine:** stack 1 to 8 harmonics to turn a thin tone into a rich hum, with a slow "breath" swell
- **Sweeps and glides:** move the pitch smoothly between two frequencies, or glide once to a target
- **Ambience:** Ocean, Rain, Water, Wind, Air, and Fire, each with its own switch and level
- **Sleep timer:** 10, 20, 30, or 60 minutes with a gentle fade-out of everything
- **System tray:** close the window and the sound keeps playing in the background
- **Windows 11 look:** Mica translucent background with frosted-glass panels
- **Visualizer:** slow, layered rose curves that react to the audio. It never flashes or strobes.

---

## Requirements

- Windows 11 (the app also runs on Windows 10, without the Mica effect)
- [Node.js](https://nodejs.org) 18 or newer
- Headphones, strongly recommended for binaural beats

---

## Getting started

Keep all project files in one folder:

```
resonance/
  index.html     the interface, audio engine, and visualizer
  main.js        window, Mica, and system tray
  preload.js     bridge between the window and the tray
  icon.png       app and tray icon
  package.json
  README.md
```

From that folder, in a terminal:

```
npm install
npm start
```

### Build an installer

```
npm run dist
```

This creates a Windows installer and a portable `.exe` in the `dist` folder.

---

## Using the app

### 1. Pick a tone
Choose a category tab (Solfeggio, Schumann, Binaural, or Rife), then click a preset chip. You can also set the carrier tone directly with the slider or by typing a frequency from 20 to 12,000 Hz.

### 2. Shape the sound

| Control | What it does | Range |
| --- | --- | --- |
| Carrier tone | The base pitch you hear | 20 to 12,000 Hz |
| Binaural beat | Difference between the left and right ear tones. Needs headphones. | 0 to 40 Hz |
| Isochronic pulse | Rhythmic pulsing of the volume. Works on speakers too. | 0 to 40 Hz |
| Warmth | Number of harmonics layered into the hum | 1 to 8 |
| Breath | Slow rise and fall of the volume | 0 to 1 |
| Soft noise | A bed of gentle brown noise | 0 to 1 |
| Volume | Master level (capped for safety) | 0 to 0.6 |
| Waveform | Sine is smoothest, triangle is brighter | sine, triangle |

You can combine a binaural beat and an isochronic pulse at the same time.

### 3. Sweep or glide
- **Sweep carrier:** tick the box, set the "From / to" frequencies and the full cycle time in seconds. The pitch glides up and down continuously. Untick to stop.
- **Glide to:** type a target frequency and a duration, then press **Go**. The pitch eases to the target and stays there.

While a sweep or glide is running, it controls the carrier, so the carrier slider will move on its own.

### 4. Add ambience
Switch on any of Ocean, Rain, Water, Wind, Air, or Fire and set each level with its slider. Ambience runs independently of the tones, so you can use it on its own.

### 5. Set a timer
Choose a sleep timer. It starts when sound begins and fades out the tones and ambience together at the end.

### Keyboard
- **Space:** play or stop the tones (when you aren't typing in a box)

### System tray
Closing the window hides Resonance to the tray instead of quitting, so sound keeps playing. Use the tray icon to reopen the window, play or stop, or quit. Choose **Quit** from the tray menu to exit completely.

---

## Safety and comfort

- Start with the volume low and raise it slowly.
- Binaural beats need stereo headphones. Without them you won't hear the effect.
- Very low volume is usually enough. If a tone feels irritating, stop and try a different frequency or fewer harmonics.
- The visualizer moves slowly and never flashes. Visual and audio pulsing are kept separate on purpose.
- If you have a medical condition, or experience discomfort, dizziness, or seizures, talk to a healthcare professional before using binaural or pulsing audio.

---

## How it works

Everything is generated live with the Web Audio API, so there are no audio files and nothing is downloaded.

- **Tones:** each ear gets its own oscillator stack. For a binaural beat, the right ear plays the carrier plus the beat frequency.
- **Pulse:** a low-frequency oscillator modulates the volume for the isochronic effect.
- **Ambience:** filtered noise shaped with slow modulation. Rain and Fire add random tiny pops for texture.
- **Safety:** all audio passes through a compressor, and the volume slider is capped.
- **Visualizer:** a canvas draws layered rose curves. Pitch sets the petal count and color, and the audio level drives the glow and motion.

---

## Troubleshooting

- **No sound:** press the play button once. Windows and Chromium require a click before audio can start. Also check your output device and the Resonance volume slider.
- **Binaural effect not noticeable:** make sure headphones are in the correct ears, and the beat control is above 0.
- **The window looks plain or opaque:** the Mica effect needs Windows 11.
- **Title bar buttons look odd:** the title bar uses a transparent overlay. This depends on your Windows and Electron version.
- **Can't find the app after closing it:** it's in the system tray, near the clock. Click the icon to reopen it.
- **Ocean or Fire sound has a faint repeat:** these loops are a few seconds long and may be slightly noticeable in quiet rooms.

---

## Customizing

- **Add or change presets:** edit the `P` object near the top of the script in `index.html`. Each preset is `[label, carrier Hz, binaural beat Hz, pulse Hz]`.
- **Add an ambience:** add an entry to the `AMB` object in `index.html`. It gets its own button and slider automatically.
- **Change the look:** colors are CSS variables at the top of the stylesheet in `index.html`.
- **Volume cap:** change the maximum of the Volume slider in the `SL` list.

---

## Tech

Electron 33, Web Audio API, and HTML canvas. No other runtime dependencies.
