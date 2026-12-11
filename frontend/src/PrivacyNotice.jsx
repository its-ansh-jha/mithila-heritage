import React from 'react';
import {Link} from 'react-router-dom';

const notices = {
  stay: [
    'Mithila Heritage uses your room choice, dates, room and guest counts, and optional name and requests to check availability and arrange your stay.',
    'Mithila Heritage उपलब्धता जाँचने और ठहरने की व्यवस्था के लिए कमरे का चुनाव, तारीखें, कमरों और मेहमानों की संख्या, तथा वैकल्पिक नाम और अनुरोध इस्तेमाल करता है।',
  ],
  manage: [
    'Mithila Heritage uses your guest name, booking reference if supplied, choice of action and any notes to find your reservation and respond to your request.',
    'Mithila Heritage आपकी बुकिंग ढूँढने और अनुरोध का जवाब देने के लिए मेहमान का नाम, बुकिंग संदर्भ (यदि दिया गया हो), चुनी हुई कार्रवाई और अतिरिक्त जानकारी इस्तेमाल करता है।',
  ],
  restaurant: [
    'Mithila Heritage uses your dining date, time, guest count and optional name and notes to check table availability and respond.',
    'Mithila Heritage टेबल की उपलब्धता जाँचने और जवाब देने के लिए भोजन की तारीख, समय, मेहमानों की संख्या, तथा वैकल्पिक नाम और अनुरोध इस्तेमाल करता है।',
  ],
  banquet: [
    'Mithila Heritage uses your event date, occasion, guest count and optional name and notes to check venue availability and discuss your event.',
    'Mithila Heritage हॉल की उपलब्धता जाँचने और कार्यक्रम पर बात करने के लिए तारीख, अवसर, मेहमानों की संख्या, तथा वैकल्पिक नाम और अनुरोध इस्तेमाल करता है।',
  ],
  contact: [
    'Mithila Heritage uses your name, subject, message and any email address or phone number you include to reply to your enquiry.',
    'Mithila Heritage आपकी पूछताछ का जवाब देने के लिए आपका नाम, विषय, संदेश और दिया गया ईमेल या फ़ोन नंबर इस्तेमाल करता है।',
  ],
};

export default function PrivacyNotice({purpose}) {
  const [english, hindi] = notices[purpose];

  return (
    <div className="form-note">
      <div data-privacy-language>
        <div data-privacy-copy="en"><p>{english} Opening the draft shares it with WhatsApp. The hotel receives it when you tap Send. Leave out IDs, payment details and information about children. <Link to="/policies/privacy#privacy-rights">Privacy rights, withdrawal and complaints</Link>.</p></div>
        <div data-privacy-copy="hi" lang="hi" hidden><p>{hindi} ड्राफ़्ट खोलने पर वह WhatsApp के साथ साझा होता है। भेजने पर होटल को संदेश मिलता है। पहचान-पत्र, भुगतान विवरण और बच्चों की निजी जानकारी शामिल न करें। <Link to="/policies/privacy#privacy-rights">गोपनीयता अधिकार, सहमति वापसी और शिकायत</Link>।</p></div>
        <button type="button" className="site-privacy-link" data-privacy-language-toggle>View in Hindi</button>
      </div>
    </div>
  );
}
