
// src/components/BillOfMaterials.js
import React from 'react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import html2canvas from 'html2canvas';
import { Download } from 'lucide-react';

const BillOfMaterials = ({ bom, canvasElement }) => {

  const handleExportPDF = async () => {
    if (!canvasElement) return;

    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const margin = 10;

    // 1. Añadir el logo y el título
    // (Aquí puedes añadir tu logo si lo tienes en formato base64 o una URL)
    pdf.setFontSize(22);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Esquemas Eléctricos MK', pdfWidth / 2, margin + 10, { align: 'center' });

    // 2. Añadir el esquema del lienzo
    const canvasImage = await html2canvas(canvasElement, { backgroundColor: null });
    const imgData = canvasImage.toDataURL('image/png');
    const imgProps = pdf.getImageProperties(imgData);
    const imgHeight = (imgProps.height * (pdfWidth - margin * 2)) / imgProps.width;
    pdf.addImage(imgData, 'PNG', margin, margin + 20, pdfWidth - margin * 2, imgHeight);

    // 3. Añadir el listado de materiales
    let yPos = margin + 20 + imgHeight + 15;
    pdf.setFontSize(16);
    pdf.text('Listado de Materiales', margin, yPos);
    yPos += 10;

    // Función para añadir una tabla
    const addTable = (title, headers, data) => {
      if (yPos > pdfHeight - 40) { // Salto de página si no hay espacio
        pdf.addPage();
        yPos = margin;
      }
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'bold');
      pdf.text(title, margin, yPos);
      yPos += 7;
      pdf.autoTable({ startY: yPos, head: [headers], body: data });
      yPos = pdf.autoTable.previous.finalY + 10;
    }

    // Añadir tablas para cada categoría
    if(bom.mechanisms.length > 0) addTable('Mecanismos', ['Componente', 'Cantidad'], bom.mechanisms.map(m => [m.name, m.count]));
    if(bom.cables.length > 0) addTable('Cables', ['Sección', 'Color', 'Longitud (m)'], bom.cables.map(c => [c.section, c.color, c.length]));
    if(bom.tubes.length > 0) addTable('Tubos', ['Diámetro', 'Longitud (m)'], bom.tubes.map(t => [t.diameter, t.length]));
    
    pdf.save('listado-materiales-MK.pdf');
  };

  const Table = ({ title, headers, data, columns }) => (
    <div className="mb-6">
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <div className="overflow-x-auto rounded-lg border border-light-border dark:border-dark-border">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-light-background dark:bg-dark-background">
            <tr>
              {headers.map((h, i) => <th key={i} className="p-3 font-semibold">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={i} className="border-t border-light-border dark:border-dark-border">
                {columns.map((col, j) => <td key={j} className="p-3">{row[col]}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div>
      <button onClick={handleExportPDF} className="w-full flex items-center justify-center gap-2 py-3 px-4 mb-6 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors">
        <Download size={20} />
        Descargar PDF
      </button>
      <Table title="Mecanismos" headers={['Componente', 'Cantidad']} data={bom.mechanisms} columns={['name', 'count']} />
      <Table title="Cables (+15%)" headers={['Sección', 'Color', 'Longitud (m)']} data={bom.cables} columns={['section', 'color', 'length']} />
      <Table title="Tubos (+15%)" headers={['Diámetro', 'Longitud (m)']} data={bom.tubes} columns={['diameter', 'length']} />
    </div>
  );
};

export default BillOfMaterials;
