import React from 'react';
import { Page, Feature, Scheme, Complaint, DevelopmentWork, Facility, ChatMessage, QnaPair, VoterQnaPair, ShowcaseSlide, FeedbackEntry, Testimonial, User } from './types';

// SVG Icons (Heroicons)
const DocumentTextIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m.75 12l3 3m0 0l3-3m-3 3v-6m-1.5-9H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>
);
const WrenchScrewdriverIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.73-.664 1.193-.816M11.42 15.17L4.873 21.727c-.243.243-.584.379-.938.379-3.411 0-6.183-2.772-6.183-6.183 0-.354.136-.695.379-.938l7.466-7.466M11.42 15.17L15.17 11.42" /></svg>
);
const BuildingStorefrontIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5A2.25 2.25 0 0011.25 11.25H4.5A2.25 2.25 0 002.25 13.5V21M3 7.5l6.75 6.75L16.5 7.5" /></svg>
);
const MapPinIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>
);
const NewspaperIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 18V6.375c0-.621.504-1.125 1.125-1.125H9" /></svg>
);
const MegaphoneIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 18V6.375c0-.621.504-1.125 1.125-1.125H9" /></svg>
);
const PhoneIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>
);
const ChatBubbleLeftRightIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193l-2.712.448c-.897.148-1.785-.22-2.433-.872M7.5 8.511c-.884.284-1.5 1.128-1.5 2.097v4.286c0 1.136.847 2.1 1.98 2.193l2.712.448c.897.148 1.785-.22 2.433-.872m0 0a3.182 3.182 0 01-3.182 3.182H9.75a1.125 1.125 0 01-1.125-1.125v-4.5a1.125 1.125 0 011.125-1.125h3.75a3.182 3.182 0 013.182 3.182z" /></svg>
);
const BuildingLibraryIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" /></svg>
);
const LightBulbIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.311a6.01 6.01 0 00-3.75 0M3.75 12h16.5M12 3.75h.008v.008H12V3.75z" /></svg>
);
const UserPlusIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M19 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zM4 19.235v-.11a6.375 6.375 0 0112.75 0v.109A12.318 12.318 0 0110.374 21c-2.331 0-4.512-.645-6.374-1.766z" /></svg>
);
const HeartIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" /></svg>
);
const ExclamationTriangleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" /></svg>
);
const ChatBubbleBottomCenterTextIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" /></svg>
);
export const UserCircleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
);
export const GlobeAltIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 21l5.25-11.625M21 10.5h-4.25m-5.25 0s-1.125 0-1.125 1.125v2.25c0 1.125 1.125 1.125 1.125 1.125m-6.75-4.125a1.125 1.125 0 01-1.125-1.125V6.375c0-1.125 1.125-1.125 1.125-1.125m8.25 3.375c0-1.125-1.125-1.125-1.125-1.125m-1.5 1.5a1.125 1.125 0 01-1.125-1.125V6.375c0-1.125 1.125-1.125 1.125-1.125m6.75 1.125c0-1.125-1.125-1.125-1.125-1.125M3 10.5h4.25m.5 0a1.125 1.125 0 011.125 1.125v2.25c0 1.125-1.125 1.125-1.125 1.125M3.75 10.5a1.125 1.125 0 01-1.125-1.125V6.375c0-1.125 1.125-1.125 1.125-1.125" /></svg>
);
export const ChatBubbleLeftEllipsisIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5a.75.75 0 01.75.75v.01a.75.75 0 01-1.5 0v-.01a.75.75 0 01.75-.75zm-4.5 0a.75.75 0 01.75.75v.01a.75.75 0 01-1.5 0v-.01a.75.75 0 01.75-.75zm-4.5 0a.75.75 0 01.75.75v.01a.75.75 0 01-1.5 0v-.01a.75.75 0 01.75-.75z" /></svg>
);


