import React from 'react';
import { PayrollData } from '@/types/payroll';

type PayrollCalculatorProps = { data: PayrollData[] };

const PayrollCalculator: React.FC<PayrollCalculatorProps> = ({ data }) => {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">인건비 계산</h2>
      <div>데이터 개수: {data.length}</div>
    </div>
  );
};

export default PayrollCalculator;

