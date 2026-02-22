/* eslint-disable no-unused-vars */
import { QRCodeSVG } from 'qrcode.react';
import { motion, AnimatePresence } from 'framer-motion';

export default function QRPreview({ value, logoUrl }) {
    return (
        <div className="flex flex-col items-center justify-center p-6 bg-white rounded-2xl shadow-inner relative overflow-hidden min-h-[250px] w-full max-w-[250px] mx-auto">
            <AnimatePresence mode="wait">
                {value ? (
                    <motion.div
                        key={value + (logoUrl || '')}
                        initial={{ opacity: 0, scale: 0.8, rotate: -3 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        exit={{ opacity: 0, scale: 0.8, rotate: 3 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                        className="p-2 bg-white rounded-xl"
                    >
                        <QRCodeSVG
                            value={value}
                            size={200}
                            level="H"
                            bgColor="#ffffff"
                            fgColor="#000000"
                            style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                            imageSettings={logoUrl ? {
                                src: logoUrl,
                                height: 48,
                                width: 48,
                                excavate: true,
                            } : undefined}
                        />
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col items-center justify-center text-gray-400 gap-3"
                    >
                        <div className="w-40 h-40 border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center">
                            <span className="text-sm font-medium text-center px-4">Enter data to generate QR</span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