export const FEATURES: Feature[] = [
  { id: 'complaint', title: { en: 'Complaint Registration', mr: 'तक्रार नोंदवा' }, description: { en: 'File issues like drainage, road, water.', mr: 'पाणी, रस्ते, ड्रेनेज समस्या नोंदवा.' }, icon: DocumentTextIcon },
  { id: 'development', title: { en: 'Development Works', mr: 'विकास कामे' }, description: { en: 'Browse current & completed works.', mr: 'चालू आणि पूर्ण झालेली कामे पहा.' }, icon: WrenchScrewdriverIcon },
  { id: 'booth', title: { en: 'Find My Booth', mr: 'माझे बूथ शोधा' }, description: { en: 'Find your voting booth details.', mr: 'तुमचे मतदान केंद्र तपशील शोधा.' }, icon: BuildingStorefrontIcon },
  { id: 'facilities', title: { en: 'Nearby Facilities', mr: 'जवळच्या सुविधा' }, description: { en: 'Locate schools, hospitals, etc.', mr: 'शाळा, रुग्णालये, इत्यादी शोधा.' }, icon: MapPinIcon },
  { id: 'schemes', title: { en: 'Government Schemes', mr: 'सरकारी योजना' }, description: { en: 'Info on welfare schemes.', mr: 'कल्याणकारी योजनांची माहिती.' }, icon: BuildingLibraryIcon },
  { id: 'ask_pravin_tidme', title: { en: 'Ask Pravin Tidme', mr: 'प्रवीण तिडमेंना विचारा' }, description: { en: 'Get answers directly from AI.', mr: 'थेट AI कडून उत्तरे मिळवा.' }, icon: LightBulbIcon },
  { id: 'about_pravin_tidme', title: { en: 'About Pravin Tidme', mr: 'प्रवीण तिडमेंबद्दल' }, description: { en: 'Biography, journey, and vision.', mr: 'जीवन परिचय, प्रवास आणि दूरदृष्टी.' }, icon: UserCircleIcon },
  { id: 'voter_guide', title: { en: 'New Voter Guide', mr: 'नवीन मतदार मार्गदर्शक' }, description: { en: 'Chatbot guide for new voters.', mr: 'नवीन मतदारांसाठी चॅटबॉट मार्गदर्शक.' }, icon: UserPlusIcon },
  { id: 'contact', title: { en: 'Contact Office', mr: 'कार्यालयाशी संपर्क' }, description: { en: 'Address, phone, and visiting hours.', mr: 'पत्ता, फोन आणि कार्यालयीन वेळ.' }, icon: PhoneIcon },
  { id: 'news', title: { en: 'News & Announcements', mr: 'बातम्या आणि घोषणा' }, description: { en: 'Get latest local updates and notices.', mr: 'नवीन स्थानिक अद्यतने मिळवा.' }, icon: NewspaperIcon },
  { id: 'events', title: { en: 'Events & Campaigns', mr: 'कार्यक्रम आणि मोहिम' }, description: { en: 'See upcoming events and rallies.', mr: 'आगामी कार्यक्रम आणि मोहिम पहा.' }, icon: MegaphoneIcon },
  { id: 'feedback', title: { en: 'Feedback', mr: 'अभिप्राय' }, description: { en: 'Submit your valuable feedback.', mr: 'तुमचा मौल्यवान अभिप्राय द्या.' }, icon: ChatBubbleLeftRightIcon },
  { id: 'testimonials', title: { en: 'Testimonials', mr: 'प्रशंसापत्रे' }, description: { en: 'Read citizen success stories.', mr: 'नागरिकांच्या यशोगाथा वाचा.' }, icon: HeartIcon },
];

// Fix: Replaced JSX.Element with React.ReactElement for consistency and to avoid potential JSX namespace issues.
export const BOTTOM_NAV_ITEMS: { id: Page; label: { en: string; mr: string }; icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactElement; }[] = [
  { id: 'complaint', label: { en: 'Complaint', mr: 'तक्रार' }, icon: ExclamationTriangleIcon },
  { id: 'voter_guide', label: { en: 'Voter Guide', mr: 'मतदार मार्गदर्शक' }, icon: ChatBubbleBottomCenterTextIcon },
  { id: 'contact', label: { en: 'Contact', mr: 'संपर्क' }, icon: PhoneIcon },
];

export const MOCK_USERS: User[] = [
    { name: 'Sachin Tendulkar', mobile: '+91 9876543210', ward: { en: 'Indira Nagar (Ward 15B)', mr: 'इंदिरा नगर (प्रभाग १५ब)' } },
    { name: 'Rohan Patil', mobile: '+91 9123456789', ward: { en: 'College Road', mr: 'कॉलेज रोड' } },
    { name: 'Priya Deshmukh', mobile: '+91 9988776655', ward: { en: 'Gangapur Road', mr: 'गंगापूर रोड' } },
];

