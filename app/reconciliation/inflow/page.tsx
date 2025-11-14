'use client';

import React from 'react';
import InflowsTabContent from '../_components/inflows-tab-content';
import RouteGuard from '@/components/route-guard';

const InflowTransactionsPage = () => {
  return (
    <RouteGuard>
      <div>
        <InflowsTabContent />
      </div>
    </RouteGuard>
  );
};

export default InflowTransactionsPage;
