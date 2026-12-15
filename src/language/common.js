// Site-wide chrome: header nav, RTI dropdown, footer, language toggle,
// and other strings that appear on every page rather than belonging to
// one section. Page/section-specific content lives in its own file next
// to this one (e.g. home.js).
export const common = {
  nav: {
    home: { en: "Home", kn: "ಮುಖಪುಟ" },
    aboutUs: { en: "About Us", kn: "ನಮ್ಮ ಬಗ್ಗೆ" },
    exporterCorner: { en: "Exporter Corner", kn: "ರಫ್ತುದಾರರ ಅಂಕಣ" },
    geographicalIndications: {
      en: "Geographical Indications",
      kn: "ಭೌಗೋಳಿಕ ಸೂಚನೆಗಳು",
    },
    downloads: { en: "Downloads", kn: "ಡೌನ್‌ಲೋಡ್‌ಗಳು" },
    events: { en: "Events", kn: "ಕಾರ್ಯಕ್ರಮಗಳು" },
    gallery: { en: "Gallery", kn: "ಗ್ಯಾಲರಿ" },
    contact: { en: "Contact Us", kn: "ಸಂಪರ್ಕಿಸಿ" },
    rti: { en: "RTI", kn: "ಮಾಹಿತಿ ಹಕ್ಕು" },
    dgcis: { en: "DGCIS", kn: "DGCIS" },
    kalaloka: { en: "Kalaloka", kn: "ಕಲಾಲೋಕ" },
  },
  language: {
    english: { en: "English", kn: "English" },
    kannada: { en: "Kannada", kn: "ಕನ್ನಡ" },
  },
  header: {
    skipToContent: { en: "Skip to content", kn: "ವಿಷಯಕ್ಕೆ ತೆರಳಿ" },
    orgName: {
      en: "Visvesvaraya Trade Promotion Centre (VTPC)",
      kn: "ವಿಶ್ವೇಶ್ವರಯ್ಯ ವ್ಯಾಪಾರ ಉತ್ತೇಜನ ಕೇಂದ್ರ (VTPC)",
    },
    orgTitle: {
      en: "Visvesvaraya Trade Promotion Centre",
      kn: "ವಿಶ್ವೇಶ್ವರಯ್ಯ ವ್ಯಾಪಾರ ಉತ್ತೇಜನ ಕೇಂದ್ರ",
    },
    openMenu: { en: "Open menu", kn: "ಮೆನು ತೆರೆಯಿರಿ" },
    closeMenu: { en: "Close menu", kn: "ಮೆನು ಮುಚ್ಚಿರಿ" },
  },
  rti: {
    login: { en: "RTI Login", kn: "ಮಾಹಿತಿ ಹಕ್ಕು ಲಾಗಿನ್" },
    manual: { en: "RTI Manual", kn: "ಮಾಹಿತಿ ಹಕ್ಕು ಕೈಪಿಡಿ" },
    online: { en: "Online RTI", kn: "ಆನ್‌ಲೈನ್ ಮಾಹಿತಿ ಹಕ್ಕು" },
    section4_1A: { en: "4(1) A", kn: "4(1) ಎ" },
    section4_1B: { en: "4(1) B", kn: "4(1) ಬಿ" },
    pioNotification: {
      en: "Public Information Officer Notification 26 (3) B",
      kn: "ಸಾರ್ವಜನಿಕ ಮಾಹಿತಿ ಅಧಿಕಾರಿ ಅಧಿಸೂಚನೆ 26 (3) ಬಿ",
    },
  },
  footer: {
    followUs: { en: "Follow us", kn: "ನಮ್ಮನ್ನು ಅನುಸರಿಸಿ" },
    copyright: {
      en: "Visvesvaraya Trade Promotion Centre, Government of Karnataka.",
      kn: "ವಿಶ್ವೇಶ್ವರಯ್ಯ ವ್ಯಾಪಾರ ಉತ್ತೇಜನ ಕೇಂದ್ರ, ಕರ್ನಾಟಕ ಸರ್ಕಾರ.",
    },
    newsletter: {
      heading: {
        en: "Subscribe to our Newsletter!",
        kn: "ನಮ್ಮ ಸುದ್ದಿಪತ್ರಕ್ಕೆ ಚಂದಾದಾರರಾಗಿ!",
      },
      description: {
        en: "Sign up for regular updates",
        kn: "ನಿಯಮಿತ ನವೀಕರಣಗಳಿಗಾಗಿ ಸೈನ್ ಅಪ್ ಮಾಡಿ",
      },
      placeholder: {
        en: "Enter your email address",
        kn: "ನಿಮ್ಮ ಇಮೇಲ್ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ",
      },
      submit: { en: "Subscribe", kn: "ಚಂದಾದಾರರಾಗಿ" },
      submitting: { en: "Submitting…", kn: "ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ…" },
      success: {
        en: "Thanks for subscribing!",
        kn: "ಚಂದಾದಾರರಾದ್ದಕ್ಕೆ ಧನ್ಯವಾದಗಳು!",
      },
      error: {
        en: "Could not subscribe. Please try again.",
        kn: "ಚಂದಾದಾರರಾಗಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      },
    },
    officeAddress: { en: "Office Address", kn: "ಕಚೇರಿ ವಿಳಾಸ" },
    websitePages: { en: "Website Pages", kn: "ವೆಬ್‌ಸೈಟ್ ಪುಟಗಳು" },
    websitePolicies: { en: "Website Policies", kn: "ವೆಬ್‌ಸೈಟ್ ನೀತಿಗಳು" },
    downloadGuide: {
      en: "Download Exporters Guide",
      kn: "ರಫ್ತುದಾರರ ಮಾರ್ಗದರ್ಶಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
    },
    visitors: { en: "Visitors", kn: "ಭೇಟಿಗಾರರು" },
    lastUpdated: { en: "Last updated", kn: "ಕೊನೆಯದಾಗಿ ನವೀಕರಿಸಲಾಗಿದೆ" },
    disclaimer: {
      en: "Please note that this page also provides links to the websites / web pages of Govt. Ministries/Departments/Organisations. The content of these websites are owned by the respective organisations and they may be contacted for any further information or suggestion.",
      kn: "ಈ ಪುಟವು ಸರ್ಕಾರಿ ಸಚಿವಾಲಯಗಳು/ಇಲಾಖೆಗಳು/ಸಂಸ್ಥೆಗಳ ವೆಬ್‌ಸೈಟ್‌ಗಳು/ವೆಬ್ ಪುಟಗಳಿಗೆ ಲಿಂಕ್‌ಗಳನ್ನು ಸಹ ಒದಗಿಸುತ್ತದೆ ಎಂಬುದನ್ನು ದಯವಿಟ್ಟು ಗಮನಿಸಿ. ಈ ವೆಬ್‌ಸೈಟ್‌ಗಳ ವಿಷಯವು ಆಯಾ ಸಂಸ್ಥೆಗಳ ಒಡೆತನದಲ್ಲಿದೆ ಮತ್ತು ಹೆಚ್ಚಿನ ಮಾಹಿತಿ ಅಥವಾ ಸಲಹೆಗಾಗಿ ಅವರನ್ನು ಸಂಪರ್ಕಿಸಬಹುದು.",
    },
  },
  contactButton: { en: "Contact Us", kn: "ಸಂಪರ್ಕಿಸಿ" },
  contactModal: {
    title: { en: "Contact Us", kn: "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ" },
    subtitle: {
      en: "Send us your enquiry and our team will get back to you.",
      kn: "ನಿಮ್ಮ ವಿಚಾರಣೆಯನ್ನು ನಮಗೆ ಕಳುಹಿಸಿ, ನಮ್ಮ ತಂಡ ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸುತ್ತದೆ.",
    },
    name: { en: "Name", kn: "ಹೆಸರು" },
    email: { en: "Email", kn: "ಇಮೇಲ್" },
    phone: { en: "Phone", kn: "ಫೋನ್" },
    optional: { en: "optional", kn: "ಐಚ್ಛಿಕ" },
    enquiry: { en: "Your enquiry", kn: "ನಿಮ್ಮ ವಿಚಾರಣೆ" },
    namePlaceholder: { en: "Your full name", kn: "ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರು" },
    emailPlaceholder: { en: "you@example.com", kn: "you@example.com" },
    phonePlaceholder: { en: "+91 98765 43210", kn: "+91 98765 43210" },
    enquiryPlaceholder: {
      en: "How can we help you?",
      kn: "ನಾವು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?",
    },
    submit: { en: "Send enquiry", kn: "ವಿಚಾರಣೆ ಕಳುಹಿಸಿ" },
    submitting: { en: "Sending…", kn: "ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ…" },
    successTitle: { en: "Thank you!", kn: "ಧನ್ಯವಾದಗಳು!" },
    successBody: {
      en: "Your enquiry has been received. Our team will contact you shortly.",
      kn: "ನಿಮ್ಮ ವಿಚಾರಣೆ ಸ್ವೀಕರಿಸಲಾಗಿದೆ. ನಮ್ಮ ತಂಡ ಶೀಘ್ರದಲ್ಲೇ ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸುತ್ತದೆ.",
    },
    close: { en: "Close", kn: "ಮುಚ್ಚಿ" },
    error: {
      en: "Something went wrong. Please try again.",
      kn: "ಏನೋ ತಪ್ಪಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    },
    invalidEmail: {
      en: "Please enter a valid email address.",
      kn: "ದಯವಿಟ್ಟು ಮಾನ್ಯ ಇಮೇಲ್ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ.",
    },
    invalidPhone: {
      en: "Please enter a valid phone number.",
      kn: "ದಯವಿಟ್ಟು ಮಾನ್ಯ ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.",
    },
    required: { en: "This field is required.", kn: "ಈ ಕ್ಷೇತ್ರ ಕಡ್ಡಾಯ." },
  },
  notFound: {
    title: { en: "Page not found", kn: "ಪುಟ ಕಂಡುಬಂದಿಲ್ಲ" },
    body: {
      en: "The page you're looking for doesn't exist.",
      kn: "ನೀವು ಹುಡುಕುತ್ತಿರುವ ಪುಟ ಅಸ್ತಿತ್ವದಲ್ಲಿಲ್ಲ.",
    },
  },
  errorBoundary: {
    en: "Something went wrong. Please refresh the page.",
    kn: "ಏನೋ ತಪ್ಪಾಗಿದೆ. ದಯವಿಟ್ಟು ಪುಟವನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡಿ.",
  },
};
