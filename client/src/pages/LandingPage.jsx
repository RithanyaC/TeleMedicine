import React, { useState } from 'react'; // React imported for older setups
import { useNavigate } from 'react-router-dom';
import { User, Stethoscope, HeartHandshake, Pill } from 'lucide-react';

const LandingPage = () => {
    const navigate = useNavigate();
    const [lang, setLang] = useState('en');

    const content = {
        en: { title: 'Welcome to RuralCare', subtitle: 'Choose your role' },
        hi: { title: 'रुरलकेयर में आपका स्वागत है', subtitle: 'अपनी भूमिका चुनें' },
        pa: { title: 'ਰੂਰਲਕੇਅਰ ਵਿੱਚ ਜੀ ਆਇਆਂ ਨੂੰ', subtitle: 'ਆਪਣੀ ਭੂਮਿਕਾ ਚੁਣੋ' }
    };

    return (
        <div className="container text-center">
            <div className="logo-large">
                <HeartHandshake size={64} />
            </div>

            <h1 className="mb-2" style={{ fontSize: 'var(--font-size-xxl)', color: 'var(--primary-color)' }}>
                {content[lang].title}
            </h1>
            <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>
                {content[lang].subtitle}
            </p>

            {/* Language Toggle */}
            <div className="card" style={{ flexDirection: 'row', justifyContent: 'space-around', display: 'flex' }}>
                <button className={`btn ${lang === 'pa' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setLang('pa')} style={{ width: 'auto', padding: '8px 16px' }}>ਪੰਜਾਬੀ</button>
                <button className={`btn ${lang === 'hi' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setLang('hi')} style={{ width: 'auto', padding: '8px 16px' }}>हिंदी</button>
                <button className={`btn ${lang === 'en' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setLang('en')} style={{ width: 'auto', padding: '8px 16px' }}>Eng</button>
            </div>

            <div className="flex-col mt-4">
                <button className="btn btn-primary" onClick={() => navigate('/auth/login?role=patient')}>
                    <User size={24} /> Patient / ਮਰੀਜ਼ / मरीज
                </button>

                <button className="btn btn-accent" onClick={() => navigate('/auth/login?role=asha')}>
                    <HeartHandshake size={24} /> ASHA Worker
                </button>

                <button className="btn btn-outline" onClick={() => navigate('/auth/login?role=doctor')}>
                    <Stethoscope size={24} /> Doctor
                </button>

                <button className="btn btn-outline" onClick={() => navigate('/auth/login?role=pharmacy')}>
                    <Pill size={24} /> Pharmacy
                </button>
            </div>
        </div>
    );
};

export default LandingPage;
