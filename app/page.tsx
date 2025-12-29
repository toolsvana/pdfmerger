import type { Metadata } from 'next';
import PdfMergerTool from './components/PdfMergerTool';

export const metadata: Metadata = {
  title: 'PDF Merger — Combine Multiple PDF Files into One',
  description: 'Merge multiple PDF files into a single document. Fast, secure, browser-based PDF merging with no file size limits.',
  keywords: 'PDF merger, merge PDF, combine PDF, join PDF files, PDF combiner',
};

const featurePillars = [
  { title: 'Unlimited files', description: 'Merge as many PDF files as you need into a single document with no restrictions.' },
  { title: 'Preserve quality', description: 'Original PDF quality is maintained. No compression or quality loss during merging.' },
  { title: 'Privacy-first', description: 'All merging happens in your browser. Your PDFs never leave your device.' },
];

const seoContent = [
  {
    title: 'Why merge PDF files',
    body: [
      'Multiple PDF files create organizational challenges. Separate files are harder to share, store, and manage. Merging PDFs into a single document simplifies workflows, reduces clutter, and makes information easier to access. One consolidated file is always easier to work with than dozens of separate documents.',
      'Professional document preparation often requires combining multiple sources. Reports need cover pages, executive summaries, and appendices. Proposals combine project descriptions, timelines, and budgets. Contracts include terms, schedules, and exhibits. Merging these components into one PDF creates a polished, professional deliverable.',
      'Email attachments benefit from PDF merging. Sending one merged PDF is more professional than attaching multiple files. Recipients appreciate receiving a single, organized document rather than sorting through separate attachments. Email size limits also favor single files over multiple attachments.',
      'Digital archiving requires consolidated documents. Scanning paper documents often produces multiple PDF files—one per page or section. Merging these scans into single documents makes archives searchable, organized, and easier to navigate. This consolidation is essential for long-term document management.',
      'Collaboration workflows improve with merged PDFs. Team members contribute different sections of reports or presentations. Merging individual contributions into one document creates the final deliverable. This process ensures consistency and makes review and approval more efficient.',
    ],
  },
  {
    title: 'Understanding PDF merging',
    body: [
      'PDF merging combines multiple PDF files into a single document by copying pages from source files into a new PDF. The process preserves all content, formatting, fonts, images, and metadata. Unlike converting or re-creating documents, merging maintains original quality perfectly.',
      'Page order matters when merging PDFs. Files are typically merged in the order you add them. The first file becomes pages 1-N, the second file becomes pages N+1-M, and so on. Proper ordering before merging ensures the final document flows logically.',
      'File size increases with each merged PDF. The combined file size roughly equals the sum of individual file sizes. A 2MB PDF merged with a 3MB PDF produces approximately a 5MB result. Consider file size when merging many large documents.',
      'Bookmarks and table of contents may not merge automatically. Some PDF merging tools preserve bookmarks from source files, while others do not. After merging, you may need to recreate navigation aids for the combined document.',
      'Security settings from source PDFs typically do not transfer. If source files have passwords or restrictions, these usually do not apply to the merged document. You may need to reapply security settings after merging.',
    ],
  },
  {
    title: 'Common PDF merging scenarios',
    body: [
      'Business reports combine executive summaries, financial statements, and appendices. Each section may be created by different teams or at different times. Using a [PDF Merger] consolidates these components into one professional report ready for distribution.',
      'Academic submissions require merging research papers, bibliographies, and supplementary materials. Universities often request single-file submissions. Students merge their work, citations, and supporting documents into one PDF for submission.',
      'Legal documents include contracts, exhibits, schedules, and amendments. Law firms merge these components to create complete agreement packages. One merged PDF ensures all parties receive identical, complete documentation.',
      'Invoice processing combines multiple invoices for batch payment. Accounting departments merge vendor invoices into single files for approval workflows. This consolidation simplifies record-keeping and payment processing.',
      'Real estate transactions involve multiple documents—contracts, disclosures, inspection reports, and title documents. Merging these into comprehensive packages helps buyers, sellers, and agents manage complex transactions efficiently.',
    ],
  },
  {
    title: 'Best practices for PDF merging',
    body: [
      'Organize files before merging. Rename files with numbers or prefixes that indicate desired order (01-cover, 02-summary, 03-body). This organization makes selecting files in the correct order easier and prevents mistakes.',
      'Review individual PDFs before merging. Check that each file opens correctly, contains the right content, and displays properly. Fixing issues before merging is easier than troubleshooting a large merged document.',
      'Consider page orientation consistency. Mixing portrait and landscape pages in one PDF can create awkward viewing experiences. If possible, standardize orientation across source files before merging.',
      'Test the merged PDF after creation. Open the combined file and verify all pages appear correctly, content is readable, and nothing is missing. Check page count matches expectations. Scroll through the entire document to catch any issues.',
      'Keep source files after merging. Do not delete original PDFs immediately. Retain source files until you confirm the merged document meets all requirements. This backup allows you to re-merge if needed.',
    ],
  },
];

