import React, { useEffect, useState } from "react";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from 'xlsx';
import SaharaLogo from '../../../assets/images/sahara.jpeg';
import axios from "axios";
import { useParams } from "react-router-dom";

const API = process.env.REACT_APP_URL;

const PrintPage = ({ transactionsWithBalance, totals, netTotal }) => {
    const { id } = useParams()
    const [member, setMember] = useState([]);
    useEffect(() => {
        fetchMemberById(id);
    }, [id]);

    const fetchMemberById = async (id) => {
        try {
            const res = await axios.get(`${API}/getMemberById/${id}`);
            setMember(res.data[0]);
        } catch (error) {
            console.log('Error fetching member:', error);
        }
    };

    const generatePDFReport = () => {
        const memberName = `${member.fname} ${member.mname} ${member.lname}`;

        const doc = new jsPDF();

        // Add logo
        const imageData = SaharaLogo;
        doc.addImage(imageData, "PNG", 15, 15, 25, 25);

        // Organization header
        doc.setFont("helvetica", "bold");
        doc.setFontSize(18);
        doc.setTextColor(76, 90, 231);
        doc.text("SAHARA EDUCATION AND WELFARE TRUST", 50, 20);

        // Organization address
        doc.setFontSize(10);
        doc.setTextColor(60, 60, 60);
        doc.text("At/Po-Majadar Ta-vadgam Di-Banaskantha Pin-385210", 50, 27);
        doc.text("REGD NO. F/6710 B.K.", 50, 33);

        // Date and time
        const currentDate = new Date();
        const formattedDate = currentDate.toLocaleDateString('en-IN', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
        const formattedTime = currentDate.toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit'
        });
        doc.text(`Date: ${formattedDate}    Time: ${formattedTime}`, 50, 39);

        // Add member name to the PDF
        doc.text(`Member Name: ${memberName}`, 15, 60);

        // Horizontal line
        doc.setDrawColor(76, 90, 231);
        doc.setLineWidth(0.7);
        doc.line(15, 45, 195, 45);

        // Report title
        doc.setFontSize(14);
        doc.setTextColor(76, 90, 231);
        doc.text("TRANSACTION STATEMENT", 105, 55, { align: "center" });

        // Transaction table
        const tableBody = transactionsWithBalance.map(item => [
            item.id,
            item.table_name,
            item.cat_name,
            item.collected_by,
            item.collected_user,
            item.date,
            item.credit || "-",
            item.debit || "-",
            item.runningBalance
        ]);

        // Add totals rows
        tableBody.push(
            [{ content: 'Total Credit:', colSpan: 6, styles: { halign: 'right', fontStyle: 'bold' } },
            totals.totalCredit, "-", ""],
            [{ content: 'Total Debit:', colSpan: 6, styles: { halign: 'right', fontStyle: 'bold' } },
                "-", totals.totalDebit, ""],
            [{ content: 'Net Total:', colSpan: 6, styles: { halign: 'right', fontStyle: 'bold' } },
                "", "", netTotal]
        );

        autoTable(doc, {
            startY: 65,
            head: [[
                { content: 'ID', styles: { fillColor: [76, 90, 231], textColor: 255, } },
                { content: 'Payment Type', styles: { fillColor: [76, 90, 231], textColor: 255, } },
                { content: 'Category', styles: { fillColor: [76, 90, 231], textColor: 255, } },
                { content: 'Collected By', styles: { fillColor: [76, 90, 231], textColor: 255, } },
                { content: 'Collected User', styles: { fillColor: [76, 90, 231], textColor: 255, } },
                { content: 'Date', styles: { fillColor: [76, 90, 231], textColor: 255, } },
                { content: 'Credit', styles: { fillColor: [76, 90, 231], textColor: 255, } },
                { content: 'Debit', styles: { fillColor: [76, 90, 231], textColor: 255, } },
                { content: 'Balance', styles: { fillColor: [76, 90, 231], textColor: 255, } }
            ]],
            body: tableBody,
            theme: 'plain',
            styles: {
                fontSize: 9,
                cellPadding: 3,
                lineColor: [220, 220, 220],
                lineWidth: 0.1,
                textColor: [60, 60, 60]
            },
            columnStyles: {
                6: { textColor: [39, 174, 96] },  // Credit column in green
                7: { textColor: [231, 76, 60] },  // Debit column in red
                8: { textColor: [60, 60, 60], fontStyle: 'bold' },
            },
            margin: { left: 15, right: 15 }
        });

        // Footer
        doc.setFontSize(8);
        doc.setTextColor(100, 100, 100);
        const pageCount = doc.internal.getNumberOfPages();
        for (let i = 1; i <= pageCount; i++) {
            doc.setPage(i);
            doc.setDrawColor(76, 90, 231);
            doc.setLineWidth(0.5);
            doc.line(15, doc.internal.pageSize.height - 15, 195, doc.internal.pageSize.height - 15);
            doc.text('This is a computer generated statement', 15, doc.internal.pageSize.height - 8);
            doc.text(`Page ${i} of ${pageCount}`, 195, doc.internal.pageSize.height - 8, { align: 'right' });
        }

        doc.save(`Sahara_Trust_Transaction_Report_${formattedDate.replace(/\//g, '-')}.pdf`);
    };

    const generateExcelReport = () => {
        const wb = XLSX.utils.book_new();
        const ws = XLSX.utils.aoa_to_sheet([[]]);

        // Set column widths
        const colWidths = [
            { wch: 8 },    // ID
            { wch: 15 },   // Payment Type
            { wch: 15 },   // Category
            { wch: 15 },   // Collected By
            { wch: 15 },   // Collected User
            { wch: 12 },   // Date
            { wch: 12 },   // Credit
            { wch: 12 },   // Debit
            { wch: 12 },   // Balance
        ];
        ws['!cols'] = colWidths;

        // Define memberName
        const memberName = `${member.fname} ${member.mname} ${member.lname}`;

        // Add organization header, title, and member name
        XLSX.utils.sheet_add_aoa(ws, [
            ['SAHARA EDUCATION AND WELFARE TRUST'],
            ['At/Po-Majadar Ta-vadgam Di-Banaskantha Pin-385210'],
            ['REGD NO. F/6710 B.K.'],
            [''],
            [`Date: ${new Date().toLocaleDateString('en-IN')}    Time: ${new Date().toLocaleTimeString('en-IN')}`],
            ['TRANSACTION STATEMENT'],
            [`Member Name: ${memberName}`]
        ], { origin: 'A1' });

        // Add table headers
        const headers = [
            'ID', 'Payment Type', 'Category', 'Collected By',
            'Collected User', 'Date', 'Credit', 'Debit', 'Balance'
        ];
        XLSX.utils.sheet_add_aoa(ws, [headers], { origin: 'A8' });

        // Prepare transaction data
        const transactionData = transactionsWithBalance.map(item => [
            item.id,
            item.table_name,
            item.cat_name,
            item.collected_by,
            item.collected_user,
            item.date,
            item.credit || '',
            item.debit || '',
            item.runningBalance
        ]);

        // Add transaction data
        XLSX.utils.sheet_add_aoa(ws, transactionData, { origin: 'A9' });

        // Calculate last row for totals
        const lastRow = 9 + transactionData.length;

        // Add totals
        XLSX.utils.sheet_add_aoa(ws, [
            ['', '', '', '', '', 'Total Credit:', totals.totalCredit, '', ''],
            ['', '', '', '', '', 'Total Debit:', '', totals.totalDebit, ''],
            ['', '', '', '', '', 'Net Total:', '', '', netTotal]
        ], { origin: `A${lastRow}` });

        const range = XLSX.utils.decode_range(ws['!ref']);

        const styleWorksheet = () => {
            // Style organization name
            ws['A1'].s = {
                font: { bold: true, sz: 16, color: { rgb: "4C5AE7" } },
                alignment: { horizontal: "left" }
            };

            // Style report title
            ws['A6'].s = {
                font: { bold: true, sz: 14, color: { rgb: "4C5AE7" } },
                alignment: { horizontal: "center" }
            };

            // Style member name
            ws['A7'].s = {
                font: { bold: true, sz: 12 },
                alignment: { horizontal: "left" }
            };

            // Set merges
            ws['!merges'] = [
                { s: { r: 0, c: 0 }, e: { r: 0, c: 8 } },  // A1:I1 (Organization name)
                { s: { r: 1, c: 0 }, e: { r: 1, c: 8 } },  // A2:I2 (Address)
                { s: { r: 2, c: 0 }, e: { r: 2, c: 8 } },  // A3:I3 (Reg No)
                { s: { r: 5, c: 0 }, e: { r: 5, c: 8 } },  // A6:I6 (Statement title)
                { s: { r: 6, c: 0 }, e: { r: 6, c: 8 } }   // A7:I7 (Member name)
            ];

            // Header row style
            for (let C = range.s.c; C <= range.e.c; C++) {
                const headerCell = XLSX.utils.encode_cell({ r: 7, c: C }); // Row 7 is A8
                ws[headerCell].s = {
                    fill: { fgColor: { rgb: "4C5AE7" } },
                    font: { bold: true, color: { rgb: "FFFFFF" } },
                    alignment: { horizontal: "center" }
                };
            }

            // Transaction data styles
            for (let R = 8; R < lastRow; R++) {
                for (let C = range.s.c; C <= range.e.c; C++) {
                    const cell = XLSX.utils.encode_cell({ r: R, c: C });
                    if (ws[cell]) {
                        ws[cell].s = {
                            font: { sz: 10 },
                            alignment: { horizontal: C >= 6 ? "right" : "left" }
                        };

                        // Color for Credit/Debit/Balance
                        if (C === 6 && ws[cell].v) {  // Credit
                            ws[cell].s.font.color = { rgb: "27AE60" };
                        } else if (C === 7 && ws[cell].v) {  // Debit
                            ws[cell].s.font.color = { rgb: "E74C3C" };
                        } else if (C === 8) {  // Balance
                            ws[cell].s.font.color = { rgb: Number(ws[cell].v) >= 0 ? "27AE60" : "E74C3C" };
                        }
                    }
                }
            }

            // Style totals rows
            for (let i = 0; i < 3; i++) {
                const row = lastRow + i;
                const totalCell = XLSX.utils.encode_cell({ r: row - 1, c: 5 }); // Column F
                if (ws[totalCell]) {
                    ws[totalCell].s = {
                        font: { bold: true },
                        alignment: { horizontal: "right" }
                    };
                }
            }
        };

        styleWorksheet();

        XLSX.utils.book_append_sheet(wb, ws, 'Transactions');

        const currentDate = new Date().toLocaleDateString('en-IN').replace(/\//g, '-');
        XLSX.writeFile(wb, `Sahara_Trust_Transaction_Report_${currentDate}.xlsx`);
    };

    return (
        <select
            onChange={(e) => {
                if (e.target.value === 'PDF') {
                    generatePDFReport();
                } else if (e.target.value === 'EXCEL') {
                    generateExcelReport();
                }
                e.target.value = 'Select an Option';
            }}
            className="text-sm px-4 py-2 bg-gradient-to-r from-[#5F6FFF] to-[#4a58e5] text-white rounded-md flex items-center justify-center gap-2 hover:from-[#4a58e5] hover:to-[#5F6FFF] shadow-md"
        >
            <option className="text-black">Select an Option</option>
            <option className="text-black">PDF</option>
            <option className="text-black">EXCEL</option>
        </select>
    );
};

export default PrintPage;