
import { EligibilityFormData, SchemeData, Language } from '../../types';
import { notoDevanagari } from './pdfAssets';

declare global {
    interface Window {
        jspdf: any;
    }
}

// Simplified constants for a cleaner layout
const MARGIN = 15;
const PAGE_WIDTH = 210;
const PAGE_HEIGHT = 297;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN * 2;
const LINE_HEIGHT = 7;

let yPos = 0; // Global Y-position cursor

/**
 * Sets the correct font for the selected language.
 */
const setFontForLang = (doc: any, lang: Language, style: 'normal' | 'bold' = 'normal') => {
    doc.setFont(lang === 'mr' ? 'NotoSansDevanagari' : 'helvetica', style);
};

/**
 * Checks if a new page is needed and adds it if so.
 */
const checkAndAddPage = (doc: any, requiredHeight = 20) => {
    if (yPos + requiredHeight > PAGE_HEIGHT - MARGIN) {
        doc.addPage();
        yPos = MARGIN;
    }
};

/**
 * Adds a section title to the PDF.
 */
const addSectionTitle = (doc: any, title: string, language: Language) => {
    checkAndAddPage(doc);
    setFontForLang(doc, language, 'bold');
    doc.setFontSize(14);
    doc.text(title, MARGIN, yPos);
    yPos += LINE_HEIGHT * 1.5;
    doc.setDrawColor(150);
    doc.line(MARGIN, yPos - 4, PAGE_WIDTH - MARGIN, yPos - 4);
};

/**
 * Adds a key-value pair, useful for user details.
 */
const addKeyValuePair = (doc: any, key: string, value: string, language: Language) => {
    checkAndAddPage(doc);
    setFontForLang(doc, language, 'bold');
    doc.setFontSize(10);
    doc.text(key + ':', MARGIN, yPos);

    setFontForLang(doc, language, 'normal');
    doc.text(value, MARGIN + 60, yPos);
    yPos += LINE_HEIGHT;
};

/**
 * Adds a block of text, handling word wrapping and page breaks.
 */
const addWrappedText = (doc: any, text: string, language: Language) => {
    setFontForLang(doc, language, 'normal');
    doc.setFontSize(10);
    const lines = doc.splitTextToSize(text, CONTENT_WIDTH);
    
    // Check if the whole block fits, if not, add a new page
    const requiredHeight = lines.length * (LINE_HEIGHT - 2);
    checkAndAddPage(doc, requiredHeight);

    doc.text(lines, MARGIN, yPos);
    yPos += requiredHeight + 2; // Add a little space after
};