export const MOCK_COMPLAINTS: Complaint[] = [
    { 
        id: 'C001', 
        username: 'Rohan Patil',
        category: { en: 'Water Supply', mr: 'पाणीपुरवठा' }, 
        description: 'Irregular water supply in Gangapur Road area.', 
        statusHistory: [
            { status: 'Resolved', date: '2024-07-17', details: { en: 'Water supply has been restored to normal levels.', mr: 'पाणीपुरवठा सामान्य पातळीवर पूर्ववत करण्यात आला आहे.' } },
            { status: 'In Progress', date: '2024-07-16', details: { en: 'A team has been dispatched to investigate the main pipeline.', mr: 'मुख्य पाइपलाइनची तपासणी करण्यासाठी एक टीम पाठवण्यात आली आहे.' } },
            { status: 'Pending', date: '2024-07-15', details: { en: 'Complaint successfully registered.', mr: 'तक्रार यशस्वीरित्या नोंदवली गेली.' } },
        ]
    },
    { 
        id: 'C002', 
        username: 'Priya Deshmukh',
        category: { en: 'Roads', mr: 'रस्ते' }, 
        description: 'Pothole issue near College Road signal.', 
        statusHistory: [
            { status: 'In Progress', date: '2024-07-21', details: { en: 'Repair work has been scheduled for this week.', mr: 'या आठवड्यात दुरुस्तीचे काम नियोजित आहे.' } },
            { status: 'Pending', date: '2024-07-20', details: { en: 'Complaint registered and assigned to the road maintenance department.', mr: 'तक्रार नोंदवून रस्ते देखभाल विभागाकडे सोपविण्यात आली आहे.' } },
        ]
    },
    { 
        id: 'C003', 
        username: 'Amit Joshi',
        category: { en: 'Waste Management', mr: 'कचरा व्यवस्थापन' }, 
        description: 'Garbage not collected for 3 days.', 
        statusHistory: [
            { status: 'Pending', date: '2024-07-22', details: { en: 'Complaint registered. A collection vehicle will be sent shortly.', mr: 'तक्रार नोंदवली. लवकरच एक संकलन वाहन पाठवले जाईल.' } },
        ]
    },
];

export const MOCK_DEV_WORKS: DevelopmentWork[] = [
    { id: 1, type: 'Ongoing', title: { en: 'New Garden Development', mr: 'नवीन उद्यान विकास' }, description: {en: 'Development of a new public garden in Indira Nagar with modern amenities.', mr: 'इंदिरा नगरमध्ये आधुनिक सोयीसुविधांसह नवीन सार्वजनिक उद्यानाचा विकास.'}, budget: '₹50 Lakh', timeline: {en: 'Jan 2024 - Dec 2024', mr: 'जानेवारी २०२४ - डिसेंबर २०२४'}, progress: 60, image: 'https://picsum.photos/400/200?random=1' },
    { id: 2, type: 'Completed', title: { en: 'Road Widening Project', mr: 'रस्ता रुंदीकरण प्रकल्प' }, description: {en: 'Widening of the main road from Trimbak Naka to Ashok Stambh for better traffic flow.', mr: 'उत्तम वाहतुकीसाठी त्र्यंबक नाका ते अशोक स्तंभ या मुख्य रस्त्याचे रुंदीकरण.'}, budget: '₹2 Crore', timeline: {en: 'Mar 2023 - Feb 2024', mr: 'मार्च २०२३ - फेब्रुवारी २०२४'}, progress: 100, image: 'https://picsum.photos/400/200?random=2' },
];

export const MOCK_FACILITIES: Facility[] = [
    { name: { en: 'Civil Hospital', mr: 'सिव्हिल हॉस्पिटल' }, type: 'hospital' },
    { name: { en: 'KTHM College', mr: 'केटीएचएम कॉलेज' }, type: 'school' },
    { name: { en: 'Sarkarwada Police Station', mr: 'सरकारवाडा पोलीस स्टेशन' }, type: 'police' },
    { name: { en: 'Nashik Municipal Corporation', mr: 'नाशिक महानगरपालिका' }, type: 'office' },
];

