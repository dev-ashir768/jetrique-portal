import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function exportTableData(rows: unknown[], format: "csv" | "excel") {
  if (!rows || rows.length === 0) return;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data = rows.map((row: any) => row.original);
  if (!data[0]) return;
  const keys = Object.keys(data[0]);

  if (format === "csv") {
    const csvContent = [
      keys.join(","),
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ...data.map((item: any) =>
        keys
          .map((key) => {
            const val = item[key];
            return typeof val === "string"
              ? `"${val.replace(/"/g, '""')}"`
              : val;
          })
          .join(","),
      ),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `export_${new Date().getTime()}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } else {
    // Basic Excel-compatible CSV for now
    alert(
      "Excel export implemented as CSV for compatibility. For full Excel features, a library like ExcelJS is recommended.",
    );
    exportTableData(rows, "csv");
  }
}

export const convertToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};
