/* eslint-disable no-unused-vars */
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const defaultState = {
    URL: { url: '' },
    WIFI: { ssid: '', password: '', encryption: 'WPA' },
    VCARD: { name: '', phone: '', email: '', company: '', website: '' },
    WHATSAPP: { phone: '', message: '' },
    EMAIL: { email: '', subject: '', body: '' },
    PHONE: { phone: '' },
    UPI: { vpa: '', name: '', amount: '', note: '' }
};

export default function DynamicForm({ type, onChange }) {
    const [data, setData] = useState(defaultState[type]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        const newData = { ...data, [name]: value };
        setData(newData);
        onChange(newData);
    };

    const inputClasses = "w-full p-3 bg-white/5 border border-white/10 rounded-xl outline-none focus:border-purple-400 focus:bg-white/10 transition-all text-white placeholder-white/40";

    const renderFields = () => {
        switch (type) {
            case 'URL':
                return (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                        <input type="url" name="url" placeholder="https://example.com" value={data.url || ''} onChange={handleChange} className={inputClasses} />
                    </motion.div>
                );

            case 'WIFI':
                return (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                        <input type="text" name="ssid" placeholder="Network Name (SSID)" value={data.ssid || ''} onChange={handleChange} className={inputClasses} />
                        <input type="password" name="password" placeholder="Password" value={data.password || ''} onChange={handleChange} className={inputClasses} />
                        <select name="encryption" value={data.encryption || 'WPA'} onChange={handleChange} className={inputClasses + " appearance-none"}>
                            <option value="WPA" className="bg-gray-800 text-white">WPA/WPA2</option>
                            <option value="WEP" className="bg-gray-800 text-white">WEP</option>
                            <option value="nopass" className="bg-gray-800 text-white">None</option>
                        </select>
                    </motion.div>
                );

            case 'VCARD':
                return (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                        <input type="text" name="name" placeholder="Full Name" value={data.name || ''} onChange={handleChange} className={inputClasses} />
                        <input type="tel" name="phone" placeholder="Phone Number" value={data.phone || ''} onChange={handleChange} className={inputClasses} />
                        <input type="email" name="email" placeholder="Email Address" value={data.email || ''} onChange={handleChange} className={inputClasses} />
                        <input type="text" name="company" placeholder="Company/Organization" value={data.company || ''} onChange={handleChange} className={inputClasses} />
                        <input type="url" name="website" placeholder="Website" value={data.website || ''} onChange={handleChange} className={inputClasses} />
                    </motion.div>
                );

            case 'WHATSAPP':
                return (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                        <input type="tel" name="phone" placeholder="WhatsApp Number with Country Code" value={data.phone || ''} onChange={handleChange} className={inputClasses} />
                        <textarea name="message" placeholder="Pre-filled Message (Optional)" value={data.message || ''} onChange={handleChange} className={inputClasses + " resize-none h-24"} />
                    </motion.div>
                );

            case 'EMAIL':
                return (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                        <input type="email" name="email" placeholder="Recipient Email Address" value={data.email || ''} onChange={handleChange} className={inputClasses} />
                        <input type="text" name="subject" placeholder="Subject" value={data.subject || ''} onChange={handleChange} className={inputClasses} />
                        <textarea name="body" placeholder="Email Body" value={data.body || ''} onChange={handleChange} className={inputClasses + " resize-none h-24"} />
                    </motion.div>
                );

            case 'PHONE':
                return (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                        <input type="tel" name="phone" placeholder="Phone Number" value={data.phone || ''} onChange={handleChange} className={inputClasses} />
                    </motion.div>
                );

            case 'UPI':
                return (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                        <input type="text" name="vpa" placeholder="UPI ID / VPA (e.g., john@upi)" value={data.vpa || ''} onChange={handleChange} className={inputClasses} />
                        <input type="text" name="name" placeholder="Receiver Name" value={data.name || ''} onChange={handleChange} className={inputClasses} />
                        <input type="number" name="amount" placeholder="Amount (Optional)" value={data.amount || ''} onChange={handleChange} className={inputClasses} min="0" step="0.01" />
                        <input type="text" name="note" placeholder="Note (Optional)" value={data.note || ''} onChange={handleChange} className={inputClasses} />
                    </motion.div>
                );

            default:
                return null;
        }
    };

    return <div className="w-full">{renderFields()}</div>;
}