export const MOCK_FEEDBACK: FeedbackEntry[] = [
  { id: 1, name: 'Rohan Patil', rating: 5, comment: { en: 'Excellent app! Very useful for citizens.', mr: 'उत्तम अॅप! नागरिकांसाठी खूप उपयुक्त.' }, date: '2024-07-22', published: true },
  { id: 2, name: 'Priya Deshmukh', rating: 4, comment: { en: 'Good interface. The complaint tracking feature is great.', mr: 'चांगला इंटरफेस. तक्रार ट्रॅकिंग वैशिष्ट्य उत्तम आहे.' }, date: '2024-07-21', published: false },
  { id: 3, name: 'Amit Joshi', rating: 3, comment: { en: 'It is a good start, but needs more information on some schemes.', mr: 'ही एक चांगली सुरुवात आहे, परंतु काही योजनांवर अधिक माहिती आवश्यक आहे.' }, date: '2024-07-20', published: false },
];

export const MOCK_TESTIMONIALS: Testimonial[] = [
    {
        id: 1,
        name: 'Anjali Kulkarni',
        photo: 'https://picsum.photos/seed/anjali/100',
        quote: {
            en: "Thanks to Pravin Tidme's efforts, the water supply issue in our area was resolved within a week. We are very grateful for his quick action.",
            mr: "प्रवीण तिडमेंच्या प्रयत्नांमुळे आमच्या भागातील पाणीपुरवठ्याची समस्या एका आठवड्यात सुटली. त्यांच्या त्वरित कार्यवाहीबद्दल आम्ही त्यांचे खूप आभारी आहोत."
        },
        ward: { en: 'Indira Nagar', mr: 'इंदिरा नगर' }
    },
    {
        id: 2,
        name: 'Sameer Patil',
        photo: 'https://picsum.photos/seed/sameer/100',
        quote: {
            en: "The new street lights installed in our lane have made it much safer for everyone, especially women and children. A much-needed improvement!",
            mr: "आमच्या गल्लीत लावलेल्या नवीन पथदिव्यांमुळे सर्वांसाठी, विशेषतः महिला आणि मुलांसाठी, खूप सुरक्षित झाले आहे. ही एक अत्यंत आवश्यक सुधारणा होती!"
        },
        ward: { en: 'College Road Area', mr: 'कॉलेज रोड परिसर' }
    },
    {
        id: 3,
        name: 'Rekha Sharma',
        photo: 'https://picsum.photos/seed/rekha/100',
        quote: {
            en: "The guidance provided through the app for the 'Majhi Kanya Bhagyashree' scheme was very helpful. We successfully applied for our daughter.",
            mr: "'माझी कन्या भाग्यश्री' योजनेसाठी अॅपद्वारे मिळालेले मार्गदर्शन खूप उपयुक्त होते. आम्ही आमच्या मुलीसाठी यशस्वीरित्या अर्ज केला."
        },
        ward: { en: 'Gangapur Road', mr: 'गंगापूर रोड' }
    },
];

