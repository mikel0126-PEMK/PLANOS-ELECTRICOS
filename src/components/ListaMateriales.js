
import React from 'react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { REBT_RULES, WIRE_COLORS } from '../constants/rebt';

// Helper to get wire type from color
const getWireType = (color) => {
    if (WIRE_COLORS.phase.includes(color)) return 'Fase';
    if (color === WIRE_COLORS.neutral) return 'Neutro';
    if (color === WIRE_COLORS.ground) return 'Tierra';
    return 'Desconocido';
};

// Helper to get wire color name
const getWireColorName = (wireType) => {
    switch (wireType) {
        case 'Fase': return 'Marrón/Negro/Gris';
        case 'Neutro': return 'Azul';
        case 'Tierra': return 'Verde/Amarillo';
        default: return 'Desconocido';
    }
}

const ListaMateriales = ({ canvasObjects }) => {

    const calculateMaterials = () => {
        const materials = {};

        // Initialize materials object for each circuit
        Object.keys(REBT_RULES).forEach(circuitKey => {
            materials[circuitKey] = {
                cables: {}, // Store by wire type to aggregate length
                mecanismos: {}, // Store by mechanism name to aggregate count
                tubos: 0 // Aggregate tube length
            };
        });

        canvasObjects.forEach(obj => {
            if (obj.type === 'path' && obj.circuit) { // Assuming 'path' for lines and they have a 'circuit' property
                const circuitKey = obj.circuit;
                if (!materials[circuitKey]) return; // Skip if circuit is not in REBT_RULES

                const wireType = getWireType(obj.stroke);
                const length = (obj.pathLength / 100).toFixed(2); // Assuming pathLength is in cm, converting to meters.
                const cableSection = REBT_RULES[circuitKey].cable;

                // Aggregate cable length
                if (!materials[circuitKey].cables[wireType]) {
                    materials[circuitKey].cables[wireType] = { length: 0, section: cableSection };
                }
                materials[circuitKey].cables[wireType].length += parseFloat(length);

                // Aggregate tube length - assuming one tube per cable run
                materials[circuitKey].tubos += parseFloat(length);


            } else if (obj.type === 'image' && obj.circuit) { // Assuming 'image' for icons and they have a circuit property
                const circuitKey = obj.circuit;
                if (!materials[circuitKey]) return;

                const mechanismName = obj.name || 'Icono sin nombre'; // Assuming icons have a 'name' property.

                // Aggregate mechanism count
                if (!materials[circuitKey].mecanismos[mechanismName]) {
                    materials[circuitKey].mecanismos[mechanismName] = 0;
                }
                materials[circuitKey].mecanismos[mechanismName]++;
            }
        });
        
        // Post-process to round tube lengths
        Object.keys(materials).forEach(circuitKey => {
            materials[circuitKey].tubos = materials[circuitKey].tubos.toFixed(2);
        });

        return materials;
    };

    const materialsByCircuit = calculateMaterials();

    const generatePdf = () => {
        const pdf = new jsPDF();
        pdf.setFontSize(16);
        pdf.text('Listado de Materiales por Circuito', 14, 20);
        let yPos = 30;
        const margin = 14;
        const pdfHeight = pdf.internal.pageSize.height;

        const addTable = (title, headers, data) => {
            if (yPos > pdfHeight - 40) { // Page break if not enough space
                pdf.addPage();
                yPos = margin;
            }
            pdf.setFontSize(12);
            pdf.setFont('helvetica', 'bold');
            pdf.text(title, margin, yPos);
            yPos += 7;
            pdf.autoTable({ startY: yPos, head: [headers], body: data, theme: 'grid' });
            yPos = pdf.autoTable.previous.finalY + 10;
        };

        Object.keys(materialsByCircuit).forEach(circuitKey => {
            const circuitData = materialsByCircuit[circuitKey];
            const circuitInfo = REBT_RULES[circuitKey];
            const circuitTitle = `${circuitKey}: ${circuitInfo.circuito}`;
            
            pdf.setFontSize(14);
            pdf.setFont('helvetica', 'bold');
            if (yPos > pdfHeight - 20) {
                 pdf.addPage();
                 yPos = margin;
            }
            pdf.text(circuitTitle, margin, yPos);
            yPos += 10;
            
            const cableData = Object.keys(circuitData.cables).map(wireType => {
                const cable = circuitData.cables[wireType];
                return [
                    `${cable.section}mm²`,
                    getWireColorName(wireType),
                    `${cable.length.toFixed(2)}m`
                ];
            });

            if (cableData.length > 0) {
                addTable('Cables', ['Sección', 'Color', 'Longitud'], cableData);
            }

            const mecanismoData = Object.keys(circuitData.mecanismos).map(name => {
                return [name, circuitData.mecanismos[name]];
            });

            if (mecanismoData.length > 0) {
                addTable('Mecanismos', ['Componente', 'Cantidad'], mecanismoData);
            }
            
            // Add tubes to the table
            if (circuitData.tubos > 0) {
                const tubeData = [[`${circuitInfo.tubo}mm`, `${circuitData.tubos}m`]];
                 addTable('Tubos', ['Diámetro', 'Longitud'], tubeData);
            }
            
            yPos += 5; // Extra space between circuits
        });

        pdf.save('presupuesto-materiales.pdf');
    };

    return (
        <div style={{ padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
            <h2>Lista de Materiales</h2>
            <button onClick={generatePdf} style={{ marginBottom: '20px', padding: '10px 20px', cursor: 'pointer' }}>Descargar Presupuesto PDF</button>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr>
                        <th style={{ border: '1px solid #ddd', padding: '8px', backgroundColor: '#f2f2f2' }}>Circuito</th>
                        <th style={{ border: '1px solid #ddd', padding: '8px', backgroundColor: '#f2f2f2' }}>Componente</th>
                        <th style={{ border: '1px solid #ddd', padding: '8px', backgroundColor: '#f2f2f2' }}>Detalles</th>
                        <th style={{ border: '1px solid #ddd', padding: '8px', backgroundColor: '#f2f2f2' }}>Cantidad</th>
                    </tr>
                </thead>
                <tbody>
                    {Object.keys(materialsByCircuit).map(circuitKey => {
                        const circuit = materialsByCircuit[circuitKey];
                        const circuitInfo = REBT_RULES[circuitKey];
                        const rows = [];

                        // Cable rows
                        Object.keys(circuit.cables).forEach(wireType => {
                            const cable = circuit.cables[wireType];
                            rows.push(
                                <tr key={`${circuitKey}-cable-${wireType}`}>
                                    <td>{`${circuitKey}: ${circuitInfo.circuito}`}</td>
                                    <td>Cable</td>
                                    <td>{`Sección: ${cable.section}mm², Color: ${getWireColorName(wireType)}`}</td>
                                    <td>{`${cable.length.toFixed(2)} m`}</td>
                                </tr>
                            );
                        });
                        
                        // Tube row
                        if (circuit.tubos > 0) {
                             rows.push(
                                <tr key={`${circuitKey}-tubo`}>
                                    <td>{`${circuitKey}: ${circuitInfo.circuito}`}</td>
                                    <td>Tubo Corrugado</td>
                                    <td>{`Diámetro: ${circuitInfo.tubo}mm`}</td>
                                    <td>{`${circuit.tubos} m`}</td>
                                </tr>
                             );
                        }

                        // Mecanismo rows
                        Object.keys(circuit.mecanismos).forEach(name => {
                            rows.push(
                                <tr key={`${circuitKey}-mecanismo-${name}`}>
                                    <td>{`${circuitKey}: ${circuitInfo.circuito}`}</td>
                                    <td>Mecanismo</td>
                                    <td>{name}</td>
                                    <td>{circuit.mecanismos[name]}</td>
                                </tr>
                            );
                        });

                        return rows;
                    })}
                </tbody>
            </table>
        </div>
    );
};

export default ListaMateriales;
