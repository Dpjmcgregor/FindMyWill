import fs from 'fs';
import PDFDocument from 'pdfkit';
import { getDecisionPath } from './playbook.js';

export function buildReport(caseRow: any) {
  const outputPath = `server/uploads/report-${caseRow.reference}.pdf`;
  const doc = new PDFDocument();
  doc.pipe(fs.createWriteStream(outputPath));

  doc.fontSize(18).text('Find My Will - Search Report');
  doc.moveDown();
  doc.fontSize(12).text(`Case reference: ${caseRow.reference}`);
  doc.text(`Name searched: ${caseRow.deceasedName}`);
  doc.text(`Status: ${caseRow.status}`);
  doc.text('');
  doc.text('Summary:');
  doc.text(caseRow.status === 'located'
    ? 'A likely will location was identified. We may help you request certified copies and confirm release requirements.'
    : 'A will was not located during the defined 7-day checks. This does not confirm non-existence of a will.');
  doc.moveDown();
  doc.text('Checks completed:');
  getDecisionPath(caseRow).forEach((task: string) => doc.text(`- ${task}`));
  doc.moveDown();
  doc.text('Disclaimer: This report is an information and search summary, not legal advice. Third-party responses may arrive after day 7.');

  doc.end();
  return outputPath;
}
