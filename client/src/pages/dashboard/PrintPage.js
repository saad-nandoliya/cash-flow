import React from "react";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import SaharaLogo from '../../assets/images/sahara.jpeg';

const PrintPage = ({ memberFundAmount, memberReFundAmount, memberBorrowAmount, memberDepositAmount }) => {
    const remainingMemberFundAmount = memberFundAmount - memberReFundAmount;
    const remainingMemberBorrowAmount = memberBorrowAmount - memberDepositAmount;

    const generateReport = () => {
        const doc = new jsPDF();

        const imageData = SaharaLogo
        doc.addImage(imageData, "PNG", 15, 15, 25, 25);

        // Organization header with improved styling
        doc.setFont("helvetica", "bold");
        doc.setFontSize(18);
        doc.setTextColor(76, 90, 231); // #4C5AE7
        doc.text("SAHARA EDUCATION AND WELFARE TRUST", 50, 20);

        // Organization address with refined spacing
        doc.setFontSize(10);
        doc.setTextColor(60, 60, 60);
        doc.text("At/Po-Majadar Ta-vadgam Di-Banaskantha Pin-385210", 50, 27);

        // Registration number with improved positioning
        doc.setFontSize(10);
        doc.setTextColor(60, 60, 60);
        doc.text("REGD NO. F/6710 B.K.", 50, 33);

        // Date and time with better formatting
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

        // Enhanced horizontal line
        doc.setDrawColor(76, 90, 231);
        doc.setLineWidth(0.7);
        doc.line(15, 45, 195, 45);

        // Report title with improved spacing
        doc.setFontSize(14);
        doc.setTextColor(76, 90, 231);
        doc.text("FINANCIAL STATEMENT", 105, 55, { align: "center" });

        // Refined table styling
        autoTable(doc, {
            startY: 65,
            head: [[
                { content: 'Description', styles: { fillColor: [76, 90, 231], textColor: 255, fontStyle: 'bold', cellPadding: 4 } },
                { content: 'Amount', styles: { fillColor: [76, 90, 231], textColor: 255, fontStyle: 'bold', cellPadding: 4 } }
            ]],
            body: [
                ["Total Borrowed", memberBorrowAmount.toLocaleString('en-IN')],
                ["Total Deposited", memberDepositAmount.toLocaleString('en-IN')],
                ["Borrowed Due", remainingMemberBorrowAmount.toLocaleString('en-IN')],
                ["Total Funds", memberFundAmount.toLocaleString('en-IN')],
                ["Payable Refund", memberReFundAmount.toLocaleString('en-IN')],
                ["Return Payment", remainingMemberFundAmount.toLocaleString('en-IN')]
            ],
            theme: 'plain',
            styles: {
                fontSize: 10,
                cellPadding: 4,
                lineColor: [220, 220, 220],
                lineWidth: 0.1,
            },
            columnStyles: {
                0: {
                    fontStyle: 'bold',
                    textColor: [60, 60, 60],
                    cellWidth: 100
                },
                1: {
                    halign: 'right',
                    cellWidth: 80,
                    textColor: [60, 60, 60],
                    fontStyle: 'bold'
                }
            },
            margin: { left: 15, right: 15 }
        });

        // Enhanced footer
        doc.setFontSize(8);
        doc.setTextColor(100, 100, 100);
        const pageCount = doc.internal.getNumberOfPages();
        for (let i = 1; i <= pageCount; i++) {
            doc.setPage(i);

            // Footer line with improved styling
            doc.setDrawColor(76, 90, 231);
            doc.setLineWidth(0.5);
            doc.line(15, doc.internal.pageSize.height - 15, 195, doc.internal.pageSize.height - 15);

            // Footer text with better positioning
            doc.text('This is a computer generated statement', 15, doc.internal.pageSize.height - 8);
            doc.text(`Page ${i} of ${pageCount}`, 195, doc.internal.pageSize.height - 8, { align: 'right' });
        }

        doc.save(`Sahara_Trust_Financial_Report_${formattedDate.replace(/\//g, '-')}.pdf`);
    };

    return (
        <button
            onClick={generateReport}
            className="w-auto text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-[#5F6FFF] to-[#4a58e5] text-white rounded-md flex items-center justify-center gap-2 hover:from-[#4a58e5] hover:to-[#5F6FFF] shadow-md hover:shadow-xl"
        >
            <i className="fas fa-file-export"></i> Generate Report
        </button>
    );
};

export default PrintPage;