import { useState, useRef } from 'react';
import QRTypeSelector from '../components/QRTypeSelector';
import DynamicForm from '../components/DynamicForm';
import QRPreview from '../components/QRPreview';
import GenerateButton from '../components/GenerateButton';
import { generateQRText } from '../utils/qrFormatter';
import { Palette } from 'lucide-react';

const themes = [
    { id: 'default', name: 'Midnight Purple', bg: 'from-purple-600 via-pink-500 to-blue-500' },
    { id: 'sunset', name: 'Sunset Glow', bg: 'from-orange-500 via-red-500 to-amber-500' },
    { id: 'ocean', name: 'Ocean Breeze', bg: 'from-teal-400 via-cyan-500 to-blue-500' },
    { id: 'forest', name: 'Forest Emerald', bg: 'from-emerald-600 via-green-500 to-teal-500' },
    { id: 'berry', name: 'Berry Pop', bg: 'from-rose-500 via-fuchsia-600 to-indigo-600' },
    { id: 'dark', name: 'Cosmic Dark', bg: 'from-slate-900 via-purple-900 to-slate-900' }
];

export default function Home() {
    const [qrType, setQrType] = useState('URL');
    const [qrValue, setQrValue] = useState('');
    const [qrLogoUrl] = useState('');
    const [activeTheme, setActiveTheme] = useState(themes[0]);
    const qrRef = useRef(null);

    const handleDataChange = (data) => {
        const text = generateQRText(qrType, data);
        setQrValue(text);
    };

    const downloadQR = () => {
        if (!qrValue) return;

        // Find the svg inside the preview
        const svg = qrRef.current.querySelector('svg');
        if (!svg) return;

        const svgData = new XMLSerializer().serializeToString(svg);
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        const img = new Image();

        img.onload = () => {
            // Add padding and white background
            canvas.width = img.width + 40;
            canvas.height = img.height + 40;

            ctx.fillStyle = "white";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 20, 20);

            const pngFile = canvas.toDataURL("image/png");
            const downloadLink = document.createElement("a");
            downloadLink.download = `QR_${qrType}_${Date.now()}.png`;
            downloadLink.href = pngFile;
            downloadLink.click();
        };

        img.src = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svgData)));
    };

    return (
        <div className={`min-h-screen bg-gradient-to-br ${activeTheme.bg} transition-colors duration-1000 ease-in-out flex flex-col items-center justify-center p-4 selection:bg-white/30 selection:text-white font-sans relative`}>
            {/* Theme Selector Overlay */}
            <div className="absolute top-4 right-4 flex items-center gap-2 glass-card px-3 py-2 rounded-full shadow-lg z-10">
                <Palette size={18} className="text-white" />
                <div className="flex gap-2">
                    {themes.map((theme) => (
                        <button
                            key={theme.id}
                            title={theme.name}
                            onClick={() => setActiveTheme(theme)}
                            className={`w-6 h-6 rounded-full bg-gradient-to-br ${theme.bg} border-2 transition-transform ${activeTheme.id === theme.id ? 'border-white scale-110' : 'border-transparent hover:scale-110'
                                }`}
                        />
                    ))}
                </div>
            </div>
            <div className="max-w-4xl w-full">
                {/* Header */}
                <div className="text-center mb-8 mt-12 md:mt-4 flex flex-col items-center">

                    <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-2 tracking-tight drop-shadow-md">
                        Smart QR Code Generator Pro
                    </h1>
                    <p className="text-white/80 text-lg md:text-xl font-medium">
                        Create completely custom, high-quality QR codes in seconds.
                    </p>
                </div>

                {/* Main Interface: Glass Card */}
                <div className="glass-card p-6 md:p-8">
                    <QRTypeSelector selectedClass={qrType} onSelect={(type) => { setQrType(type); setQrValue(''); }} />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start mt-8">
                        {/* Left Column: Form Fields */}
                        <div className="flex flex-col gap-6">
                            <h2 className="text-2xl font-bold text-white mb-2">Input Your Details</h2>

                            <DynamicForm key={qrType} type={qrType} onChange={handleDataChange} />
                        </div>

                        {/* Right Column: Preview & Action */}
                        <div className="flex flex-col gap-6 items-center justify-center bg-white/5 p-3 rounded-2xl border border-white/10">
                            <h2 className="text-2xl font-bold text-white mb-1">Live Preview</h2>

                            <div ref={qrRef} className="w-full flex justify-center">
                                <QRPreview value={qrValue} logoUrl={qrLogoUrl} />
                            </div>

                            <div className="w-full mt-2">
                                <GenerateButton onClick={downloadQR} disabled={!qrValue} />
                            </div>
                        </div>
                    </div>
                </div>


            </div>
        </div>
    );
}
