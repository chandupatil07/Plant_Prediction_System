import jsPDF from "jspdf";

export const generatePDF = (info, confidence) => {
  const pdf = new jsPDF();
  pdf.setFontSize(14);

  pdf.text("Plant Disease Report", 20, 20);
  pdf.text(`Disease: ${info.name}`, 20, 35);
  pdf.text(`Confidence: ${Math.round(confidence * 100)}%`, 20, 45);

  pdf.text("Problem:", 20, 60);
  pdf.text(info.problem, 20, 70, { maxWidth: 170 });

  pdf.text("Treatment:", 20, 95);
  pdf.text(info.treatment, 20, 105, { maxWidth: 170 });

  pdf.text("Prevention:", 20, 130);
  pdf.text(info.prevention, 20, 140, { maxWidth: 170 });

  pdf.save("plant-disease-report.pdf");
};
