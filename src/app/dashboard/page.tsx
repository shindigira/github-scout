import { auth, clerkClient } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { FlowChart } from '@/components/flow-chart';

export default async function Dashboard() {
  const { userId } = await auth();

  if (!userId) {
    return redirect('/sign-in');
  }

  const client = await clerkClient();
  const user = await client.users.getUser(userId);

  return (
    <main className="min-h-screen bg-background">
      <FlowChart />
    </main>
  );
}