const faqs = [
  { question: 'Is there a limit to how many PDFs I can merge?', answer: 'No hard limit exists, but browser memory constraints may affect very large merges (100+ files). For best results, merge in batches if needed.' },
  { question: 'Will merging reduce PDF quality?', answer: 'No. Merging copies pages from source files without re-encoding. Original quality is preserved perfectly.' },
  { question: 'Can I reorder files after adding them?', answer: 'You can remove files and re-add them in the desired order. The merge happens in the order files appear in the list.' },
  { question: 'What happens to my PDFs?', answer: 'Nothing. All merging happens in your browser. Your files are never uploaded to a server or saved anywhere.' },
];

export default function Home() {
  return (
    <div className="bg-grid-slate min-h-screen">
      <header className="border-b border-white/10 bg-slate-950/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex flex-col gap-1">
            <a className="text-2xl font-semibold tracking-tight text-white" href="/">PDF Merger</a>
            <p className="text-sm text-slate-400">Combine multiple PDF files into one</p>
          </div>
          <nav className="flex items-center gap-4 text-sm text-slate-300">
            <a className="transition hover:text-white" href="/">Home</a>
            <a className="transition hover:text-white" href="mailto:support@lightning.studio">Support</a>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
        <PdfMergerTool />
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {featurePillars.map((pillar) => (
            <div key={pillar.title} className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
              <h3 className="mb-2 text-lg font-semibold text-white">{pillar.title}</h3>
              <p className="text-sm leading-relaxed text-slate-300">{pillar.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 space-y-12">
          <h2 className="text-3xl font-semibold text-white">In-depth guide</h2>
          {seoContent.map((section) => (
            <div key={section.title}>
              <h3 className="mb-4 text-xl font-semibold text-white">{section.title}</h3>
              <div className="space-y-4">
                {section.body.map((paragraph, idx) => {
                  const linkMatch = paragraph.match(/\[PDF Merger\]/);
                  if (linkMatch) {
                    const parts = paragraph.split('[PDF Merger]');
                    return (
                      <p key={idx} className="leading-relaxed text-slate-300">
                        {parts[0]}
                        <a href="https://toolsvana.com/tool/pdf-merger" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors underline decoration-cyan-400/30 hover:decoration-cyan-300">PDF Merger</a>
                        {parts[1]}
                      </p>
                    );
                  }
                  return <p key={idx} className="leading-relaxed text-slate-300">{paragraph}</p>;
                })}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16">
          <h2 className="mb-8 text-3xl font-semibold text-white">Frequently asked questions</h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
                <h3 className="mb-2 text-lg font-semibold text-white">{faq.question}</h3>
                <p className="text-sm leading-relaxed text-slate-300">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <footer className="mt-16 border-t border-white/10 bg-slate-950/80 py-8 text-center text-sm text-slate-400">
        <p>All processing happens locally in your browser. Powered by Lightning Studio.</p>
      </footer>
    </div>
  );
}
