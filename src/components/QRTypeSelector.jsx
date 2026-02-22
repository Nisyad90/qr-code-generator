/* eslint-disable no-unused-vars */
import { Link, Wifi, Contact, MessageCircle, Mail, PhoneCall, IndianRupee } from 'lucide-react';
import { motion } from 'framer-motion';

const types = [
    { id: 'URL', label: 'URL', icon: Link },
    { id: 'WIFI', label: 'WiFi', icon: Wifi },
    { id: 'VCARD', label: 'vCard', icon: Contact },
    { id: 'WHATSAPP', label: 'WhatsApp', icon: MessageCircle },
    { id: 'EMAIL', label: 'Email', icon: Mail },
    { id: 'PHONE', label: 'Phone', icon: PhoneCall },
    { id: 'UPI', label: 'UPI', icon: IndianRupee },
];

export default function QRTypeSelector({ selectedClass, onSelect }) {
    return (
        <div className="flex flex-wrap gap-2 md:gap-4 mb-6 justify-center">
            {types.map((type) => {
                const Icon = type.icon;
                const isSelected = selectedClass === type.id;

                return (
                    <motion.button
                        key={type.id}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onSelect(type.id)}
                        className={`flex items-center gap-2 px-4 py-3 rounded-xl transition-all font-medium ${isSelected
                            ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-[0_0_15px_rgba(236,72,153,0.5)]'
                            : 'bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/10'
                            }`}
                    >
                        <Icon size={18} />
                        <span className="hidden sm:inline">{type.label}</span>
                    </motion.button>
                );
            })}
        </div>
    );
}
