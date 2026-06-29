import { useLanguage } from '../context/LanguageContext';
import translations from '../translations';

export default function Footer() {
    const { language } = useLanguage();
    const t = translations[language].footer;

    return (
        <footer className="footer">
            <div className="container">
                <p>&copy; {new Date().getFullYear()} Shariq Mehmood. {t.text} <span style={{ color: '#0df' }}>♥</span> {t.suffix}</p>
            </div>
        </footer>
    );
}
