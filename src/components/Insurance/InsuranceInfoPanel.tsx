import React from 'react';

type Props = { type: 'rates' | 'info' | 'tips' };

const InsuranceInfoPanel: React.FC<Props> = ({ type }) => {
  if (type === 'rates') {
    return (
      <div className="space-y-2">
        <h3 className="text-lg font-semibold">2024년 기준 요율 안내 (예시)</h3>
        <ul className="list-disc pl-5 text-sm text-gray-700">
          <li>국민연금: 4.5% (직원 부담분)</li>
          <li>건강보험: 3.545% (직원 부담분)</li>
          <li>장기요양: 건강보험료의 40세 이상 적용(예: 0.4091%)</li>
          <li>고용보험: 0.9% (직원 부담분)</li>
          <li>산재보험: 업종별 상이 (회사 100% 부담)</li>
        </ul>
        <p className="text-xs text-gray-500">실제 요율은 변경될 수 있으니 공식 고시를 참고하세요.</p>
      </div>
    );
  }

  if (type === 'info') {
    return (
      <div className="space-y-2">
        <h3 className="text-lg font-semibold">깨알정보</h3>
        <ul className="list-disc pl-5 text-sm text-gray-700">
          <li>국민연금은 상·하한 기준소득월액이 적용됩니다.</li>
          <li>장기요양보험은 건강보험료를 기준으로 산정됩니다.</li>
          <li>산재보험료는 업종별 요율표에 따르며 회사 전액 부담입니다.</li>
        </ul>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <h3 className="text-lg font-semibold">절약 팁</h3>
      <ul className="list-disc pl-5 text-sm text-gray-700">
        <li>비과세 항목을 적절히 활용해 실수령액을 높일 수 있습니다.</li>
        <li>부양가족 공제 등 연말정산 항목을 점검하세요.</li>
        <li>업종 산재요율을 주기적으로 확인해 적정 신고를 유지하세요.</li>
      </ul>
    </div>
  );
};

export default InsuranceInfoPanel;

