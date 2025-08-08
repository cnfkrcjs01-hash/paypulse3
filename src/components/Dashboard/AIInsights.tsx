import React from 'react';
import { PayrollData } from '@/types/payroll';

type Props = { data: PayrollData[] };

const AIInsights: React.FC<Props> = ({ data }) => {
  return (
    <div>
      <h3 className="text-lg font-semibold mb-2">AI 인사이트</h3>
      업로드된 파일: {data.length}개
    </div>
  );
};

export default AIInsights;

