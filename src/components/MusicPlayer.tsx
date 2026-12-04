import React, { useEffect, useRef } from 'react';
import { Volume2, VolumeX, Disc3 } from 'lucide-react';

interface MusicPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ isPlaying, onToggle }) => {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const isLoopingRef = useRef(false);

  // Synthesize traditional Shehnai & Sitar melody using Web Audio API
  // Raag Bhupali / Kalyan Auspicious Wedding Notes: Sa, Re, Ga, Pa, Dha, Sa'
  const notes = [
    { freq: 261.63, dur: 1.2 }, // Sa
    { freq: 293.66, dur: 1.0 }, // Re
    { freq: 329.63, dur: 1.5 }, // Ga
    { freq: 392.00, dur: 1.2 }, // Pa
    { freq: 440.00, dur: 1.8 }, // Dha
    { freq: 523.25, dur: 2.2 }, // Sa'
    { freq: 440.00, dur: 1.2 }, // Dha
    { freq: 392.00, dur: 1.0 }, // Pa
    { freq: 329.63, dur: 1.4 }, // Ga
    { freq: 293.66, dur: 1.2 }, // Re
    { freq: 261.63, dur: 2.5 }, // Sa
  ];

  const playNote = (ctx: AudioContext, freq: number, duration: number, startTime: number) => {
    // Shehnai Lead Oscillator
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    // Shehnai reedy timbre: sawtooth with warm lowpass resonant filter
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, startTime);
    // Subtle Shehnai vibrato (ornamentation / Meend)
    osc.frequency.linearRampToValueAtTime(freq * 1.008, startTime + duration * 0.4);
    osc.frequency.linearRampToValueAtTime(freq, startTime + duration * 0.8);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, startTime);
    filter.Q.setValueAtTime(3.5, startTime);

    // Envelope
    gainNode.gain.setValueAtTime(0.0001, startTime);
    gainNode.gain.linearRampToValueAtTime(0.09, startTime + 0.15); // soft attack
    gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration); // smooth release

    osc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration);

    // Subtle Sitar Sub-harmonic
    const sitarOsc = ctx.createOscillator();
    const sitarGain = ctx.createGain();
    sitarOsc.type = 'triangle';
    sitarOsc.frequency.setValueAtTime(freq / 2, startTime);
    sitarGain.gain.setValueAtTime(0.001, startTime);
    sitarGain.gain.linearRampToValueAtTime(0.04, startTime + 0.05);
    sitarGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.9);

    sitarOsc.connect(sitarGain);
    sitarGain.connect(ctx.destination);
    sitarOsc.start(startTime);
    sitarOsc.stop(startTime + duration * 0.9);
  };

  // Tanpura Drone in background
  const startDrone = (ctx: AudioContext) => {
    const droneSa = ctx.createOscillator();
    const dronePa = ctx.createOscillator();
    const droneGain = ctx.createGain();

    droneSa.type = 'sine';
    droneSa.frequency.setValueAtTime(130.81, ctx.currentTime); // Low Sa
    dronePa.type = 'sine';
    dronePa.frequency.setValueAtTime(196.00, ctx.currentTime); // Low Pa

    droneGain.gain.setValueAtTime(0.02, ctx.currentTime);

    droneSa.connect(droneGain);
    dronePa.connect(droneGain);
    droneGain.connect(ctx.destination);

    droneSa.start();
    dronePa.start();

    return () => {
      try {
        droneSa.stop();
        dronePa.stop();
      } catch {
        // ignore
      }
    };
  };

  useEffect(() => {
    let timerId: ReturnType<typeof setTimeout>;

    if (isPlaying) {
      if (!audioCtxRef.current) {
        const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtxRef.current = new AudioContextClass();
      }

      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      isLoopingRef.current = true;
      const stopDrone = startDrone(ctx);

      const loopMelody = () => {
        if (!isLoopingRef.current) return;
        let currentTime = ctx.currentTime + 0.1;

        notes.forEach((note) => {
          playNote(ctx, note.freq, note.dur, currentTime);
          currentTime += note.dur * 0.92;
        });

        const totalCycle = (currentTime - ctx.currentTime) * 1000;
        timerId = setTimeout(loopMelody, totalCycle);
      };

      loopMelody();

      return () => {
        isLoopingRef.current = false;
        clearTimeout(timerId);
        stopDrone();
      };
    } else {
      isLoopingRef.current = false;
      if (audioCtxRef.current && audioCtxRef.current.state === 'running') {
        audioCtxRef.current.suspend();
      }
    }
  }, [isPlaying]);

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <div className="flex items-center gap-2 p-1.5 pl-3 rounded-full bg-maroon-900/90 hover:bg-maroon-900 border border-gold-400/60 shadow-xl backdrop-blur-md transition-all group">
        <div className="flex items-center gap-2 text-xs font-cinzel text-gold-200">
          <Disc3
            className={`w-5 h-5 text-gold-400 ${
              isPlaying ? 'animate-spin-slow' : 'opacity-60'
            }`}
          />
          <div className="hidden sm:flex flex-col text-xs leading-tight pr-1">
            <span className="font-bold text-gold-300">Shehnai &amp; Sitar</span>
            <span className="text-xs text-amber-200/80 uppercase font-medium">
              {isPlaying ? 'Playing Auspicious Raga' : 'Paused'}
            </span>
          </div>
        </div>

        <button
          onClick={() => {
            onToggle();
          }}
          className={`p-2.5 rounded-full transition-all flex items-center justify-center ${
            isPlaying
              ? 'bg-gradient-to-r from-gold-500 to-amber-600 text-maroon-950 shadow-gold-glow'
              : 'bg-white/10 text-gold-300 hover:bg-white/20'
          }`}
          title={isPlaying ? 'Pause Music' : 'Play Traditional Wedding Shehnai'}
          aria-label={isPlaying ? 'Pause Music' : 'Play Music'}
        >
          {isPlaying ? (
            <Volume2 className="w-4 h-4 fill-current" />
          ) : (
            <VolumeX className="w-4 h-4" />
          )}
        </button>
      </div>
    </div>
  );
};
