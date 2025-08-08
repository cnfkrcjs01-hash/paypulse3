import React from 'react';
import { PayrollData } from '@/types/payroll';

type Props = { data: PayrollData[] };

const PayrollOverview: React.FC<Props> = ({ data }) => {
  const totalPayroll = data.reduce((acc, curr) => acc + curr.summary.totalPayroll, 0);
  return (
    <div>
      <h3 className="text-lg font-semibold mb-2">인건비 개요</h3>
      총 인건비: {totalPayroll.toLocaleString()}원
    </div>
  );
};

export default PayrollOverview;

