
"use client";

import { usePathname } from 'next/navigation';
import { PROTECTED_ROUTES } from '@/lib/constants';
import PageHeader from '@/components/layout/page-header';
import { Card, CardContent } from '@/components/ui/card';
import SubAgentForm from './sub-agent-form';
import AgentListing from './agent-listing';

const AgentsWrapper = () => {
  const pathname = usePathname();
  
  const isAddSubAgent = pathname === PROTECTED_ROUTES.DASHBOARD.ADD_SUB_AGENT;

  if (isAddSubAgent) {
    return (
      <>
        <PageHeader
          title="Add Sub Agent"
          description="Fill in the details to add a new sub agent."
          breadcrumbs={[{ label: "Agents", href: PROTECTED_ROUTES.DASHBOARD.AGENTS }, { label: "Add" }]}
        />
        <div className="p-4">
          <Card className="shadow-none border-0">
            <CardContent>
              <SubAgentForm />
            </CardContent>
          </Card>
        </div>
      </>
    );
  }

  return <AgentListing />;
}

export default AgentsWrapper;
    