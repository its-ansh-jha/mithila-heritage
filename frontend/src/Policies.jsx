import React from 'react';
import {Link,NavLink,Navigate,useParams} from 'react-router-dom';
import {ArrowUpRight,ArrowRight,ChevronRight,FileText,Mail,Phone,Printer,ShieldCheck,CalendarClock} from 'lucide-react';
import {Lotus} from './components';
import {publishedPolicies} from '../../shared/policies';
import './policies.css';
import {whatsappUrl,manageMessage} from '../../shared/whatsapp';

const documents={
 privacy:{key:'privacy',title:'Privacy',accent:'& your information',nav:'Privacy policy',icon:ShieldCheck,intro:'How your personal information supports your stay, and how to contact us about it.'},
 terms:{key:'terms',title:'The details of',accent:'a thoughtful stay.',nav:'Terms & conditions',icon:FileText,intro:'Reservation, arrival and guest information for your time at Mithila Heritage.'},
 cancellation:{key:'cancellationPolicy',title:'When your',accent:'plans change.',nav:'Cancellation & refund policy',icon:CalendarClock,intro:'Payments are non-refundable once completed. Read the conditions that apply if your plans change.'}
};
function sectionTitle(text,type,index){
 const checks=type==='cancellation'?[
  [/all payments made|final and non-refundable/i,'Non-refundable payments'],
  [/room reservations|banquet and event|dining reservations/i,'What the policy covers'],
  [/cancelling a reservation/i,'Cancellations after payment'],
  [/no-show|early departure|unused service/i,'No-shows & unused services'],
  [/change the booking date|room category|event date/i,'Booking changes'],
  [/contact|reception/i,'Need help with a booking?']
 ]:type==='terms'?[
  [/identification|valid.*id/i,'Reservations & identification'],
  [/check.in.*12|check.out.*11|early arrival/i,'Arrival & departure'],
  [/banquet|event bookings/i,'Banquet & event bookings'],
  [/cancellation|cancellations/i,'Cancellation conditions'],
  [/outside food|restaurant hours/i,'Dining at the hotel'],
  [/damage|hotel rules/i,'A considerate stay'],
  [/personal information|privacy/i,'Your information']
 ]:[
  [/contact details and messages/i,'Your enquiries and reservations'],
  [/prepares your message/i,'WhatsApp and website hosting'],
  [/cctv|public areas/i,'Check-in and safety'],
  [/historical account/i,'Earlier online reservations'],
  [/keeps enquiry/i,'Retention and disclosure']
 ];
 return checks.find(([match])=>match.test(text))?.[1]||('Policy details'+(index?' · '+(index+1):''));
}
export default function Policy({site}){
 const {type='terms'}=useParams();
 const document=documents[type];
 if(!document)return <Navigate to="/not-found" replace/>;
 const sourcePolicy=type==='terms'?(site?.terms||publishedPolicies.terms):publishedPolicies[document.key];
 const paragraphs=String(sourcePolicy).replace(/\r\n/g,'\n').split(/\n\s*\n/).map(text=>text.trim()).filter(Boolean);
 const edition=/^(Published (terms|privacy policy|refund policy)|Cancellation & refund policy)/i.test(paragraphs[0]||'')?paragraphs.shift():null;
 const sections=paragraphs.map((text,index)=>({text,id:'policy-'+type+'-'+(index+1),title:sectionTitle(text,type,index)}));
 const Icon=document.icon;
 return <div className="policy-page">
  <section className="policy-masthead container">
   <nav className="policy-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><ChevronRight size={13}/><span>Guest information</span></nav>
   <div className="policy-masthead-inner"><div><p className="policy-kicker"><span/>THE FINER DETAILS</p><h1>{document.title}<br/><em>{document.accent}</em></h1><p className="policy-introduction">{document.intro}</p></div><Lotus className="policy-lotus"/></div>
  </section>
  <div className="policy-layout container">
   <aside className="policy-sidebar">
    <nav aria-label="Guest policies"><span className="policy-nav-label">GUEST POLICIES</span>{Object.entries(documents).map(([key,value])=>{const NavigationIcon=value.icon;return <NavLink to={'/policies/'+key} key={key}><NavigationIcon size={18}/><span>{value.nav}</span><ArrowUpRight size={15}/></NavLink>;})}</nav>
    <div className="policy-help"><Lotus/><h2>A personal<br/><em>conversation.</em></h2><p>For questions about your stay or a specific reservation, our hotel team can help.</p>{site?.phone&&<a href={'tel:'+site.phone}><Phone size={15}/><span>{site.phone}</span></a>}{site?.email&&<a href={'mailto:'+site.email}><Mail size={15}/><span>{site.email}</span></a>}<Link to="/contact" className="policy-contact-link">Contact & directions <ArrowRight size={15}/></Link></div>
   </aside>
   <article className="policy-document" aria-labelledby="policy-document-title">
    <header className="policy-document-header"><div><span className="policy-document-icon"><Icon size={23}/></span><h2 id="policy-document-title">{document.nav}</h2>{edition&&<p>{edition}</p>}</div><button className="policy-print" type="button" onClick={()=>window.print()} aria-label={'Print '+document.nav.toLowerCase()}><Printer size={17}/><span>Print policy</span></button></header>
    {sections.length>1&&<nav className="policy-contents" aria-label="On this page"><span>IN THIS POLICY</span><ol>{sections.map((section,index)=><li key={section.id}><a href={'#'+section.id}><span>{String(index+1).padStart(2,'0')}</span>{section.title}</a></li>)}{type==='privacy'&&<li><a href="#privacy-rights"><span>{String(sections.length+1).padStart(2,'0')}</span>Privacy requests and complaints</a></li>}</ol></nav>}
    <div className="policy-sections">{sections.map((section,index)=><section className="policy-section" id={section.id} key={section.id}><span className="policy-section-number" aria-hidden="true">{String(index+1).padStart(2,'0')}</span><div><h3>{section.title}</h3><p>{section.text}</p></div></section>)}</div>
    {type==='privacy'&&<section id="privacy-rights" className="policy-section">
      <span className="policy-section-number" aria-hidden="true">{String(sections.length+1).padStart(2,'0')}</span>
      <div>
        <h3>Privacy requests and complaints</h3>
        <div data-privacy-language>
          <div data-privacy-copy="en"><p>Email <a href="mailto:support@mithilaheritage.in?subject=Privacy%20request">support@mithilaheritage.in</a> to withdraw consent, request access, correction, completion, updating or erasure, nominate someone as provided by law, or raise a grievance. Include the email or phone number you used and a booking reference if relevant. We may ask you to verify your identity. We aim to respond promptly and within 90 days.</p>
          <p>If the issue remains unresolved after you use our grievance process, you may complain to the Data Protection Board of India when its complaint process is available. See <a href="https://www.meity.gov.in/documents/act-and-policies/digital-personal-data-protection-rules-2025-gDOxUjMtQWa">MeitY’s official notices</a> for updates.</p></div>
          <div data-privacy-copy="hi" lang="hi" hidden><p>सहमति वापस लेने, डेटा देखने, सुधारने, पूरा करने, अपडेट करने या मिटाने, किसी को नामित करने या शिकायत के लिए <a href="mailto:support@mithilaheritage.in?subject=Privacy%20request">support@mithilaheritage.in</a> पर लिखें। संपर्क ईमेल या फ़ोन और ज़रूरत हो तो बुकिंग संदर्भ बताएं। हम पहचान की पुष्टि कर सकते हैं। हम शिकायत का जवाब जल्द से जल्द और 90 दिनों के भीतर देने का लक्ष्य रखते हैं। समाधान न मिलने पर, शिकायत प्रक्रिया उपलब्ध होने पर भारतीय डेटा संरक्षण बोर्ड से संपर्क करें।</p></div>
          <button type="button" className="site-privacy-link" data-privacy-language-toggle>View in Hindi</button>
        </div>
      </div>
    </section>}
    {type==='cancellation'&&<section className="policy-reservation-help" aria-labelledby="policy-manage-title"><CalendarClock size={27}/><div><p className="policy-kicker">AN EXISTING RESERVATION</p><h3 id="policy-manage-title">Manage your booking</h3><p>Message the hotel on WhatsApp with your booking reference, guest name and requested change. The team will review the policy attached to your reservation and confirm the next steps.</p><div><a className="policy-action" href={whatsappUrl(manageMessage({action:'a booking cancellation or change'}))} target="_blank" rel="noreferrer">Message the hotel <ArrowUpRight size={16}/></a><Link className="policy-action policy-action-outline" to="/manage">Reservation help <ArrowUpRight size={16}/></Link></div></div></section>}
    <footer className="policy-document-footer"><span>ALSO USEFUL</span>{Object.entries(documents).filter(([key])=>key!==type).map(([key,value])=><Link to={'/policies/'+key} key={key}>{value.nav}<ArrowUpRight size={16}/></Link>)}</footer>
   </article>
  </div>
  <section className="policy-return container"><span>Thoughtfully hosted. Personally cared for.</span><Link to="/rooms">Find your room <ArrowRight size={18}/></Link></section>
 </div>;
}
