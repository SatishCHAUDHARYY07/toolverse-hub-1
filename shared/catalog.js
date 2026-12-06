export const TOOL_CATEGORIES = [
  {
    id: 'calculator',
    label: 'Calculator Tools',
    shortLabel: 'Calculators',
    description:
      'Accurate financial, tax, date, and everyday math calculators with instant breakdowns and schedules.',
    accent: 'indigo',
  },
  {
    id: 'pdf',
    label: 'PDF Tools',
    shortLabel: 'PDF Tools',
    description:
      'Merge, split, and convert PDF documents securely in your browser or via our fast document API.',
    accent: 'rose',
  },
  {
    id: 'image',
    label: 'Image Tools',
    shortLabel: 'Image Tools',
    description:
      'Compress, resize, and convert images without sacrificing visual clarity or privacy.',
    accent: 'emerald',
  },
  {
    id: 'text',
    label: 'Text Tools',
    shortLabel: 'Text Tools',
    description:
      'Analyze word counts, reading time, and transform text casing instantly for writers and developers.',
    accent: 'amber',
  },
];

export const TOOLS_CATALOG = [
  // 1-6: Calculator Tools
  {
    slug: 'emi-calculator',
    name: 'EMI Calculator',
    category: 'calculator',
    categoryLabel: 'Calculator Tools',
    shortDesc: 'Calculate monthly loan EMI, total interest payable, and full amortization breakdown.',
    longDesc:
      'Plan your home, car, or personal loan repayments accurately. Enter your principal loan amount, annual interest rate, and tenure to view your exact Equated Monthly Installment (EMI), interest-to-principal ratio, and year-by-year schedule.',
    icon: 'Calculator',
    popular: true,
    initialUses: 4820,
    keywords: ['emi', 'loan', 'monthly installment', 'home loan', 'car loan', 'interest'],
    howToUse: [
      'Enter the total loan principal amount you plan to borrow.',
      'Adjust the annual rate of interest (%) using the input box or slider.',
      'Select the loan tenure in years or months to calculate your monthly EMI.',
      'Review the principal vs. interest chart and annual amortization table.',
    ],
    faqs: [
      {
        q: 'How is EMI calculated?',
        a: 'EMI is calculated using the reducing-balance formula: EMI = [P x R x (1+R)^N] / [(1+R)^N - 1], where P is principal, R is monthly interest rate, and N is the number of monthly installments.',
      },
      {
        q: 'Does a longer tenure reduce my EMI?',
        a: 'Yes, increasing the tenure lowers your monthly EMI obligation, though it increases the total interest paid over the life of the loan.',
      },
      {
        q: 'Can I use this for home, auto, and personal loans?',
        a: 'Yes. The reducing-balance EMI formula applies equally to fixed-rate home loans, car loans, education loans, and personal loans.',
      },
    ],
  },
  {
    slug: 'sip-calculator',
    name: 'SIP Calculator',
    category: 'calculator',
    categoryLabel: 'Calculator Tools',
    shortDesc: 'Estimate mutual fund wealth creation from monthly Systematic Investment Plans.',
    longDesc:
      'Project the future value of your disciplined monthly investments. Compare your total invested capital against estimated compound returns over your chosen investment horizon.',
    icon: 'TrendingUp',
    popular: true,
    initialUses: 4190,
    keywords: ['sip', 'mutual fund', 'investment', 'compounding', 'wealth', 'returns'],
    howToUse: [
      'Input your monthly SIP contribution amount.',
      'Set your expected annual rate of return (%) based on historical benchmarks.',
      'Choose your investment duration in years.',
      'Inspect total invested amount, wealth gained, and projected maturity corpus.',
    ],
    faqs: [
      {
        q: 'How does SIP compounding work?',
        a: 'Each monthly installment compounds over the remaining months of your tenure, meaning early contributions earn returns on both principal and previously accumulated gains.',
      },
      {
        q: 'Are SIP returns guaranteed?',
        a: 'No. Mutual fund returns depend on market performance. The calculator projects estimates based on your assumed annual return rate.',
      },
    ],
  },
  {
    slug: 'gst-calculator',
    name: 'GST Calculator',
    category: 'calculator',
    categoryLabel: 'Calculator Tools',
    shortDesc: 'Instantly compute GST-exclusive and GST-inclusive prices with CGST/SGST split.',
    longDesc:
      'Simplify invoicing and tax compliance by calculating Goods and Services Tax across standard slabs (5%, 12%, 18%, 28%, or custom rates) with automatic CGST and SGST breakdown.',
    icon: 'Receipt',
    popular: false,
    initialUses: 2840,
    keywords: ['gst', 'tax', 'cgst', 'sgst', 'igst', 'invoice', 'inclusive', 'exclusive'],
    howToUse: [
      'Choose whether your base amount is GST Exclusive (add GST) or GST Inclusive (extract GST).',
      'Enter the net or gross amount.',
      'Select a standard GST slab (5%, 12%, 18%, 28%) or enter a custom rate.',
      'View base price, total GST amount, CGST/SGST split, and final payable price.',
    ],
    faqs: [
      {
        q: 'What is the difference between GST Inclusive and GST Exclusive?',
        a: 'GST Exclusive adds tax on top of the base price. GST Inclusive extracts the embedded tax component from an already tax-inclusive total price.',
      },
      {
        q: 'How are CGST and SGST divided?',
        a: 'For intra-state supplies, total GST is split equally into Central GST (50%) and State GST (50%).',
      },
    ],
  },
  {
    slug: 'age-calculator',
    name: 'Age Calculator',
    category: 'calculator',
    categoryLabel: 'Calculator Tools',
    shortDesc: 'Find exact age in years, months, days, total hours, and next birthday countdown.',
    longDesc:
      'Calculate your exact chronological age between your date of birth and today (or any custom target date), complete with leap-year accuracy, total days lived, and upcoming birthday countdown.',
    icon: 'Calendar',
    popular: true,
    initialUses: 3650,
    keywords: ['age', 'birthday', 'dob', 'date of birth', 'years months days'],
    howToUse: [
      'Select your Date of Birth using the date picker.',
      'Optionally adjust the "Calculate Age As Of" target date (defaults to today).',
      'View your exact age in years, months, and days along with total weeks and days lived.',
    ],
    faqs: [
      {
        q: 'Does the calculator account for leap years?',
        a: 'Yes, calendar month lengths (28, 29, 30, and 31 days) and leap years are handled accurately.',
      },
      {
        q: 'Can I calculate age for an exam or job eligibility cutoff date?',
        a: 'Yes! Simply change the "As Of Date" field to the official cutoff date required by the application.',
      },
    ],
  },
  {
    slug: 'percentage-calculator',
    name: 'Percentage Calculator',
    category: 'calculator',
    categoryLabel: 'Calculator Tools',
    shortDesc: 'Solve X% of Y, percentage share, and percentage increase or decrease easily.',
    longDesc:
      'An all-in-one percentage toolkit covering common math, discount, exam score, and business growth calculations in three intuitive modes.',
    icon: 'Percent',
    popular: false,
    initialUses: 2510,
    keywords: ['percentage', 'percent', 'discount', 'increase', 'decrease', 'ratio'],
    howToUse: [
      'Pick one of the three calculation modes: What is X% of Y, X is what % of Y, or Percentage Change.',
      'Enter your numbers in the input fields.',
      'Read the instant result and step-by-step formula breakdown.',
    ],
    faqs: [
      {
        q: 'How do I calculate percentage increase or decrease?',
        a: 'Subtract the original value from the new value, divide by the original value, and multiply by 100.',
      },
    ],
  },
  {
    slug: 'loan-calculator',
    name: 'Loan Calculator',
    category: 'calculator',
    categoryLabel: 'Calculator Tools',
    shortDesc: 'Compare loan repayment schedules, extra monthly prepayments, and total cost.',
    longDesc:
      'Evaluate complete loan costs including monthly payments, optional extra monthly prepayments, interest savings, and early payoff timelines.',
    icon: 'Landmark',
    popular: false,
    initialUses: 2390,
    keywords: ['loan', 'prepayment', 'interest', 'amortization', 'mortgage', 'debt'],
    howToUse: [
      'Enter the loan amount, annual interest rate, and repayment term in years.',
      'Optionally add an extra monthly payment to see how fast you can clear the debt.',
      'Compare standard payoff vs. accelerated payoff interest savings.',
    ],
    faqs: [
      {
        q: 'How do extra monthly payments help?',
        a: 'Extra payments go directly toward reducing principal, shrinking future interest charges and shortening your loan tenure.',
      },
    ],
  },

  // 7-10: PDF Tools
  {
    slug: 'pdf-merge',
    name: 'PDF Merge',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    shortDesc: 'Combine multiple PDF documents into a single ordered PDF file in seconds.',
    longDesc:
      'Upload two or more PDF files, reorder them in your preferred sequence, and merge them into one clean PDF document using our fast server/client PDF engine.',
    icon: 'Files',
    popular: true,
    initialUses: 4480,
    keywords: ['pdf merge', 'combine pdf', 'join pdf', 'pdf binder'],
    howToUse: [
      'Select or drag and drop two or more PDF files into the upload zone.',
      'Use the up/down controls to arrange the merge order.',
      'Click "Merge PDFs" to build and download your unified PDF file.',
    ],
    faqs: [
      {
        q: 'Are my PDF files stored permanently?',
        a: 'No. Files are processed in memory and never retained on disk or shared with third parties.',
      },
      {
        q: 'Can I reorder files before merging?',
        a: 'Yes, you can move any uploaded PDF up or down in the queue before combining.',
      },
    ],
  },
  {
    slug: 'pdf-split',
    name: 'PDF Split',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    shortDesc: 'Extract specific page ranges or split every page of a PDF into separate files.',
    longDesc:
      'Quickly extract the exact pages you need from large PDF reports or split a multi-page document into individual single-page PDFs bundled as a ZIP archive.',
    icon: 'Scissors',
    popular: false,
    initialUses: 2780,
    keywords: ['pdf split', 'extract pages', 'cut pdf', 'separate pdf'],
    howToUse: [
      'Upload the PDF file you want to split.',
      'Choose "Extract Page Range" (e.g., 1-3, 5) or "Split All Pages into ZIP".',
      'Click Split PDF and download your extracted document(s).',
    ],
    faqs: [
      {
        q: 'What page range formats are supported?',
        a: 'You can enter individual pages or ranges separated by commas, such as "1-3, 5, 8-10".',
      },
    ],
  },
  {
    slug: 'pdf-to-jpg',
    name: 'PDF to JPG',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    shortDesc: 'Convert each page of a PDF document into high-resolution JPG images.',
    longDesc:
      'Render PDF pages directly into crisp JPEG images in your browser with selectable output quality and scale, then download individual pages or all pages as a ZIP.',
    icon: 'FileImage',
    popular: true,
    initialUses: 3520,
    keywords: ['pdf to jpg', 'pdf to image', 'convert pdf', 'render pdf'],
    howToUse: [
      'Upload any multi-page or single-page PDF document.',
      'Select image resolution scale (1x, 1.5x, or 2x HD) and JPG quality.',
      'Click Convert to preview every rendered page and download individually or as a ZIP.',
    ],
    faqs: [
      {
        q: 'Does PDF to JPG work privately without uploading sensitive documents?',
        a: 'Yes! PDF rendering runs locally inside your browser using HTML5 Canvas, so sensitive files stay on your device.',
      },
    ],
  },
  {
    slug: 'jpg-to-pdf',
    name: 'JPG to PDF',
    category: 'pdf',
    categoryLabel: 'PDF Tools',
    shortDesc: 'Turn JPG, JPEG, or PNG images into a clean multi-page PDF document.',
    longDesc:
      'Convert scanned receipts, notes, photos, or certificates into a printable PDF document with customizable page size (A4, Letter, or Fit to Image) and margin controls.',
    icon: 'FilePlus2',
    popular: false,
    initialUses: 3110,
    keywords: ['jpg to pdf', 'image to pdf', 'photos to pdf', 'png to pdf'],
    howToUse: [
      'Add one or more JPG/PNG images and arrange their page sequence.',
      'Select page format (A4, US Letter, or Original Image Size) and margin preference.',
      'Click "Create PDF" to download your compiled PDF.',
    ],
    faqs: [
      {
        q: 'Can I mix portrait and landscape photos?',
        a: 'Yes, each image is automatically scaled and centered cleanly within your selected page dimensions.',
      },
    ],
  },

  // 11-13: Image Tools
  {
    slug: 'image-compressor',
    name: 'Image Compressor',
    category: 'image',
    categoryLabel: 'Image Tools',
    shortDesc: 'Shrink JPG, PNG, and WebP file sizes dramatically for faster websites and emails.',
    longDesc:
      'Optimize images for web performance, Core Web Vitals, and email attachments. Adjust compression quality interactively while comparing original vs. compressed size in real time.',
    icon: 'Minimize2',
    popular: true,
    initialUses: 4310,
    keywords: ['image compressor', 'compress photo', 'reduce image size', 'optimize image'],
    howToUse: [
      'Upload a JPG, PNG, or WebP image file.',
      'Set your desired quality slider (e.g., 75% for optimal balance) and output format.',
      'Inspect the saved KB/MB percentage and download the compressed image.',
    ],
    faqs: [
      {
        q: 'What quality setting is best for websites?',
        a: '70% to 82% typically reduces file size by 50–75% while preserving sharp visual quality for web pages.',
      },
    ],
  },
  {
    slug: 'image-resizer',
    name: 'Image Resizer',
    category: 'image',
    categoryLabel: 'Image Tools',
    shortDesc: 'Resize images to exact pixel dimensions or social media presets with aspect lock.',
    longDesc:
      'Scale images precisely by width and height in pixels, lock aspect ratio to avoid distortion, or apply one-click presets for Instagram, YouTube thumbnails, and OpenGraph banners.',
    icon: 'Maximize2',
    popular: false,
    initialUses: 2940,
    keywords: ['image resizer', 'resize photo', 'dimensions', 'pixels', 'aspect ratio'],
    howToUse: [
      'Upload the image you wish to resize.',
      'Enter target width/height or choose a social/web preset.',
      'Keep "Lock Aspect Ratio" enabled to prevent stretching, then click Resize & Download.',
    ],
    faqs: [
      {
        q: 'Will resizing reduce image quality?',
        a: 'Downscaling generally looks crisp; avoid upscaling small images far beyond their original pixel dimensions.',
      },
    ],
  },
  {
    slug: 'png-to-jpg',
    name: 'PNG to JPG',
    category: 'image',
    categoryLabel: 'Image Tools',
    shortDesc: 'Convert transparent PNG graphics to lightweight JPG images with custom background.',
    longDesc:
      'Convert heavy PNG files into widely compatible JPG format in one click, with customizable background fill color for transparent areas and adjustable compression quality.',
    icon: 'RefreshCw',
    popular: false,
    initialUses: 2630,
    keywords: ['png to jpg', 'convert png', 'transparent background', 'jpeg'],
    howToUse: [
      'Drop one or more PNG files into the converter.',
      'Choose the background color (default white) for transparent regions and JPG quality.',
      'Convert and download your JPG file instantly.',
    ],
    faqs: [
      {
        q: 'Why does PNG to JPG ask for a background color?',
        a: 'The JPG format does not support transparency, so transparent pixels must be filled with a solid background color such as white or black.',
      },
    ],
  },

  // 14-15: Text Tools
  {
    slug: 'word-counter',
    name: 'Word Counter',
    category: 'text',
    categoryLabel: 'Text Tools',
    shortDesc: 'Count words, characters, sentences, paragraphs, reading time, and keyword density.',
    longDesc:
      'Real-time writing analyzer for bloggers, students, and SEO editors. Check word counts, character limits (with/without spaces), estimated reading and speaking times, and top repeated keywords.',
    icon: 'FileText',
    popular: true,
    initialUses: 3980,
    keywords: ['word counter', 'character count', 'reading time', 'seo text analyzer'],
    howToUse: [
      'Paste or type your article, essay, or social caption into the editor.',
      'Watch live metrics update automatically as you edit.',
      'Review keyword frequency and copy or clear text anytime.',
    ],
    faqs: [
      {
        q: 'How is estimated reading time calculated?',
        a: 'Reading time assumes an average adult reading speed of 200 words per minute, and speaking time assumes 130 words per minute.',
      },
    ],
  },
  {
    slug: 'case-converter',
    name: 'Case Converter',
    category: 'text',
    categoryLabel: 'Text Tools',
    shortDesc: 'Transform text between UPPERCASE, lowercase, Title Case, Sentence case, and camelCase.',
    longDesc:
      'Fix accidental Caps Lock typing or format headings and code identifiers cleanly across 7 case styles including Sentence case, Title Case, camelCase, snake_case, and kebab-case.',
    icon: 'Type',
    popular: false,
    initialUses: 2450,
    keywords: ['case converter', 'uppercase', 'lowercase', 'title case', 'camelcase', 'snake_case'],
    howToUse: [
      'Paste your source text into the input area.',
      'Click any conversion button (Sentence case, Title Case, UPPERCASE, lowercase, etc.).',
      'Copy the converted output or download it as a plain text file.',
    ],
    faqs: [
      {
        q: 'Which case styles are included?',
        a: 'Sentence case, lowercase, UPPERCASE, Title Case, Alternating Case, camelCase, snake_case, and kebab-case.',
      },
    ],
  },
];

export function getToolBySlug(slug) {
  return TOOLS_CATALOG.find((t) => t.slug === slug);
}
