// The slugs here must exactly match the `data-district` values baked into
// src/assets/karnataka-districts-map.svg — that's how map clicks and admin
// records line up. Names match the real site's district-panel headings
// (the SVG `title` attributes are kept in step with them, since the map labels use them).
export const KARNATAKA_DISTRICTS = [
  { slug: 'bidar', name: 'Bidar', kn: 'ಬೀದರ್' },
  { slug: 'yadgir', name: 'Yadgir', kn: 'ಯಾದಗಿರಿ' },
  { slug: 'kalaburagi', name: 'Kalaburagi', kn: 'ಕಲಬುರಗಿ' },
  { slug: 'belagavi', name: 'Belagavi', kn: 'ಬೆಳಗಾವಿ' },
  { slug: 'ballari', name: 'Ballari', kn: 'ಬಳ್ಳಾರಿ' },
  { slug: 'chikkaballapura', name: 'Chikkaballapura', kn: 'ಚಿಕ್ಕಬಳ್ಳಾಪುರ' },
  { slug: 'kolar', name: 'Kolar', kn: 'ಕೋಲಾರ' },
  { slug: 'chikkamangaluru', name: 'Chikkamangaluru', marketName: 'Chikkamagaluru', kn: 'ಚಿಕ್ಕಮಗಳೂರು' },
  { slug: 'hassan', name: 'Hassan', kn: 'ಹಾಸನ' },
  { slug: 'ramanagara', name: 'Bengaluru South (Ramanagara)', marketName: 'Bengaluru South (Ramanagara)', kn: 'ಬೆಂಗಳೂರು ದಕ್ಷಿಣ (ರಾಮನಗರ)' },
  { slug: 'bengaluru-rural', name: 'Bengaluru Rural', kn: 'ಬೆಂಗಳೂರು ಗ್ರಾಮಾಂತರ' },
  { slug: 'bengaluru-urban', name: 'Bengaluru Urban', kn: 'ಬೆಂಗಳೂರು ನಗರ' },
  { slug: 'mandya', name: 'Mandya', kn: 'ಮಂಡ್ಯ' },
  { slug: 'kodagu', name: 'Kodagu', kn: 'ಕೊಡಗು' },
  { slug: 'tumakuru', name: 'Tumakuru', kn: 'ತುಮಕೂರು' },
  { slug: 'raichur', name: 'Raichur', kn: 'ರಾಯಚೂರು' },
  { slug: 'koppal', name: 'Koppal', kn: 'ಕೊಪ್ಪಳ' },
  { slug: 'bagalkote', name: 'Bagalkote', kn: 'ಬಾಗಲಕೋಟೆ' },
  { slug: 'vijayapura', name: 'Vijayapura', kn: 'ವಿಜಯಪುರ' },
  { slug: 'haveri', name: 'Haveri', kn: 'ಹಾವೇರಿ' },
  { slug: 'gadag', name: 'Gadag', kn: 'ಗದಗ' },
  { slug: 'mysuru', name: 'Mysuru', kn: 'ಮೈಸೂರು' },
  { slug: 'chamarajanagara', name: 'Chamarajanagara', kn: 'ಚಾಮರಾಜನಗರ' },
  { slug: 'shivamogga', name: 'Shivamogga', kn: 'ಶಿವಮೊಗ್ಗ' },
  { slug: 'davangere', name: 'Davangere', kn: 'ದಾವಣಗೆರೆ' },
  { slug: 'chitradurga', name: 'Chitradurga', kn: 'ಚಿತ್ರದುರ್ಗ' },
  { slug: 'dakshina-kannada', name: 'Dakshina Kannada', kn: 'ದಕ್ಷಿಣ ಕನ್ನಡ' },
  { slug: 'udupi', name: 'Udupi', kn: 'ಉಡುಪಿ' },
  { slug: 'uttara-kannada', name: 'Uttara Kannada', kn: 'ಉತ್ತರ ಕನ್ನಡ' },
  { slug: 'dharwad', name: 'Dharwad', kn: 'ಧಾರವಾಡ' },
]

// Display name of a district in the active language (falls back to English).
export function districtName(district, language) {
  return (language === 'kn' && district.kn) || district.name
}
