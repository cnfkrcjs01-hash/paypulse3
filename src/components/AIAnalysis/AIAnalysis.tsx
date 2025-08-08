import React from 'react';
import { PayrollData } from '@/types/payroll';

type AIAnalysisProps = { data: PayrollData[] };

const AIAnalysis: React.FC<AIAnalysisProps> = ({ data }) => {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">AI 분석</h2>
      데이터 개수: {data.length}
    </div>
  );
};

export default AIAnalysis;