export const VOTER_GUIDE_QNA: VoterQnaPair[] = [
    {
        question: { en: "How to register to vote?", mr: "मतदार नोंदणी कशी करायची?" },
        answer: { en: "To register, visit 👉 https://voters.eci.gov.in or download the 'Voter Helpline' app. Fill out Form 6, provide your information, and submit.", mr: "मतदार नोंदणीसाठी 👉 https://voters.eci.gov.in या संकेतस्थळावर जा किंवा 'Voter Helpline' अॅप डाउनलोड करा. फॉर्म 6 भरून आपली माहिती द्या आणि सबमिट करा." },
        keywords: ["register", "how", "नोंदणी", "कशी"],
        isFollowUp: true,
        followUpQuestion: { en: "Great! First, can you please confirm if you are over 18 years old?", mr: "छान! कृपया तुमचं वय 18 वर्षांपेक्षा जास्त आहे का?" }
    },
    {
        question: { en: "What documents are required?", mr: "कोणते कागदपत्र लागतात?" },
        answer: { en: "Aadhaar card, proof of age (e.g., school certificate), and proof of address (electricity bill, ration card, etc.) are required.", mr: "आधार कार्ड, वयाचा पुरावा (उदा. शाळेचा दाखला), आणि पत्त्याचा पुरावा (वीज बिल, रेशन कार्ड, इत्यादी) आवश्यक आहेत." },
        keywords: ["documents", "document", "कागदपत्र"]
    },
    {
        question: { en: "What is the minimum age to vote?", mr: "मतदार होण्यासाठी वय किती असावे?" },
        answer: { en: "Any person who has completed 18 years of age on January 1st is eligible for voter registration.", mr: "1 जानेवारी रोजी 18 वर्षे पूर्ण झालेली व्यक्ती मतदार नोंदणीस पात्र असते." },
        keywords: ["age", "वय"]
    },
    {
        question: { en: "Is my name in the voter list?", mr: "मतदार यादीत माझं नाव आहे का?" },
        answer: { en: "You can search for your name on the electoral roll by visiting 👉 https://electoralsearch.eci.gov.in.", mr: "👉 https://electoralsearch.eci.gov.in या संकेतस्थळावर जाऊन आपले नाव शोधू शकता." },
        keywords: ["name", "list", "check", "नाव", "यादीत"]
    },
    {
        question: { en: "What to do if voter ID is lost?", mr: "मतदार ओळखपत्र हरवलं तर काय करायचं?" },
        answer: { en: "Apply for a replacement by filling out Form 8. This can be done online or at the local election office.", mr: "फॉर्म 8 भरून पुनर्प्राप्तीसाठी अर्ज करा. हे ऑनलाइन किंवा स्थानिक निवडणूक कार्यालयात करता येते." },
        keywords: ["lost", "id", "हरवलं", "ओळखपत्र"]
    },
    {
        question: { en: "How to find the polling station?", mr: "मतदान केंद्र कसं शोधायचं?" },
        answer: { en: "In the 'Find My Booth' section of the app, enter your ward number or address, and the center will be displayed.", mr: "\"माझे बूथ शोधा\" या अॅपमधील विभागात आपला वार्ड क्रमांक किंवा पत्ता टाका, तेथे केंद्र दिसेल." },
        keywords: ["booth", "polling", "station", "केंद्र", "मतदान"]
    },
    {
        question: { en: "When is the next election?", mr: "पुढील निवडणूक कधी आहे?" },
        answer: { en: "Specific election dates can change. For the most current information, please visit the official Election Commission of India website at 👉 https://eci.gov.in or contact the local election office.", mr: "निवडणुकीच्या तारखा बदलू शकतात. सर्वात अद्ययावत माहितीसाठी, कृपया भारतीय निवडणूक आयोगाच्या अधिकृत वेबसाइट 👉 https://eci.gov.in ला भेट द्या किंवा स्थानिक निवडणूक कार्यालयाशी संपर्क साधा." },
        keywords: ["election", "date", "when", "next", "निवडणूक", "तारीख", "कधी"]
    },
    {
        question: { en: "What are the details/timings for my polling station?", mr: "माझ्या मतदान केंद्राचे तपशील/वेळ काय आहे?" },
        answer: { en: "Polling station timings are typically from 7 AM to 6 PM, but this can vary. For exact details like timings and facilities at your specific station, it's best to check your voter slip or contact the local election office.", mr: "मतदान केंद्राची वेळ साधारणपणे सकाळी ७ ते संध्याकाळी ६ पर्यंत असते, पण यात बदल होऊ शकतो. तुमच्या विशिष्ट केंद्राच्या अचूक तपशिलासाठी, तुमची मतदार स्लिप तपासणे किंवा स्थानिक निवडणूक कार्यालयाशी संपर्क साधणे उत्तम." },
        keywords: ["timing", "timings", "details", "open", "close", "वेळ", "तपशील"]
    },
    {
        question: { en: "Online vs. offline registration?", mr: "ऑनलाईन आणि ऑफलाईन नोंदणी यात फरक काय?" },
        answer: { en: "Online registration is easy—it can be done via the NVSP website or app. For offline, you need to submit the form at the local election office.", mr: "ऑनलाईन नोंदणी सोपी आहे — ती NVSP वेबसाइट किंवा अॅपद्वारे करता येते. ऑफलाईनसाठी स्थानिक निवडणूक कार्यालयात फॉर्म सबमिट करावा लागतो." },
        keywords: ["online", "offline", "difference", "फरक"]
    },
    {
        question: { en: "What is an EPIC number?", mr: "EPIC क्रमांक म्हणजे काय?" },
        answer: { en: "EPIC (Elector Photo Identity Card) is the number on your voter ID card—it's important for identification.", mr: "EPIC (Elector Photo Identity Card) म्हणजे तुमच्या मतदार ओळखपत्रावरील क्रमांक — तो ओळखीसाठी महत्त्वाचा असतो." },
        keywords: ["epic", "number", "क्रमांक"]
    },
    {
        question: { en: "How to register if I moved to another city?", mr: "मी दुसऱ्या शहरात राहतो, तर मतदार नोंदणी कशी करायची?" },
        answer: { en: "Fill out Form 6, select 'Change of Address', and upload the proofs to register your new address.", mr: "नवीन पत्ता नोंदवण्यासाठी फॉर्म 6 भरून “Change of Address” निवडा आणि पुरावे अपलोड करा." },
        keywords: ["move", "city", "address", "change", "शहर", "पत्ता"]
    },
];


