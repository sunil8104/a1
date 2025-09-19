import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  TrendingUp, 
  TrendingDown, 
  Clock, 
  Star, 
  Users, 
  DollarSign,
  CheckCircle,
  AlertTriangle,
  Target,
  Calendar,
  MessageSquare,
  FileCheck,
  Award,
  BarChart3,
  LineChart,
  Filter,
  Download,
  RefreshCw
} from 'lucide-react';

interface KPIMetric {
  name: string;
  value: number;
  target: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  change: number;
  status: 'good' | 'warning' | 'critical';
}

interface ReliabilityScore {
  overall: number;
  breakdown: {
    onTimeDelivery: { score: number; weight: number };
    serviceRating: { score: number; weight: number };
    issueResolution: { score: number; weight: number };
    responsiveness: { score: number; weight: number };
    defectRate: { score: number; weight: number };
    reworkRate: { score: number; weight: number };
    repeatReferral: { score: number; weight: number };
    compliance: { score: number; weight: number };
  };
}

const VendorDashboard: React.FC = () => {
  const [timeFilter, setTimeFilter] = useState('30d');
  const [categoryFilter, setCategoryFilter] = useState('all');

  // Mock data for demonstration
  const reliabilityScore: ReliabilityScore = {
    overall: 87.5,
    breakdown: {
      onTimeDelivery: { score: 96, weight: 0.25 },
      serviceRating: { score: 4.7 * 20, weight: 0.20 }, // Convert 4.7/5 to 100 scale
      issueResolution: { score: 85, weight: 0.15 },
      responsiveness: { score: 92, weight: 0.10 },
      defectRate: { score: 99.2, weight: 0.10 }, // Inverted (100 - 0.8% defect rate)
      reworkRate: { score: 99.5, weight: 0.10 }, // Inverted (100 - 0.5% rework rate)
      repeatReferral: { score: 35, weight: 0.05 },
      compliance: { score: 88, weight: 0.05 }
    }
  };

  const executiveMetrics: KPIMetric[] = [
    {
      name: 'On-Time Delivery',
      value: 96,
      target: 95,
      unit: '%',
      trend: 'up',
      change: 2.3,
      status: 'good'
    },
    {
      name: 'Service Rating',
      value: 4.7,
      target: 4.5,
      unit: '/5',
      trend: 'up',
      change: 0.2,
      status: 'good'
    },
    {
      name: 'Conversion Rate',
      value: 23.5,
      target: 22,
      unit: '%',
      trend: 'up',
      change: 1.8,
      status: 'good'
    },
    {
      name: 'CSAT Score',
      value: 88,
      target: 85,
      unit: '%',
      trend: 'stable',
      change: 0.5,
      status: 'good'
    }
  ];

  const operationalMetrics: KPIMetric[] = [
    {
      name: 'First Response Time',
      value: 92,
      target: 90,
      unit: 'score',
      trend: 'up',
      change: 3.2,
      status: 'good'
    },
    {
      name: 'Lead Time to Event',
      value: 14.2,
      target: 15,
      unit: 'days',
      trend: 'down',
      change: -1.8,
      status: 'good'
    },
    {
      name: 'SLA Adherence',
      value: 94.5,
      target: 95,
      unit: '%',
      trend: 'down',
      change: -0.8,
      status: 'warning'
    }
  ];

  const qualityMetrics: KPIMetric[] = [
    {
      name: 'Client Star Rating',
      value: 4.7,
      target: 4.5,
      unit: '/5',
      trend: 'up',
      change: 0.1,
      status: 'good'
    },
    {
      name: 'Defect Rate',
      value: 0.8,
      target: 1,
      unit: '%',
      trend: 'down',
      change: -0.2,
      status: 'good'
    },
    {
      name: 'Rework Rate',
      value: 0.5,
      target: 0.5,
      unit: '%',
      trend: 'stable',
      change: 0,
      status: 'good'
    }
  ];

  const financialMetrics: KPIMetric[] = [
    {
      name: 'Revenue Per Event',
      value: 125000,
      target: 120000,
      unit: '₹',
      trend: 'up',
      change: 4.2,
      status: 'good'
    },
    {
      name: 'Discount Ratio',
      value: 8.5,
      target: 10,
      unit: '%',
      trend: 'down',
      change: -1.5,
      status: 'good'
    }
  ];

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-50';
    if (score >= 75) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good': return 'text-green-600';
      case 'warning': return 'text-yellow-600';
      case 'critical': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const calculateReliabilityScore = () => {
    const { breakdown } = reliabilityScore;
    let total = 0;
    
    Object.entries(breakdown).forEach(([key, value]) => {
      total += value.score * value.weight;
    });
    
    return Math.round(total * 10) / 10;
  };

  return (
    <div className="space-y-6">
      {/* Header with Overall Score */}
      <Card className={`${getScoreColor(reliabilityScore.overall)} border-2`}>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Vendor Reliability Score</h2>
              <p className="text-sm opacity-75">90-day performance overview</p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold">{reliabilityScore.overall}</div>
              <div className="text-sm opacity-75">out of 100</div>
            </div>
          </div>
          
          {/* Score Breakdown */}
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries(reliabilityScore.breakdown).map(([key, value]) => (
              <div key={key} className="text-center">
                <div className="font-semibold">{(value.score * value.weight).toFixed(1)}</div>
                <div className="text-xs opacity-75 capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Executive Tiles */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {executiveMetrics.map((metric) => (
          <Card key={metric.name}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium">{metric.name}</h3>
                <Badge className={getStatusColor(metric.status)}>
                  {metric.status}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold">
                    {metric.unit === '₹' ? `₹${(metric.value / 1000).toFixed(0)}K` : `${metric.value}${metric.unit}`}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Target: {metric.unit === '₹' ? `₹${(metric.target / 1000).toFixed(0)}K` : `${metric.target}${metric.unit}`}
                  </div>
                </div>
                <div className={`flex items-center ${metric.trend === 'up' ? 'text-green-600' : metric.trend === 'down' ? 'text-red-600' : 'text-gray-600'}`}>
                  {metric.trend === 'up' ? <TrendingUp className="h-4 w-4" /> : 
                   metric.trend === 'down' ? <TrendingDown className="h-4 w-4" /> : 
                   <div className="w-4 h-4" />}
                  <span className="text-xs ml-1">{metric.change > 0 ? '+' : ''}{metric.change}%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <select 
            value={timeFilter} 
            onChange={(e) => setTimeFilter(e.target.value)}
            className="px-3 py-2 border border-input bg-background rounded-lg"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          <select 
            value={categoryFilter} 
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 border border-input bg-background rounded-lg"
          >
            <option value="all">All Categories</option>
            <option value="venue">Venues</option>
            <option value="photography">Photography</option>
            <option value="catering">Catering</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Detailed Metrics Tabs */}
      <Tabs defaultValue="operational" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="operational">Operational</TabsTrigger>
          <TabsTrigger value="quality">Quality</TabsTrigger>
          <TabsTrigger value="customer">Customer</TabsTrigger>
          <TabsTrigger value="financial">Financial</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
        </TabsList>

        <TabsContent value="operational" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {operationalMetrics.map((metric) => (
              <Card key={metric.name}>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    {metric.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-3xl font-bold">
                      {metric.unit === '₹' ? `₹${(metric.value / 1000).toFixed(0)}K` : `${metric.value}${metric.unit}`}
                    </div>
                    <Badge className={getStatusColor(metric.status)}>
                      {metric.status}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground mb-3">
                    Target: {metric.unit === '₹' ? `₹${(metric.target / 1000).toFixed(0)}K` : `${metric.target}${metric.unit}`}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className={`flex items-center ${metric.trend === 'up' ? 'text-green-600' : metric.trend === 'down' ? 'text-red-600' : 'text-gray-600'}`}>
                      {metric.trend === 'up' ? <TrendingUp className="h-4 w-4" /> : 
                       metric.trend === 'down' ? <TrendingDown className="h-4 w-4" /> : 
                       <div className="w-4 h-4" />}
                      <span className="text-sm ml-1">{metric.change > 0 ? '+' : ''}{metric.change}%</span>
                    </div>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Formula Explanations */}
          <Card>
            <CardHeader>
              <CardTitle>Formula Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="font-medium">On-Time Delivery (OTD)</p>
                <p className="text-sm text-muted-foreground">OTD = (on-time services / total services) × 100</p>
                <p className="text-sm">Current: (240 / 250) × 100 = 96%</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="font-medium">First Response Time Score (FRS)</p>
                <p className="text-sm text-muted-foreground">FRS = min((target hrs / actual hrs) × 100, 100)</p>
                <p className="text-sm">Current: min((2 / 2.2) × 100, 100) = 91%</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="quality" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {qualityMetrics.map((metric) => (
              <Card key={metric.name}>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Star className="h-5 w-5" />
                    {metric.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-3xl font-bold">
                      {metric.value}{metric.unit}
                    </div>
                    <Badge className={getStatusColor(metric.status)}>
                      {metric.status}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground mb-3">
                    Target: {metric.target}{metric.unit}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className={`flex items-center ${metric.trend === 'up' ? 'text-green-600' : metric.trend === 'down' ? 'text-red-600' : 'text-gray-600'}`}>
                      {metric.trend === 'up' ? <TrendingUp className="h-4 w-4" /> : 
                       metric.trend === 'down' ? <TrendingDown className="h-4 w-4" /> : 
                       <div className="w-4 h-4" />}
                      <span className="text-sm ml-1">{metric.change > 0 ? '+' : ''}{metric.change}%</span>
                    </div>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Quality Trends Chart Placeholder */}
          <Card>
            <CardHeader>
              <CardTitle>Quality Trends (Last 90 Days)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <LineChart className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500">Quality metrics trend chart</p>
                  <p className="text-sm text-gray-400">Chart.js integration would render here</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="customer" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Customer Satisfaction
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-2">88%</div>
                <div className="text-sm text-muted-foreground mb-4">CSAT Score (Target: ≥85%)</div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Excellent (5★)</span>
                    <span>65%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Good (4★)</span>
                    <span>23%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Average (3★)</span>
                    <span>8%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Poor (1-2★)</span>
                    <span>4%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Repeat & Referrals
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-2">35%</div>
                <div className="text-sm text-muted-foreground mb-4">Repeat/Referral Rate (Target: ≥30%)</div>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Repeat Customers</span>
                      <span>22%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{width: '22%'}}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Referrals</span>
                      <span>13%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{width: '13%'}}></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* NPS Score */}
          <Card>
            <CardHeader>
              <CardTitle>Net Promoter Score (NPS)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-3xl font-bold text-green-600">+42</div>
                  <div className="text-sm text-muted-foreground">Excellent NPS Score</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-green-600">↑ +5 vs last month</div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-lg font-semibold text-red-600">8%</div>
                  <div className="text-xs text-muted-foreground">Detractors (0-6)</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-yellow-600">40%</div>
                  <div className="text-xs text-muted-foreground">Passives (7-8)</div>
                </div>
                <div>
                  <div className="text-lg font-semibold text-green-600">52%</div>
                  <div className="text-xs text-muted-foreground">Promoters (9-10)</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="financial" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {financialMetrics.map((metric) => (
              <Card key={metric.name}>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <DollarSign className="h-5 w-5" />
                    {metric.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-3xl font-bold">
                      {metric.unit === '₹' ? `₹${(metric.value / 1000).toFixed(0)}K` : `${metric.value}${metric.unit}`}
                    </div>
                    <Badge className={getStatusColor(metric.status)}>
                      {metric.status}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground mb-3">
                    Target: {metric.unit === '₹' ? `₹${(metric.target / 1000).toFixed(0)}K` : `${metric.target}${metric.unit}`}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className={`flex items-center ${metric.trend === 'up' ? 'text-green-600' : metric.trend === 'down' ? 'text-red-600' : 'text-gray-600'}`}>
                      {metric.trend === 'up' ? <TrendingUp className="h-4 w-4" /> : 
                       metric.trend === 'down' ? <TrendingDown className="h-4 w-4" /> : 
                       <div className="w-4 h-4" />}
                      <span className="text-sm ml-1">{metric.change > 0 ? '+' : ''}{metric.change}%</span>
                    </div>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Revenue Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle>Revenue Breakdown (This Month)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">₹15.2L</div>
                  <div className="text-sm text-muted-foreground">Total Revenue</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">₹12.5L</div>
                  <div className="text-sm text-muted-foreground">Net Revenue</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">12</div>
                  <div className="text-sm text-muted-foreground">Events Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">₹1.04L</div>
                  <div className="text-sm text-muted-foreground">Avg Event Value</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compliance" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileCheck className="h-5 w-5" />
                  Document Completeness
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-2">95%</div>
                <div className="text-sm text-muted-foreground mb-4">Contract & Document Accuracy</div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Contracts Complete</span>
                    <span className="text-green-600">✓ 98%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Insurance Updated</span>
                    <span className="text-green-600">✓ 100%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Licenses Valid</span>
                    <span className="text-yellow-600">⚠ 85%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5" />
                  GST & Invoice Accuracy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-2">98.5%</div>
                <div className="text-sm text-muted-foreground mb-4">Tax Compliance Rate</div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>GST Filed On Time</span>
                    <span className="text-green-600">✓ 100%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Invoice Accuracy</span>
                    <span className="text-green-600">✓ 97%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Payment Terms Met</span>
                    <span className="text-green-600">✓ 99%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Sustainability Compliance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-2">88%</div>
                <div className="text-sm text-muted-foreground mb-4">Environmental Standards (Target: 85-95%)</div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Waste Management</span>
                    <span className="text-green-600">✓ 92%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Energy Efficiency</span>
                    <span className="text-yellow-600">⚠ 78%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Local Sourcing</span>
                    <span className="text-green-600">✓ 95%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Compliance Alerts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-yellow-600" />
                Compliance Alerts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                  <div>
                    <p className="font-medium text-yellow-800">License Renewal Due</p>
                    <p className="text-sm text-yellow-600">Business license expires in 15 days</p>
                  </div>
                  <Button variant="outline" size="sm">
                    Renew Now
                  </Button>
                </div>
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div>
                    <p className="font-medium text-blue-800">Energy Audit Scheduled</p>
                    <p className="text-sm text-blue-600">Sustainability compliance review on March 20</p>
                  </div>
                  <Button variant="outline" size="sm">
                    Prepare
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Action Items */}
      <Card>
        <CardHeader>
          <CardTitle>Recommended Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <p className="font-medium">Improve SLA Adherence</p>
                <p className="text-sm text-muted-foreground">Currently at 94.5%, target is 95%</p>
              </div>
              <Button className="bg-gradient-to-r from-pink-500 to-purple-600">
                View Plan
              </Button>
            </div>
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <p className="font-medium">Energy Efficiency Training</p>
                <p className="text-sm text-muted-foreground">Boost sustainability compliance score</p>
              </div>
              <Button variant="outline">
                Enroll
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default VendorDashboard;