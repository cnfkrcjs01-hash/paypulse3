import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import CharacterGuide from '@/components/Characters/CharacterGuide';
import { PayrollData } from '@/types/payroll';
import { Upload, FileSpreadsheet, Trash2, CheckCircle, AlertTriangle } from 'lucide-react';
import { useDropzone } from 'react-dropzone';
import * as XLSX from 'xlsx';

interface FileUploadManagerProps {
  onFilesUpdate: (files: PayrollData[]) => void;
  existingFiles: PayrollData[];
}

const FileUploadManager: React.FC<FileUploadManagerProps> = ({ onFilesUpdate, existingFiles }) => {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const parseExcelFile = useCallback(async (file: File): Promise<PayrollData> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = (e) => {
        try {
          const data = new Uint8Array(e.target?.result as ArrayBuffer);
          const workbook = XLSX.read(data, { type: 'array' });
          const sheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[sheetName];
          const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

          const employees: PayrollData['employees'] = [];
          const payrollItems: PayrollData['payrollItems'] = [];
          let totalPayroll = 0;
          let totalDeductions = 0;

          for (let i = 1; i < jsonData.length; i++) {
            const row = jsonData[i] as any[];
            if (row && row.length > 5) {
              const employee = {
                id: `emp_${i}`,
                name: row[0] || `직원${i}`,
                employeeNumber: row[1] || `${i}`,
                department: row[2] || '일반',
                position: row[3] || '사원',
                hireDate: row[4] || new Date().toISOString().split('T')[0],
              };

              const payrollItem = {
                id: `pay_${i}`,
                employeeId: employee.id,
                paymentDate: new Date().toISOString().split('T')[0],
                basicSalary: parseFloat(row[5]) || 0,
                allowances: {
                  position: parseFloat(row[6]) || 0,
                  meal: parseFloat(row[7]) || 0,
                  transportation: parseFloat(row[8]) || 0,
                  overtime: parseFloat(row[9]) || 0,
                  nightShift: 0,
                  holiday: 0,
                  other: 0,
                },
                insurance: {
                  nationalPension: parseFloat(row[10]) || 0,
                  healthInsurance: parseFloat(row[11]) || 0,
                  employmentInsurance: parseFloat(row[12]) || 0,
                  industrialAccident: parseFloat(row[13]) || 0,
                },
                taxes: {
                  incomeTax: parseFloat(row[14]) || 0,
                  localIncomeTax: parseFloat(row[15]) || 0,
                },
                totalGross: 0,
                totalDeduction: 0,
                netPay: 0,
              };

              payrollItem.totalGross = payrollItem.basicSalary +
                Object.values(payrollItem.allowances).reduce((a, b) => a + b, 0);
              payrollItem.totalDeduction =
                Object.values(payrollItem.insurance).reduce((a, b) => a + b, 0) +
                Object.values(payrollItem.taxes).reduce((a, b) => a + b, 0);
              payrollItem.netPay = payrollItem.totalGross - payrollItem.totalDeduction;

              employees.push(employee as any);
              payrollItems.push(payrollItem as any);
              totalPayroll += payrollItem.totalGross;
              totalDeductions += payrollItem.totalDeduction;
            }
          }

          const payrollData: PayrollData = {
            fileName: file.name,
            uploadDate: new Date().toISOString(),
            employees,
            payrollItems,
            summary: {
              totalEmployees: employees.length,
              totalPayroll,
              totalDeductions,
              totalNetPay: totalPayroll - totalDeductions,
            },
          };

          resolve(payrollData);
        } catch (error) {
          reject(new Error('파일 파싱 중 오류가 발생했습니다.'));
        }
      };

      reader.onerror = () => reject(new Error('파일 읽기 실패'));
      reader.readAsArrayBuffer(file);
    });
  }, []);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;
    setUploading(true);
    setUploadError(null);
    try {
      const newFiles: PayrollData[] = [];
      for (const file of acceptedFiles) {
        const payrollData = await parseExcelFile(file);
        newFiles.push(payrollData);
      }
      const updatedFiles = [...existingFiles, ...newFiles];
      onFilesUpdate(updatedFiles);
    } catch (error) {
      setUploadError(error instanceof Error ? error.message : '업로드 실패');
    } finally {
      setUploading(false);
    }
  }, [existingFiles, onFilesUpdate, parseExcelFile]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/vnd.ms-excel': ['.xls'],
    },
    multiple: true,
  });

  const removeFile = (fileName: string) => {
    const updatedFiles = existingFiles.filter((file) => file.fileName !== fileName);
    onFilesUpdate(updatedFiles);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">통합 업로드 관리</h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">엑셀 파일을 업로드하면 누적 분석됩니다</p>
        </div>
        <CharacterGuide variant="waiting" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5 text-orange-500" />
            파일 업로드
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
              isDragActive ? 'border-orange-500 bg-orange-50' : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            <input {...getInputProps()} />
            <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            {uploading ? (
              <p className="text-lg text-orange-600">업로드 중...</p>
            ) : isDragActive ? (
              <p className="text-lg text-orange-600">파일을 여기에 놓아주세요!</p>
            ) : (
              <div>
                <p className="text-lg text-gray-600 mb-2">엑셀 파일을 드래그하거나 클릭하여 업로드하세요</p>
                <p className="text-sm text-gray-500">지원 형식: .xlsx, .xls (여러 파일 동시 업로드 가능)</p>
              </div>
            )}
          </div>

          {uploadError && (
            <Alert className="mt-4">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>{uploadError}</AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileSpreadsheet className="h-5 w-5 text-blue-500" />
            업로드된 파일 ({existingFiles.length}개)
          </CardTitle>
        </CardHeader>
        <CardContent>
          {existingFiles.length === 0 ? (
            <div className="text-center py-8">
              <CharacterGuide variant="waiting" message="아직 업로드된 파일이 없어요!" />
            </div>
          ) : (
            <div className="space-y-4">
              {existingFiles.map((file) => (
                <div key={file.fileName} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileSpreadsheet className="h-8 w-8 text-green-500" />
                    <div>
                      <h3 className="font-medium text-gray-900 dark:text-white">{file.fileName}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">업로드: {new Date(file.uploadDate).toLocaleDateString('ko-KR')}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="outline">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      {file.summary.totalEmployees}명
                    </Badge>
                    <Badge variant="outline">{(file.summary.totalPayroll / 1000000).toFixed(1)}백만원</Badge>
                    <Button variant="outline" size="sm" onClick={() => removeFile(file.fileName)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default FileUploadManager;

