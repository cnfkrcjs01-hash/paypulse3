import React from 'react';
import { PayrollData } from '@/types/payroll';

type FileUploadManagerProps = {
  existingFiles: PayrollData[];
  onFilesUpdate: (files: PayrollData[]) => void;
};

const FileUploadManager: React.FC<FileUploadManagerProps> = ({ existingFiles, onFilesUpdate }) => {
  const handleMockAdd = () => {
    const sampleEmployeeId = `emp-${Date.now()}`;
    const sample: PayrollData = {
      fileName: `sample-${new Date().toISOString().slice(0, 10)}.json`,
      uploadDate: new Date().toISOString(),
      employees: [
        {
          id: sampleEmployeeId,
          name: '홍길동',
          employeeNumber: 'E001',
          department: '총무',
          position: '사원',
          hireDate: '2023-01-01',
          residentNumber: '900101-1234567',
          accountInfo: { bank: '국민', accountNumber: '123-456-7890' },
        },
      ],
      payrollItems: [
        {
          id: `pay-${Date.now()}`,
          employeeId: sampleEmployeeId,
          paymentDate: new Date().toISOString().slice(0, 10),
          basicSalary: 3000000,
          allowances: {
            position: 100000,
            meal: 200000,
            transportation: 100000,
            overtime: 0,
            nightShift: 0,
            holiday: 0,
            other: 0,
          },
          insurance: {
            nationalPension: 0,
            healthInsurance: 0,
            employmentInsurance: 0,
            industrialAccident: 0,
          },
          taxes: {
            incomeTax: 0,
            localIncomeTax: 0,
          },
          totalGross: 3400000,
          totalDeduction: 100000,
          netPay: 3300000,
        },
      ],
      summary: {
        totalEmployees: 1,
        totalPayroll: 3400000,
        totalDeductions: 100000,
        totalNetPay: 3300000,
      },
    };
    const next: PayrollData[] = [...existingFiles, sample];
    onFilesUpdate(next);
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">파일 업로드</h2>
      <button onClick={handleMockAdd} className="px-3 py-1 border rounded">
        더미 데이터 추가
      </button>
    </div>
  );
};

export default FileUploadManager;

