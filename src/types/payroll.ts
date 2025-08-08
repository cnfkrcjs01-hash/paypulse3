export interface Employee {
  id: string;
  name: string;
  employeeNumber: string;
  department: string;
  position: string;
  hireDate: string;
  residentNumber?: string;
  accountInfo?: {
    bank: string;
    accountNumber: string;
  };
}

export interface PayrollItem {
  id: string;
  employeeId: string;
  paymentDate: string;
  basicSalary: number;
  allowances: {
    position: number;
    meal: number;
    transportation: number;
    overtime: number;
    nightShift: number;
    holiday: number;
    other: number;
  };
  insurance: {
    nationalPension: number;
    healthInsurance: number;
    employmentInsurance: number;
    industrialAccident: number;
  };
  taxes: {
    incomeTax: number;
    localIncomeTax: number;
  };
  totalGross: number;
  totalDeduction: number;
  netPay: number;
}

export interface PayrollData {
  fileName: string;
  uploadDate: string;
  employees: Employee[];
  payrollItems: PayrollItem[];
  summary: {
    totalEmployees: number;
    totalPayroll: number;
    totalDeductions: number;
    totalNetPay: number;
  };
}

export interface InsuranceRates {
  nationalPension: number; // 4.5%
  healthInsurance: number; // 3.545%
  longTermCare: number; // 0.4091%
  employmentInsurance: number; // 0.9%
  industrialAccident: number; // 업종별 상이
}

