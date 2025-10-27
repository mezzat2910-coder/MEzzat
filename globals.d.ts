
import { jspdf } from 'jspdf';

declare global {
  const XLSX: any;
  const JSZip: any;
  interface Window {
    jspdf: typeof jspdf;
  }
}

// This is necessary to make the file a module
export {};
