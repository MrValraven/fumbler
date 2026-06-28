import { ArcadeReceipt } from './ArcadeReceipt.jsx';
import { Win95Receipt } from './Win95Receipt.jsx';
import { WinXPReceipt } from './WinXPReceipt.jsx';
import { GameboyReceipt } from './GameboyReceipt.jsx';

export function ReceiptScreen({ name, intensity, mode = 'arcade', onClose }) {
  const handleClose = () => {
    window.open('https://www.google.com/maps/search/date+ideas+near+me', '_blank');
    onClose();
  };
  if (mode === 'win95') return <Win95Receipt name={name} intensity={intensity} onClose={handleClose} />;
  if (mode === 'winxp') return <WinXPReceipt name={name} intensity={intensity} onClose={handleClose} />;
  if (mode === 'gameboy') return <GameboyReceipt name={name} intensity={intensity} onClose={handleClose} />;
  return <ArcadeReceipt name={name} intensity={intensity} onClose={handleClose} />;
}
