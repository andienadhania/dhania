import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AntiCheatAlarmProps {
  onWarning: (count: number) => void;
  isActive: boolean;
}

export const AntiCheatAlarm: React.FC<AntiCheatAlarmProps> = ({ onWarning, isActive }) => {
  const [warnings, setWarnings] = useState(0);
  const [showAlert, setShowAlert] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!isActive) return;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        triggerWarning();
      }
    };

    const handleBlur = () => {
      triggerWarning();
    };

    window.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleBlur);

    return () => {
      window.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleBlur);
    };
  }, [isActive, warnings]);

  const triggerWarning = () => {
    const newCount = warnings + 1;
    setWarnings(newCount);
    setShowAlert(true);
    onWarning(newCount);

    // Sound Alarm (Loud as requested)
    if (audioRef.current) {
      audioRef.current.volume = 1.0;
      audioRef.current.play().catch(e => console.log('Audio play blocked', e));
    }

    setTimeout(() => {
      setShowAlert(false);
    }, 5000);
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="https://assets.mixkit.co/active_storage/sfx/951/951-preview.mp3"
        preload="auto"
      />
      
      <AnimatePresence>
        {showAlert && (
          <motion.div
            initial={{ opacity: 0, y: -100, scale: 0.5 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-red-600/80 backdrop-blur-md"
          >
            <div className="bg-white p-12 rounded-3xl shadow-2xl text-center max-w-lg border-8 border-red-500 animate-pulse">
              <AlertCircle size={80} className="text-red-600 mx-auto mb-6" />
              <h2 className="text-4xl font-black text-red-700 mb-4 uppercase tracking-tighter">
                DILARANG MENCONTEK!
              </h2>
              <p className="text-xl text-gray-700 font-bold">
                Aktivitas mencurigakan terdeteksi (Keluar Tab/Jendela).
              </p>
              <p className="mt-4 text-red-600 font-black text-2xl">
                Peringatan: {warnings}
              </p>
              <p className="mt-2 text-gray-500 italic">
                Ujian akan otomatis dibatalkan jika terus berlanjut.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
