import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Activity, 
  Cpu, 
  Database, 
  Network, 
  Shield, 
  Zap,
  TrendingUp,
  Clock
} from 'lucide-react';

const SystemMetrics = () => {
  const [metrics, setMetrics] = useState({
    cpuUsage: 45,
    memoryUsage: 62,
    activeConnections: 12,
    requestsPerMinute: 156,
    uptime: '2h 34m',
    status: 'healthy'
  });

  // Simulate real-time metrics updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        cpuUsage: Math.max(20, Math.min(80, prev.cpuUsage + (Math.random() - 0.5) * 10)),
        memoryUsage: Math.max(30, Math.min(90, prev.memoryUsage + (Math.random() - 0.5) * 8)),
        activeConnections: Math.max(5, Math.min(25, prev.activeConnections + Math.floor((Math.random() - 0.5) * 4))),
        requestsPerMinute: Math.max(50, Math.min(300, prev.requestsPerMinute + Math.floor((Math.random() - 0.5) * 20)))
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'healthy': return 'bg-green-500';
      case 'warning': return 'bg-yellow-500';
      case 'error': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getUsageColor = (usage) => {
    if (usage < 50) return 'bg-green-500';
    if (usage < 75) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium flex items-center gap-2">
          <Activity className="h-4 w-4" />
          System Metrics
        </CardTitle>
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${getStatusColor(metrics.status)}`}></div>
          <Badge variant="outline" className="text-xs">
            {metrics.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-1">
                <Cpu className="h-3 w-3" />
                CPU Usage
              </div>
              <span className="font-medium">{metrics.cpuUsage.toFixed(1)}%</span>
            </div>
            <Progress 
              value={metrics.cpuUsage} 
              className="h-2"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-1">
                <Database className="h-3 w-3" />
                Memory
              </div>
              <span className="font-medium">{metrics.memoryUsage.toFixed(1)}%</span>
            </div>
            <Progress 
              value={metrics.memoryUsage} 
              className="h-2"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 pt-2 border-t">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground mb-1">
              <Network className="h-3 w-3" />
              Connections
            </div>
            <div className="text-lg font-semibold">{metrics.activeConnections}</div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground mb-1">
              <TrendingUp className="h-3 w-3" />
              Req/min
            </div>
            <div className="text-lg font-semibold">{metrics.requestsPerMinute}</div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground mb-1">
              <Clock className="h-3 w-3" />
              Uptime
            </div>
            <div className="text-lg font-semibold">{metrics.uptime}</div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t">
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-green-500" />
            <span className="text-sm text-muted-foreground">Security: Active</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4 text-blue-500" />
            <span className="text-sm text-muted-foreground">AI: Online</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SystemMetrics;

