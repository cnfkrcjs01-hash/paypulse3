import React, { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import StatsCard from './StatsCard';
import PayrollOverview from './PayrollOverview';
import InsuranceOverview from './InsuranceOverview';
import AIInsights from './AIInsights';
import CharacterGuide from '@/components/Characters/CharacterGuide';
import { PayrollData } from '@/types/payroll';
import {
  DollarSign,
  Users,
  TrendingUp,
  Shield,
  Brain,
  FileSpreadsheet,
} from 'lucide-react';

interface DashboardProps {
  data: PayrollData[];
}

const Dashboard: React.FC<DashboardProps> = ({ data }) => {
  const aggregatedData = useMemo(() => {
    if (!data.length) return null;

    const totalEmployees = data.reduce((acc, curr) => acc + curr.summary.totalEmployees, 0);
    const totalPayroll = data.reduce((acc, curr) => acc + curr.summary.totalPayroll, 0);
    const totalDeductions = data.reduce((acc, curr) => acc + curr.summary.totalDeductions, 0);
    const avgSalary = totalEmployees > 0 ? totalPayroll / totalEmployees : 0;

    return {
      totalEmployees,
      totalPayroll,
      totalDeductions,
      avgSalary,
      uploadedFiles: data.length,
    };
  }, [data]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ko-KR', {
      style: 'currency',
      currency: 'KRW',
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">PayPulse 대시보드</h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">AI 기반 인건비 종합 분석 플랫폼</p>
        </div>
        <CharacterGuide variant="welcome" />
      </div>

      {aggregatedData && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="총 직원 수"
            value={`${aggregatedData.totalEmployees.toLocaleString()}명`}
            change="+5.2%"
            trend="up"
            icon={<Users size={24} />}
            color="var(--primary)"
          />
          
          <StatsCard
            title="총 인건비"
            value={formatCurrency(aggregatedData.totalPayroll)}
            change="+12.3%"
            trend="up"
            icon={<DollarSign size={24} />}
            color="var(--accent)"
          />
          
          <StatsCard
            title="평균 급여"
            value={formatCurrency(aggregatedData.avgSalary)}
            change="+3.1%"
            trend="up"
            icon={<TrendingUp size={24} />}
            color="var(--secondary)"
          />
          
          <StatsCard
            title="업로드 파일"
            value={`${aggregatedData.uploadedFiles}개`}
            change="+2"
            trend="up"
            icon={<FileSpreadsheet size={24} />}
            color="var(--primary-light)"
          />
        </div>
      )}

      <Tabs defaultValue="payroll" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="payroll" className="flex items-center gap-2">
            <DollarSign className="h-4 w-4" />
            인건비 분석
          </TabsTrigger>
          <TabsTrigger value="insurance" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            4대보험
          </TabsTrigger>
          <TabsTrigger value="ai-insights" className="flex items-center gap-2">
            <Brain className="h-4 w-4" />
            AI 인사이트
          </TabsTrigger>
          <TabsTrigger value="trends" className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            트렌드 분석
          </TabsTrigger>
        </TabsList>

        <TabsContent value="payroll" className="mt-6">
          <PayrollOverview data={data} />
        </TabsContent>

        <TabsContent value="insurance" className="mt-6">
          <InsuranceOverview data={data} />
        </TabsContent>

        <TabsContent value="ai-insights" className="mt-6">
          <AIInsights data={data} />
        </TabsContent>

        <TabsContent value="trends" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>인건비 트렌드 분석</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <CharacterGuide variant="thinking" />
                <p className="mt-4 text-gray-600">트렌드 분석 기능을 준비중입니다...</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Dashboard;

