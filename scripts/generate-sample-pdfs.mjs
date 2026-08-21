import fs from 'fs';
import path from 'path';

const outDir = path.resolve('public/documents');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

function createMinimalPdf(title, subtitle, contentLines) {
  // Construct a clean, compliant PDF 1.4 document with text streams
  const lines = [
    `BT`,
    `/F1 18 Tf`,
    `50 750 Td`,
    `(${escapePdfText(title)}) Tj`,
    `/F1 12 Tf`,
    `0 -30 Td`,
    `(${escapePdfText(subtitle)}) Tj`,
    `/F1 10 Tf`,
    `0 -25 Td`,
    `(${escapePdfText('----------------------------------------------------------------------------------------------------')}) Tj`,
  ];

  let yOffset = 0;
  for (const line of contentLines) {
    lines.push(`0 -20 Td`);
    lines.push(`(${escapePdfText(line)}) Tj`);
  }
  lines.push(`ET`);

  const streamContent = lines.join('\n');
  const streamLength = Buffer.byteLength(streamContent, 'utf-8');

  const pdf = `%PDF-1.4
1 0 obj
<<
  /Type /Catalog
  /Pages 2 0 R
>>
endobj
2 0 obj
<<
  /Type /Pages
  /Kids [3 0 R]
  /Count 1
>>
endobj
3 0 obj
<<
  /Type /Page
  /Parent 2 0 R
  /MediaBox [0 0 595 842]
  /Contents 4 0 R
  /Resources <<
    /Font <<
      /F1 <<
        /Type /Font
        /Subtype /Type1
        /BaseFont /Helvetica
      >>
    >>
  >>
>>
endobj
4 0 obj
<<
  /Length ${streamLength}
>>
stream
${streamContent}
endstream
endobj
xref
0 5
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000282 00000 n 
trailer
<<
  /Size 5
  /Root 1 0 R
>>
startxref
${400 + streamLength}
%%EOF`;

  return pdf;
}

function escapePdfText(str) {
  return str.replace(/[\(\)\\]/g, (m) => '\\' + m);
}

const docs = [
  {
    fileName: 'udostoverenie-mk-1307.pdf',
    title: 'REPUBLIC OF BULGARIA - MINISTRY OF CULTURE',
    subtitle: 'Official Certificate of Registration No. 1307 - CC Zora-1912 Chernevo',
    lines: [
      'National Public Register of Community Centers (Chitalishta)',
      'Entity Name: Narodno Chitalishte "Zora-1912"',
      'Location: Village of Chernevo, Suvorovo Municipality, Varna District',
      'Registration Number: 1307 / Year of Foundation: 1912',
      'Legal Status: Non-profit Public Benefit Cultural Organization',
      'Management: Community Board & Certified Assembly Mandates',
      'Issued by: Ministry of Culture, Sofia, Bulgaria',
    ]
  },
  {
    fileName: 'ustav-chitalishte-zora-1912.pdf',
    title: 'STATUTE OF CHITALISHTE ZORA-1912 CHERNEVO',
    subtitle: 'Adopted by the General Assembly - Suvorovo Municipality',
    lines: [
      'Chapter I: General Principles, Historic Identity and Heritage Symbols',
      'Chapter II: Cultural, Educational and Folklore Preservation Objectives',
      'Chapter III: Membership Rights, Obligations and Community Registry',
      'Chapter IV: Governance: General Assembly, Board of Trustees, President, Secretary',
      'Chapter V: Financial Management, Property and Public Reporting',
      'Chernevo, Varna District, Republic of Bulgaria',
    ]
  },
  {
    fileName: 'godishen-otchet-2024.pdf',
    title: 'ANNUAL CULTURAL & CREATIVE REPORT 2024',
    subtitle: 'National Community Center "Zora-1912" - Village of Chernevo',
    lines: [
      '1. Overview of 5 Active Folklore and Theatre Ensembles (60+ Performers)',
      '2. Annual Preservation of 11 Authentic Chernevo Village Customs',
      '3. Library and Reading Room Statistics & Regional Archives',
      '4. Ethnographic Museum Collection Maintenance (Founded 1969)',
      '5. Participation in Regional and National Folklore Festivals',
      'Chernevo, Suvorovo Municipality',
    ]
  },
  {
    fileName: 'finansov-otchet-2024.pdf',
    title: 'ANNUAL FINANCIAL STATEMENT & BALANCE SHEET 2024',
    subtitle: 'Fiscal Transparency & Accountability - CC Zora-1912 Chernevo',
    lines: [
      '1. State Cultural Subsidy Allocation and Execution',
      '2. Own Income: Membership Fees, Donations, Stage Rentals',
      '3. Expenditures: Rehearsals, Traditional Costumes, Utilities and Heating',
      '4. Audit Commission Inspection Report and Approval',
      'Adopted by the General Assembly of CC Zora-1912',
    ]
  },
  {
    fileName: 'plan-programa-2025.pdf',
    title: 'CULTURAL CALENDAR & ACTIVITY PROGRAM 2025',
    subtitle: 'National Community Center "Zora-1912" - Village of Chernevo',
    lines: [
      '1. Village Customs: Vasilovden Na Alaya, Babinden, Trifon Zarezan, etc.',
      '2. Rehearsal Schedules for Choirs, Dance Troupes and Carolers',
      '3. Youth Educational Workshops and Summer Reading Club',
      '4. Community Center Stage & 250-Seat Auditorium Cultural Events',
      'Chernevo, Varna District',
    ]
  },
];

for (const d of docs) {
  const content = createMinimalPdf(d.title, d.subtitle, d.lines);
  fs.writeFileSync(path.join(outDir, d.fileName), content);
  console.log(`Generated ${d.fileName}`);
}
