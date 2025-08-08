import React from 'react';
import { PayrollData } from '@/types/payroll';

type Props = { data: PayrollData[] };

const InsuranceOverview: React.FC<Props> = ({ data }) => {
  const totalDeductions = data.reduce((acc, curr) => acc + curr.summary.totalDeductions, 0);
  return (
    <div>
      <h3 className="text-lg font-semibold mb-2">4대보험 개요</h3>
      총 공제액: {totalDeductions.toLocaleString()}원
    </div>
  );
};

export default InsuranceOverview;

