'use client';
import AppNavbar from '@/components/app-navbar';
import { AppSidebar } from '@/components/app-sidebar';
import Authenticated from '@/components/middleware';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import TransactionsHeader from './_components/transactions-header';

function TransactionsLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppNavbar userWelcome='Welcome back' />
        <div className='flex flex-1 flex-col gap-4 py-4'>
          <div className='min-h-[100vh] flex-1 rounded-xl bg-muted/50 md:min-h-min'>
            <div>
              <TransactionsHeader />
              <div className='px-4 md:px-10'>{children}</div>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

export default Authenticated(TransactionsLayout);
