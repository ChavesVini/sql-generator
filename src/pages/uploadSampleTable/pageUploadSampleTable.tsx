import { IconContext } from 'react-icons';
import { IoMdCloudUpload } from "react-icons/io";
import { useState } from 'react';
import * as XLSX from 'xlsx';
import './pageUploadSampleTable.css';
import React from 'react';

interface ColumnMetadata {
  name: string;
  type: string;
  sampleValue: any;
}

interface FileData {
  id: string;
  entities: any[];
  columns: ColumnMetadata[];
}

function PageUploadSampleTable() {
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [files, setFiles] = useState<FileData[]>([]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const droppedFiles = e.dataTransfer.files;
    if (droppedFiles.length > 0) {
      const file = droppedFiles[0];
      
      const allowedExtensions = ['.xlsx', '.xls', '.csv', '.ods', '.ots'];
      const isAllowedExtension = allowedExtensions.some(ext => 
        file.name.toLowerCase().endsWith(ext)
      );

      const isSpreadsheet = 
        file.type.includes('sheet') || 
        file.type.includes('excel') || 
        file.type.includes('csv') || 
        file.type.includes('opendocument');

      if (isAllowedExtension || isSpreadsheet) {
        uploadFile(file);
      } else {
        alert("Por favor, envie arquivos Excel, CSV ou LibreOffice (ODS/OTS).");
      }
    }
  };

  const uploadFile = (file: File) => {
    setLoading(true);
    const currentFileId = `${Date.now()}-${file.name}`;
    const reader = new FileReader();

    reader.onload = (e) => {
      const data = e.target?.result;
      const workbook = XLSX.read(data, { type: 'array' });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];

      const jsonRows = XLSX.utils.sheet_to_json(sheet);

      if (jsonRows.length > 0) {
        const firstRow = jsonRows[0] as Record<string, any>;
        
        const columns: ColumnMetadata[] = Object.keys(firstRow).map((key) => {
          const value = firstRow[key];
          let inferredType = typeof value;
          return { name: key, type: inferredType, sampleValue: value };
        });

        setFiles((prev) => [...prev, { 
          id: currentFileId, 
          entities: jsonRows, 
          columns: columns 
        }]);
        
        console.log("Upload concluído para o arquivo:", currentFileId, jsonRows, columns);
      }
      setLoading(false);
    };

    reader.readAsArrayBuffer(file);
    return currentFileId;
  };

  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return ( 
    <div className="container-upload-sample-table">
      <div 
        className={`upload-sample-table-window ${isDragging ? 'dragging' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <header className="header-sample-table"/>
          <main className="content-page" onClick={handleClick} style={{ cursor: 'pointer' }}>
            <input 
              type="file" 
              hidden 
              ref={fileInputRef} 
              onChange={(e) => e.target.files && uploadFile(e.target.files[0])}
              accept=".csv, .xlsx, .xls"
            />
            <div className="upload-info">
            <IconContext.Provider value={{ size: "120px" }}>
              <IoMdCloudUpload className={`icon-upload ${loading ? 'spinning' : ''}`}/>
            </IconContext.Provider>
            <p className="text-upload">
              Drag and drop or browse your excel file
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}

export default PageUploadSampleTable;