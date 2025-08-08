import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import CharacterGuide from '@/components/Characters/CharacterGuide';
import InsuranceInfoPanel from './InsuranceInfoPanel';
import { InsuranceRates } from '@/types/payroll';
import { Calculator, Shield, Lightbulb } from 'lucide-react';

const CURRENT_RATES: InsuranceRates = {
  nationalPension: 4.5,
  healthInsurance: 3.545,
  longTermCare: 0.4091,
  employmentInsurance: 0.9,
  industrialAccident: 0.7, // 기본값, 업종별 상이
};

const InsuranceCalculator: React.FC = () => {
  const [salary, setSalary] = useState<string>('');
  const [age, setAge] = useState<string>('');
  const [industryType, setIndustryType] = useState<string>('general');
  const [calculatedResults, setCalculatedResults] = useState<any>(null);

  const calculateInsurance = () => {
    const monthlySalary = parseFloat(salary);
    const employeeAge = parseInt(age);

    if (!monthlySalary || monthlySalary <= 0) return;

    // 국민연금 (상한액 적용)
    const pensionBase = Math.min(monthlySalary, 5530000); // 2024년 기준
    const nationalPension = Math.round(pensionBase * (CURRENT_RATES.nationalPension / 100));

    // 건강보험
    const healthInsurance = Math.round(monthlySalary * (CURRENT_RATES.healthInsurance / 100));

    // 장기요양보험 (40세 이상만)
    const longTermCare = employeeAge >= 40
      ? Math.round(healthInsurance * (CURRENT_RATES.longTermCare / 100))
      : 0;

    // 고용보험
    const employmentInsurance = Math.round(monthlySalary * (CURRENT_RATES.employmentInsurance / 100));

    // 산재보험 (회사 부담)
    const industrialAccident = Math.round(monthlySalary * (CURRENT_RATES.industrialAccident / 100));

    const totalEmployee = nationalPension + healthInsurance + longTermCare + employmentInsurance;
    const totalEmployer = nationalPension + healthInsurance + longTermCare + employmentInsurance + industrialAccident;

    setCalculatedResults({
      salary: monthlySalary,
      nationalPension,
      healthInsurance,
      longTermCare,
      employmentInsurance,
      industrialAccident,
      totalEmployee,
      totalEmployer,
      netPay: monthlySalary - totalEmployee,
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ko-KR').format(amount) + '원';
  };

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">4대보험 스마트 계산기</h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">실시간 요율 적용 + 깨알정보까지!</p>
        </div>
        <CharacterGuide variant="calculator" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 계산기 입력부 */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5 text-orange-500" />
              급여 정보 입력
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="salary">월 급여액 (원)</Label>
              <Input
                id="salary"
                type="number"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                placeholder="3000000"
                className="text-right"
              />
            </div>

            <div>
              <Label htmlFor="age">나이</Label>
              <Input
                id="age"
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="35"
              />
            </div>

            <div>
              <Label htmlFor="industry">업종</Label>
              <select
                id="industry"
                value={industryType}
                onChange={(e) => setIndustryType(e.target.value)}
                className="w-full p-2 border rounded-md"
              >
                <option value="general">일반 사업장</option>
                <option value="construction">건설업</option>
                <option value="manufacturing">제조업</option>
                <option value="service">서비스업</option>
              </select>
            </div>

            <Button onClick={calculateInsurance} className="w-full bg-orange-500 hover:bg-orange-600" disabled={!salary || !age}>
              계산하기
            </Button>
          </CardContent>
        </Card>

        {/* 계산 결과 */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-blue-500" />
              4대보험 계산 결과
            </CardTitle>
          </CardHeader>
          <CardContent>
            {calculatedResults ? (
              <div className="space-y-6">
                {/* 요약 */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-blue-800">직원 부담액</h3>
                    <p className="text-2xl font-bold text-blue-600">{formatCurrency(calculatedResults.totalEmployee)}</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-green-800">실수령액</h3>
                    <p className="text-2xl font-bold text-green-600">{formatCurrency(calculatedResults.netPay)}</p>
                  </div>
                </div>

                {/* 세부 내역 */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="font-medium">국민연금 (4.5%)</span>
                    <Badge variant="outline">{formatCurrency(calculatedResults.nationalPension)}</Badge>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="font-medium">건강보험 (3.545%)</span>
                    <Badge variant="outline">{formatCurrency(calculatedResults.healthInsurance)}</Badge>
                  </div>
                  {calculatedResults.longTermCare > 0 && (
                    <div className="flex justify-between items-center py-2 border-b">
                      <span className="font-medium">장기요양보험 (40세 이상)</span>
                      <Badge variant="outline">{formatCurrency(calculatedResults.longTermCare)}</Badge>
                    </div>
                  )}
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="font-medium">고용보험 (0.9%)</span>
                    <Badge variant="outline">{formatCurrency(calculatedResults.employmentInsurance)}</Badge>
                  </div>
                </div>

                <Alert>
                  <Lightbulb className="h-4 w-4" />
                  <AlertDescription>
                    산재보험은 회사에서 100% 부담하므로 직원 급여에서 공제되지 않습니다.
                    ({formatCurrency(calculatedResults.industrialAccident)} - 회사 부담)
                  </AlertDescription>
                </Alert>
              </div>
            ) : (
              <div className="text-center py-8">
                <CharacterGuide variant="waiting" />
                <p className="mt-4 text-gray-600">급여 정보를 입력하고 계산해보세요!</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* 보험 정보 패널 */}
      <Tabs defaultValue="rates" className="w-full">
        <TabsList>
          <TabsTrigger value="rates">현재 요율</TabsTrigger>
          <TabsTrigger value="info">깨알정보</TabsTrigger>
          <TabsTrigger value="tips">절약 팁</TabsTrigger>
        </TabsList>

        <TabsContent value="rates">
          <InsuranceInfoPanel type="rates" />
        </TabsContent>

        <TabsContent value="info">
          <InsuranceInfoPanel type="info" />
        </TabsContent>

        <TabsContent value="tips">
          <InsuranceInfoPanel type="tips" />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default InsuranceCalculator;

