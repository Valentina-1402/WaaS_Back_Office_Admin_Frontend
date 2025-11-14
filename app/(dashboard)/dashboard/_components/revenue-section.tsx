import React from 'react';
import { Card } from '@/components/ui/card';
import {
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  CreditCard,
  Calendar,
  ChevronDown,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface RevenueCardProps {
  title: string;
  amount: string;
  subtitle: string;
  icon: React.ReactNode;
  iconBgColor: string;
  iconColor: string;
  isHighlighted?: boolean;
}

const RevenueCard: React.FC<RevenueCardProps> = ({
  title,
  amount,
  subtitle,
  icon,
  iconBgColor,
  iconColor,
  isHighlighted = false,
}) => (
  <Card
    className={`p-6 rounded-[10px] min-h-[130px] ${
      isHighlighted
        ? 'bg-gradient-to-r from-[#6850F7] to-[#121B7D] text-white'
        : 'bg-gradient-to-r from-[#F9F8FF] to-[#E3DEFE] border-none shadow-none'
    }`}
  >
    <div className='h-full flex flex-col justify-between'>
      <p
        className={`text-sm ${
          isHighlighted ? 'opacity-90' : 'text-primary-text'
        }`}
      >
        {title}
      </p>
      <p className={`text-2xl font-medium ${isHighlighted ? 'text-2xl' : ''}`}>
        {amount}
      </p>
      <p
        className={`text-xs ${
          isHighlighted ? 'opacity-90' : 'text-primary-text'
        }`}
      >
        {subtitle}
      </p>
    </div>
  </Card>
);

export default function RevenueSection() {
  const revenueCards = [
    {
      title: 'REVENUE',
      amount: 'N 39,865,865,232.86',
      subtitle: 'Today: N 25,000.00',
      icon: <TrendingUp className='h-8 w-8' />,
      iconBgColor: '',
      iconColor: '',
      isHighlighted: true,
    },
    {
      title: 'Income',
      amount: 'N 189,536.24',
      subtitle: 'Today: N 25,000.00',
      icon: <ArrowUpRight className='h-6 w-6' />,
      iconBgColor: 'bg-green-100',
      iconColor: 'text-green-600',
    },
    {
      title: 'Open Wallet Balance',
      amount: 'N 182.63',
      subtitle: 'Today: N 25,000.00',
      icon: <CreditCard className='h-6 w-6' />,
      iconBgColor: 'bg-blue-100',
      iconColor: 'text-blue-600',
    },
    {
      title: 'Closed Wallet Balance',
      amount: 'N 889,865.44',
      subtitle: 'Today: N 25,000.00',
      icon: <ArrowDownRight className='h-6 w-6' />,
      iconBgColor: 'bg-red-100',
      iconColor: 'text-red-600',
    },
    {
      title: 'Payouts',
      amount: 'N 100,000,000',
      subtitle: 'Today: N 25,000.00',
      icon: <ArrowUpRight className='h-6 w-6' />,
      iconBgColor: 'bg-yellow-100',
      iconColor: 'text-yellow-600',
    },
    {
      title: 'Checkouts',
      amount: 'N 100,000,000',
      subtitle: 'Today: N 25,000.00',
      icon: <CreditCard className='h-6 w-6' />,
      iconBgColor: 'bg-indigo-100',
      iconColor: 'text-indigo-600',
    },
    {
      title: 'Transaction Fees',
      amount: 'N 106,894',
      subtitle: 'Today: N 25,000.00',
      icon: <TrendingUp className='h-6 w-6' />,
      iconBgColor: 'bg-green-100',
      iconColor: 'text-green-600',
    },
    {
      title: 'Cards',
      amount: 'N 785,000',
      subtitle: 'Today: N 25,000.00',
      icon: <CreditCard className='h-6 w-6' />,
      iconBgColor: 'bg-purple-100',
      iconColor: 'text-purple-600',
    },
  ];

  return (
    <div>
      <div className='flex justify-between items-center mb-4'>
        <h2 className='text-xl font-semibold text-gray-800 mb-4'>Revenue</h2>
        <div className='flex items-center gap-2'>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant='outline'
                size='sm'
                className='flex items-center gap-2 rounded-[8px] border border-[#B1ABA0]'
              >
                <Calendar className='h-4 w-4' />
                <span>Select date range</span>
                <ChevronDown className='h-4 w-4' />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className='w-32 border-[#B1ABA0] rounded-[8px]'>
              <DropdownMenuItem>Weekly</DropdownMenuItem>
              <DropdownMenuItem>Monthly</DropdownMenuItem>
              <DropdownMenuItem>Bi-annual</DropdownMenuItem>
              <DropdownMenuItem>Quarterly</DropdownMenuItem>
              <DropdownMenuItem>Yearly</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
        {revenueCards.map((card, index) => (
          <RevenueCard key={index} {...card} />
        ))}
      </div>
    </div>
  );
}