export const PRAVIN_TIDME_QNA: QnaPair[] = [
    {
        question: { en: "What development works are in progress?", mr: "विकास कामे कोणती सुरु आहेत?" },
        answer: { en: "Currently, road repairs, water line work, and a cleanliness drive are in progress.", mr: "सध्या रस्ते दुरुस्ती, पाण्याच्या लाईनचे काम आणि स्वच्छता मोहीम सुरु आहे." },
        keywords: ["vikas", "kame", "works", "development", "काम", "विकास"]
    },
    {
        question: { en: "How to do new voter registration?", mr: "नवीन मतदार नोंदणी कशी करायची?" },
        answer: { en: "All information is available in the 'New Voter Guide' section. The form and process are given there.", mr: "\"नवीन मतदार मार्गदर्शक\" या विभागात सर्व माहिती उपलब्ध आहे. तिथे फॉर्म आणि प्रक्रिया दिली आहे." },
        keywords: ["voter", "registration", "matdar", "nondani", "मतदार", "नोंदणी"]
    },
    {
        question: { en: "How to register a complaint?", mr: "तक्रार कशी नोंदवायची?" },
        answer: { en: "Go to the 'Register Complaint' section, fill in the required information, and submit.", mr: "\"तक्रार नोंदवा\" या विभागात जा, आवश्यक माहिती भरा आणि सबमिट करा." },
        keywords: ["complaint", "takarar", "तक्रार"]
    },
    {
        question: { en: "What is the office contact number?", mr: "कार्यालयाचा संपर्क क्रमांक काय आहे?" },
        answer: { en: "Our office contact number is 9876543210 and email: info@pravintidme.in", mr: "आमचा कार्यालयाचा संपर्क क्रमांक आहे ९८७६५४३२१० आणि ई-मेल: info@pravintidme.in" },
        keywords: ["contact", "number", "phone", "email", "sampark", "क्रमांक", "संपर्क"]
    },
    {
        question: { en: "When is the next event?", mr: "पुढील कार्यक्रम केव्हा आहे?" },
        answer: { en: "There is a cleanliness drive and tree plantation program this Sunday.", mr: "येत्या रविवारी स्वच्छता अभियान आणि वृक्षारोपण कार्यक्रम आहे." },
        keywords: ["event", "program", "karyakram", "कार्यक्रम", "अभियान"]
    },
    {
        question: { en: "What government schemes are available?", mr: "सरकारी योजना कोणत्या उपलब्ध आहेत?" },
        answer: { en: "Schemes like Pradhan Mantri Awas Yojana, Jal Jeevan Mission, Swachh Bharat Mission, Women Entrepreneurship Scheme, etc., are available.", mr: "प्रधानमंत्री आवास योजना, जल जीवन मिशन, स्वच्छ भारत मिशन, महिला उद्योजक योजना इत्यादी योजना उपलब्ध आहेत." },
        keywords: ["schemes", "government", "yojana", "sarkari", "योजना"]
    },
    {
        question: { en: "What is the address of Corporator Pravin Tidme?", mr: "नगरसेवक प्रवीण तिडमे यांचा पत्ता काय आहे?" },
        answer: { en: "Office Address — Pravin Tidme Office, Shivsena Branch, Wadala East, Mumbai.", mr: "कार्यालयाचा पत्ता — प्रवीण तिडमे कार्यालय, शिवसेना शाखा, वडाळा पूर्व, मुंबई." },
        keywords: ["address", "patta", "पत्ता"]
    },
    {
        question: { en: "How to give citizen feedback?", mr: "नागरिकांचा अभिप्राय कसा द्यावा?" },
        answer: { en: "Submit your feedback in the 'Feedback and Polls' section.", mr: "\"अभिप्राय आणि मतदान\" या विभागात आपला अभिप्राय सबमिट करा." },
        keywords: ["feedback", "abhipray", "अभिप्राय"]
    },
    {
        question: { en: "How to find nearby facilities?", mr: "जवळच्या सुविधा कशा शोधायच्या?" },
        answer: { en: "Select your location in the 'Nearby Facilities' section and see the facilities.", mr: "\"जवळच्या सुविधा\" या विभागात आपले स्थान निवडा आणि सुविधा पाहा." },
        keywords: ["facilities", "suvidha", "सुविधा"]
    },
    {
        question: { en: "Where can I see the news?", mr: "बातम्या कुठे पाहू शकतो?" },
        answer: { en: "You can see all the latest news in the 'News and Announcements' section.", mr: "\"बातम्या आणि घोषणा\" या विभागात सर्व ताज्या बातम्या पाहू शकता." },
        keywords: ["news", "batmya", "बातम्या", "न्यूज"]
    },
];


