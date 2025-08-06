"use client";

import { useEffect, useState } from 'react';
import type { Activity } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Truck, CheckCircle, Package, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

const statusIcons = {
  shipped: <Truck className="h-4 w-4 text-blue-500" />,
  delivered: <CheckCircle className="h-4 w-4 text-green-500" />,
  processing: <Package className="h-4 w-4 text-yellow-500" />,
  cancelled: <XCircle className="h-4 w-4 text-red-500" />,
};

export default function ActivityFeed() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const response = await fetch('/api/activity');
        const data = await response.json();
        setActivities(data);
      } catch (error) {
        console.error('Failed to fetch activity feed:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchActivities();
    const interval = setInterval(fetchActivities, 15000); // Refresh every 15 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <Card className="bg-background">
      <CardHeader>
        <CardTitle className="font-headline text-lg">Activity Feed</CardTitle>
        <CardDescription>Recent popular purchases.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
          {loading &&
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4">
                <Skeleton className="h-8 w-8 rounded-full" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-[150px]" />
                  <Skeleton className="h-3 w-[100px]" />
                </div>
              </div>
            ))}
          {!loading &&
            activities.map((activity) => (
              <div key={activity.id} className="flex gap-3">
                 <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary">
                    {statusIcons[activity.status]}
                 </div>
                <div className="grid gap-0.5 text-sm">
                  <p className="font-medium">
                    {activity.productName}
                  </p>
                  <p className="text-muted-foreground">
                    by {activity.user} - <span className="capitalize">{activity.status}</span>
                  </p>
                </div>
              </div>
            ))}
        </div>
      </CardContent>
    </Card>
  );
}
