
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

function SummaryCard({ title, amount, icon: Icon }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>

        {Icon && <Icon className="h-5 w-5 text-muted-foreground" />}
      </CardHeader>

      <CardContent>
        <p className="text-2xl font-bold">{amount}</p>
      </CardContent>
    </Card>
  );
}

export default SummaryCard;