export const LANG_RESOURCES = {
    appTitle: { en: 'Aapla Nagarsevak', mr: 'आपला नगरसेवक' },
    pravinTidme: { en: 'Shri. Pravin Tidme', mr: 'श्री. प्रवीण तिडमे' },
    enter: { en: 'Enter', mr: 'प्रवेश' },
    home: { en: 'Home', mr: 'मुख्यपृष्ठ' },
    back: { en: 'Back', mr: 'मागे' },
    submit: { en: 'Submit', mr: 'सादर करा' },
};

export const SHOWCASE_SLIDES: ShowcaseSlide[] = [
    {
        background: 'https://picsum.photos/seed/slide1/600/800',
        headline: { en: 'Solve problems in 24 hours', mr: '२४ तासांत समस्या सोडवा' },
        tagline: { en: 'Your trust, our responsibility.', mr: 'तुमचा विश्वास, आमची जबाबदारी.' }
    },
    {
        background: 'https://picsum.photos/seed/slide2/600/800',
        headline: { en: 'Progress on every road', mr: 'प्रत्येक रस्त्यावर प्रगती' },
        tagline: { en: 'Change in every alley.', mr: 'प्रत्येक गल्लीमध्ये बदल.' }
    },
    {
        background: 'https://picsum.photos/seed/slide3/600/800',
        headline: { en: 'Safety and self-reliance for women', mr: 'महिलांसाठी सुरक्षितता आणि स्वावलंबन' },
        tagline: { en: 'This is our commitment.', mr: 'हीच वचनबद्धता.' }
    },
    {
        background: 'https://picsum.photos/seed/slide4/600/800',
        headline: { en: 'Employment in the hands of the youth', mr: 'तरुणांच्या हातात रोजगार' },
        tagline: { en: 'A bright future for Nashik.', mr: 'नाशिकच्या भविष्यात उज्वल उद्या.' }
    },
    {
        background: 'https://picsum.photos/seed/slide5/600/800',
        headline: { en: 'Clean Nashik, Healthy Nashik', mr: 'स्वच्छ नाशिक, निरोगी नाशिक' },
        tagline: { en: 'Our city, our responsibility.', mr: 'आपलं शहर, आपली जबाबदारी.' }
    },
    {
        background: 'https://picsum.photos/seed/slide6/600/800',
        headline: { en: 'With you, at every step', mr: 'तुमच्यासोबत, प्रत्येक पावलावर' },
        tagline: { en: '', mr: '' }
    },
    {
        background: 'https://picsum.photos/seed/slide7/600/800',
        headline: { en: 'Let\'s move forward, with Nashik on the path of progress!', mr: 'पुढे चला, प्रगतीच्या वाटेवर नाशिकसोबत!' },
        tagline: { en: 'Click to continue', mr: 'पुढे जाण्यासाठी क्लिक करा' }
    },
];
