import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { 
  CreditCard, 
  Wallet, 
  Smartphone, 
  Building2, 
  Shield, 
  CheckCircle,
  AlertCircle,
  Clock,
  IndianRupee,
  QrCode,
  Banknote,
  Lock,
  ArrowRight,
  Receipt,
  Download
} from 'lucide-react';

interface PaymentMethod {
  id: string;
  name: string;
  type: 'card' | 'upi' | 'netbanking' | 'wallet' | 'emi';
  icon: React.ReactNode;
  processingFee: number;
  processingTime: string;
  available: boolean;
}

interface Transaction {
  id: string;
  amount: number;
  vendor: string;
  service: string;
  method: string;
  status: 'success' | 'pending' | 'failed';
  date: Date;
  transactionId: string;
}

const PaymentGateway: React.FC = () => {
  const [selectedMethod, setSelectedMethod] = useState<string>('');
  const [amount, setAmount] = useState<number>(0);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [paymentStep, setPaymentStep] = useState<'select' | 'details' | 'confirm' | 'success'>('select');

  // Payment Methods
  const paymentMethods: PaymentMethod[] = [
    {
      id: 'card',
      name: 'Credit/Debit Card',
      type: 'card',
      icon: <CreditCard className="h-6 w-6" />,
      processingFee: 2.5,
      processingTime: 'Instant',
      available: true
    },
    {
      id: 'upi',
      name: 'UPI (GPay, PhonePe, Paytm)',
      type: 'upi',
      icon: <Smartphone className="h-6 w-6" />,
      processingFee: 0,
      processingTime: 'Instant',
      available: true
    },
    {
      id: 'netbanking',
      name: 'Net Banking',
      type: 'netbanking',
      icon: <Building2 className="h-6 w-6" />,
      processingFee: 1.5,
      processingTime: 'Instant',
      available: true
    },
    {
      id: 'wallet',
      name: 'Digital Wallets',
      type: 'wallet',
      icon: <Wallet className="h-6 w-6" />,
      processingFee: 1.0,
      processingTime: 'Instant',
      available: true
    },
    {
      id: 'emi',
      name: 'EMI Options',
      type: 'emi',
      icon: <Banknote className="h-6 w-6" />,
      processingFee: 3.0,
      processingTime: '1-2 days',
      available: true
    }
  ];

  // Mock transaction history
  const transactions: Transaction[] = [
    {
      id: 'TXN001',
      amount: 50000,
      vendor: 'Royal Palace Gardens',
      service: 'Venue Booking Advance',
      method: 'UPI',
      status: 'success',
      date: new Date('2024-01-20'),
      transactionId: 'RZP_TXN_001234567890'
    },
    {
      id: 'TXN002',
      amount: 25000,
      vendor: 'Capture Moments Studio',
      service: 'Photography Package',
      method: 'Credit Card',
      status: 'success',
      date: new Date('2024-01-18'),
      transactionId: 'RZP_TXN_001234567891'
    },
    {
      id: 'TXN003',
      amount: 15000,
      vendor: 'Spice Garden Catering',
      service: 'Catering Advance',
      method: 'Net Banking',
      status: 'pending',
      date: new Date('2024-01-25'),
      transactionId: 'RZP_TXN_001234567892'
    }
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'failed':
        return <AlertCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const calculateTotal = (baseAmount: number, method: PaymentMethod) => {
    const processingFee = (baseAmount * method.processingFee) / 100;
    return baseAmount + processingFee;
  };

  const handlePayment = () => {
    setPaymentStep('success');
    // Simulate payment processing
    setTimeout(() => {
      setPaymentStep('select');
      setShowPaymentForm(false);
      setSelectedMethod('');
      setAmount(0);
    }, 3000);
  };

  if (paymentStep === 'success') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="text-center p-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h2>
            <p className="text-gray-600 mb-4">
              Your payment of {formatCurrency(amount)} has been processed successfully.
            </p>
            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <p className="text-sm text-gray-600">Transaction ID</p>
              <p className="font-mono text-sm">RZP_TXN_{Date.now()}</p>
            </div>
            <Button className="w-full mb-2">
              <Receipt className="h-4 w-4 mr-2" />
              Download Receipt
            </Button>
            <Button variant="outline" className="w-full">
              Continue Shopping
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Payment Gateway</h1>
          <p className="text-gray-600">Secure payments powered by Razorpay & Paytm</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Payment Methods */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-green-600" />
                  Choose Payment Method
                </CardTitle>
                <CardDescription>
                  All transactions are secured with 256-bit SSL encryption
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {paymentMethods.map((method) => (
                  <div
                    key={method.id}
                    onClick={() => setSelectedMethod(method.id)}
                    className={`p-4 border rounded-lg cursor-pointer transition-all ${
                      selectedMethod === method.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    } ${!method.available ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="text-blue-600">{method.icon}</div>
                        <div>
                          <h3 className="font-medium text-gray-900">{method.name}</h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span>Fee: {method.processingFee}%</span>
                            <span>•</span>
                            <span>{method.processingTime}</span>
                          </div>
                        </div>
                      </div>
                      {method.available ? (
                        <Badge variant="outline" className="text-green-600">
                          Available
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-red-600">
                          Unavailable
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}

                {selectedMethod && (
                  <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-3">Payment Amount</h4>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Enter Amount (₹)
                        </label>
                        <Input
                          type="number"
                          placeholder="Enter amount"
                          value={amount || ''}
                          onChange={(e) => setAmount(Number(e.target.value))}
                          className="w-full"
                        />
                      </div>
                      
                      {amount > 0 && (
                        <div className="bg-white p-3 rounded border">
                          <div className="flex justify-between text-sm">
                            <span>Base Amount:</span>
                            <span>{formatCurrency(amount)}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>Processing Fee ({paymentMethods.find(m => m.id === selectedMethod)?.processingFee}%):</span>
                            <span>{formatCurrency((amount * (paymentMethods.find(m => m.id === selectedMethod)?.processingFee || 0)) / 100)}</span>
                          </div>
                          <hr className="my-2" />
                          <div className="flex justify-between font-medium">
                            <span>Total Amount:</span>
                            <span>{formatCurrency(calculateTotal(amount, paymentMethods.find(m => m.id === selectedMethod)!))}</span>
                          </div>
                        </div>
                      )}
                      
                      <Button 
                        className="w-full" 
                        disabled={!amount || amount <= 0}
                        onClick={() => setPaymentStep('details')}
                      >
                        <Lock className="h-4 w-4 mr-2" />
                        Proceed to Pay {amount > 0 ? formatCurrency(calculateTotal(amount, paymentMethods.find(m => m.id === selectedMethod)!)) : ''}
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Payment Form */}
            {paymentStep === 'details' && selectedMethod === 'card' && (
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Card Details</CardTitle>
                  <CardDescription>Enter your card information securely</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Card Number
                    </label>
                    <Input placeholder="1234 5678 9012 3456" />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Expiry Date
                      </label>
                      <Input placeholder="MM/YY" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        CVV
                      </label>
                      <Input placeholder="123" type="password" />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Cardholder Name
                    </label>
                    <Input placeholder="John Doe" />
                  </div>
                  
                  <Button className="w-full" onClick={handlePayment}>
                    <ArrowRight className="h-4 w-4 mr-2" />
                    Pay {formatCurrency(calculateTotal(amount, paymentMethods.find(m => m.id === selectedMethod)!))}
                  </Button>
                </CardContent>
              </Card>
            )}

            {paymentStep === 'details' && selectedMethod === 'upi' && (
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>UPI Payment</CardTitle>
                  <CardDescription>Pay using your UPI ID or scan QR code</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <div className="w-48 h-48 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <QrCode className="h-24 w-24 text-gray-400" />
                    </div>
                    <p className="text-sm text-gray-600 mb-4">
                      Scan QR code with any UPI app
                    </p>
                  </div>
                  
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-300" />
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-2 bg-white text-gray-500">OR</span>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      UPI ID
                    </label>
                    <Input placeholder="yourname@paytm" />
                  </div>
                  
                  <Button className="w-full" onClick={handlePayment}>
                    <ArrowRight className="h-4 w-4 mr-2" />
                    Pay {formatCurrency(calculateTotal(amount, paymentMethods.find(m => m.id === selectedMethod)!))}
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Transaction History */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>Your payment history</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {transactions.map((transaction) => (
                    <div key={transaction.id} className="border rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(transaction.status)}
                          <span className="text-sm font-medium">
                            {formatCurrency(transaction.amount)}
                          </span>
                        </div>
                        <Badge className={getStatusColor(transaction.status)}>
                          {transaction.status}
                        </Badge>
                      </div>
                      
                      <p className="text-sm font-medium text-gray-900">
                        {transaction.vendor}
                      </p>
                      <p className="text-xs text-gray-600 mb-1">
                        {transaction.service}
                      </p>
                      <p className="text-xs text-gray-500">
                        {transaction.date.toLocaleDateString()} • {transaction.method}
                      </p>
                      
                      {transaction.status === 'success' && (
                        <Button size="sm" variant="outline" className="w-full mt-2">
                          <Download className="h-3 w-3 mr-1" />
                          Receipt
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Security Features */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-green-600" />
                  Security Features
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>256-bit SSL Encryption</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>PCI DSS Compliant</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>RBI Approved Gateway</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>Instant Refund Policy</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentGateway;