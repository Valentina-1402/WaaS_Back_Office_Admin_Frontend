'use client';

import { Separator } from '@/components/ui/separator';
import React from 'react';

type StatsProps = {
  data: {
    title: string;
    count: number;
  }[];
};

const MonitoringStatsSection = ({ data }: StatsProps) => {
  return (
    <section className='my-10'>
      <div className='pb-3 flex flex-wrap gap-[3.75rem] border-b border-[#DFDFDF] w-full'>
        {data.map((stat, index) => (
          <div key={index} className='inline-flex items-center gap-[3.75rem]'>
            {/* <div className='min-w-[11.875rem] py-[0.9375rem]'> */}
            <div className='py-[0.9375rem]'>
              <p className='text-[1.5rem] font-medium text-black mb-2'>
                {stat.count}
              </p>

              <p className='text-[0.625rem] font-medium uppercase'>
                {stat.title}
              </p>
            </div>

            {index + 1 !== data?.length && (
              <Separator
                className='mx-4 h-full hidden sm:block bg-[#DFDFDF]'
                orientation='vertical'
              />
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default MonitoringStatsSection;
