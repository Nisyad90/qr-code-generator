/* eslint-disable no-unused-vars */
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';

export default function GenerateButton({ onClick, disabled }) {
    return (
        <motion.button
            whileHover={!disabled ? { scale: 1.02, boxShadow: "0 0 20px rgba(168, 85, 247, 0.6)" } : {}}
            whileTap={!disabled ? { scale: 0.98 } : {}}
            onClick={onClick}
            disabled={disabled}
            className={`w-full py-4 rounded-xl flex items-center justify-center gap-2 font-bold text-lg transition-all ${disabled
                ? 'bg-gray-500 cursor-not-allowed opacity-50'
                : 'bg-gradient-to-r from-purple-500 hover:from-purple-400 to-pink-500 hover:to-pink-400 text-white shadow-lg'
                }`}
        >
            <Download size={24} />
            <span>Download QR Code</span>
        </motion.button>
    );
}