export const generateEligibilityPdf = (
  formData: EligibilityFormData,
  results: { eligible: SchemeData[] },
  reasons: Record<string, string>,
  language: Language
) => {
    try {
        const { jsPDF } = window.jspdf;
        if (!jsPDF) {
            alert('PDF generation library is not loaded. Please try again.');
            return;
        }
        const doc = new jsPDF();
        yPos = MARGIN; // Reset yPos

        // Add custom font for Marathi
        doc.addFileToVFS('NotoSansDevanagari-Regular.ttf', notoDevanagari);
        doc.addFont('NotoSansDevanagari-Regular.ttf', 'NotoSansDevanagari', 'normal');
        doc.addFont('NotoSansDevanagari-Regular.ttf', 'NotoSansDevanagari', 'bold');

        // ---- PDF Header ----
        setFontForLang(doc, language, 'bold');
        doc.setFontSize(18);
        doc.text(language === 'en' ? 'Yojana Eligibility Report' : 'योजना पात्रता अहवाल', PAGE_WIDTH / 2, yPos, { align: 'center' });
        yPos += 15;
        
        setFontForLang(doc, language, 'normal');
        doc.setFontSize(10);
        doc.text(`${language === 'en' ? 'Generated for' : 'साठी व्युत्पन्न'}: ${formData.name || 'N/A'}`, PAGE_WIDTH / 2, yPos, { align: 'center' });
        yPos += 10;
        
        // ---- User Details Section ----
        addSectionTitle(doc, language === 'en' ? 'Your Details' : 'तुमचे तपशील', language);
        const details = [
            { l_en: 'Full Name', l_mr: 'पूर्ण नाव', v: formData.name },
            { l_en: 'Age', l_mr: 'वय', v: String(formData.age) },
            { l_en: 'Gender', l_mr: 'लिंग', v: formData.gender },
            { l_en: 'Annual Income', l_mr: 'वार्षिक उत्पन्न', v: `₹ ${formData.income}` },
            { l_en: 'Category', l_mr: 'श्रेणी', v: formData.category },
            { l_en: 'Location', l_mr: 'स्थान', v: formData.location },
            { l_en: 'Housing Status', l_mr: 'घराची स्थिती', v: formData.housing_status },
            { l_en: 'Marital Status', l_mr: 'वैवाहिक स्थिती', v: formData.marital_status },
            { l_en: 'Ration Card', l_mr: 'रेशन कार्ड', v: formData.ration_card_type },
            { l_en: 'Farmer', l_mr: 'शेतकरी', v: formData.is_farmer ? 'Yes' : 'No' },
            { l_en: 'Student', l_mr: 'विद्यार्थी', v: formData.is_student ? 'Yes' : 'No' },
            { l_en: 'Differently-Abled', l_mr: 'दिव्यांग', v: formData.is_disabled ? 'Yes' : 'No' },
        ];
        details.forEach(item => {
            const key = language === 'en' ? item.l_en : item.l_mr;
            addKeyValuePair(doc, key, String(item.v || ''), language);
        });
        yPos += 5;

        // ---- Eligible Schemes Section ----
        addSectionTitle(doc, `${language === 'en' ? 'Eligible Schemes' : 'पात्र योजना'} (${results.eligible.length})`, language);

        if (results.eligible.length === 0) {
            addWrappedText(doc, language === 'en' ? 'No eligible schemes found based on the details provided.' : 'प्रदान केलेल्या तपशिलांवर आधारित कोणत्याही पात्र योजना आढळल्या नाहीत.', language);
        } else {
            results.eligible.forEach(scheme => {
                checkAndAddPage(doc, 40); // Estimate height for a scheme entry
                setFontForLang(doc, language, 'bold');
                doc.setFontSize(12);
                
                const schemeName = (language === 'en' ? scheme.name_en : scheme.name_mr) || (language === 'en' ? 'Untitled Scheme' : 'अशीर्षकित योजना');
                doc.text(schemeName, MARGIN, yPos);
                yPos += LINE_HEIGHT;

                const reasonText = reasons[scheme.id] || '';
                const reason = `${language === 'en' ? 'Reason' : 'कारण'}: ${reasonText}`;
                
                const benefitsText = (language === 'en' ? scheme.benefits_en : scheme.benefits_mr) || '';
                const benefits = `${language === 'en' ? 'Benefits' : 'लाभ'}: ${benefitsText}`;

                const docsText = (language === 'en' ? scheme.documents_en : scheme.documents_mr) || '';
                const documents = `${language === 'en' ? 'Documents' : 'कागदपत्रे'}: ${docsText}`;
                
                addWrappedText(doc, reason, language);
                addWrappedText(doc, benefits, language);
                addWrappedText(doc, documents, language);
                yPos += 5; // Space between entries
            });
        }
        
        // ---- Final Note ----
        yPos += 10;
        checkAndAddPage(doc);
        doc.setDrawColor(150);
        doc.line(MARGIN, yPos, PAGE_WIDTH - MARGIN, yPos);
        yPos += 8;
        const finalNote = language === 'en' ? 'If you have any issues or want assistance in filling these scheme forms, contact us.' : 'या योजनांचे फॉर्म भरण्यासाठी तुम्हाला काही अडचण आल्यास किंवा मदतीची आवश्यकता असल्यास, आमच्याशी संपर्क साधा.';
        addWrappedText(doc, finalNote, language);


        doc.save('Yojana-Eligibility-Report-PravinTidme.pdf');

    } catch (error) {
        console.error("PDF Generation Error: ", error);
        alert('An error occurred while generating the PDF. Please check the console for details.');
    }
};
