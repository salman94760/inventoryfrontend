import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export const downloadPDF = (data) => {
  const doc = new jsPDF();
  const rows = data.map((item, index) => [
    index + 1,
    item.name,
    item.price,
    item.qty,
    item.unit
  ]);

  autoTable(doc, {
    head: [["Sr No", "Name", "Price", "Qty", "Unit"]],
    body: rows,
  });

  doc.save("inventory.pdf");
};