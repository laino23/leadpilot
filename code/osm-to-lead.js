// n8n Code node ("Run Once for All Items")
// Converte la risposta Overpass (OpenStreetMap) in lead grezzi.
const city = $('Config').first().json.citta;
const els = $input.first().json.elements || [];
const IT = {
  mechanical_engineering: 'meccanica', machine_shop: 'meccanica', metal_construction: 'meccanica',
  logistics: 'logistica', warehouse: 'logistica', food: 'alimentare', food_industry: 'alimentare',
  ceramics: 'ceramica', tiles: 'ceramica', packaging: 'packaging', factory: 'manifattura',
  manufacture: 'manifattura', car_repair: 'automotive', automotive: 'automotive',
};
const sectorOf = t => {
  const raw = t.industrial || t.craft || t.office || t.shop || t.amenity || t.company || '';
  return IT[raw] || raw.replace(/_/g, ' ');
};
const out = [];
for (const e of els) {
  const t = e.tags || {};
  const company = t.name || t.operator || t.brand;
  if (!company) continue;
  const website = t.website || t['contact:website'] || '';
  const email = t.email || t['contact:email'] || '';
  const phone = t.phone || t['contact:phone'] || '';
  if (!website && !email && !phone) continue; // senza contatti non serve
  out.push({ json: {
    company,
    city: t['addr:city'] || city,
    sector: sectorOf(t),
    website, email, phone,
    hiring: '',
    source: `OSM ${e.type}/${e.id}`,
  }});
}
return out;
