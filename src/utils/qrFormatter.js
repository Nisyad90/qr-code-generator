export const generateQRText = (type, data) => {
    switch (type) {
        case 'URL':
            return data.url || '';

        case 'WIFI': {
            const { ssid, password, encryption = 'WPA' } = data;
            if (!ssid) return '';
            return `WIFI:T:${encryption};S:${ssid};P:${password || ''};;`;
        }

        case 'VCARD': {
            const { name, phone, email, company, website } = data;
            if (!name) return '';
            // Format N with Lastname;Firstname if needed, but simple name is usually fine
            const vcard = [
                'BEGIN:VCARD',
                'VERSION:3.0',
                `N:${name}`,
                `FN:${name}`,
                phone ? `TEL:${phone}` : '',
                email ? `EMAIL:${email}` : '',
                company ? `ORG:${company}` : '',
                website ? `URL:${website}` : '',
                'END:VCARD'
            ].filter(Boolean).join('\n');
            return vcard;
        }

        case 'WHATSAPP': {
            const { phone, message } = data;
            if (!phone) return '';
            const cleanPhone = phone.replace(/[^0-9]/g, '');
            const url = new URL(`https://wa.me/${cleanPhone}`);
            if (message) {
                url.searchParams.append('text', message);
            }
            return url.toString();
        }

        case 'EMAIL': {
            const { email, subject, body } = data;
            if (!email) return '';
            const mailto = new URL(`mailto:${email}`);
            if (subject) mailto.searchParams.append('subject', subject);
            if (body) mailto.searchParams.append('body', body);
            // URL constructor encodes, but it adds to standard mailto format
            return mailto.toString().replace(/\+/g, '%20');
        }

        case 'PHONE': {
            const { phone } = data;
            if (!phone) return '';
            return `tel:${phone}`;
        }

        case 'UPI': {
            const { vpa, name, amount, note } = data;
            if (!vpa) return '';

            const params = new URLSearchParams();
            params.append('pa', vpa);
            if (name) params.append('pn', name);
            if (amount) params.append('am', amount);
            if (note) params.append('tn', note);
            params.append('cu', 'INR');

            // Replaces + with %20 to avoid scanner issues with spaces
            return `upi://pay?${params.toString().replace(/\+/g, '%20')}`;
        }

        default:
            return '';
    }
};
