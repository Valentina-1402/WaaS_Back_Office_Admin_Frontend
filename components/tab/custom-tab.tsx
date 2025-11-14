import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

interface CustomTabProps {
  tabs: any[];
  onTabChange?: any;
  tab?: string;
  className?: string;
  itemClassName?: string;
  onClick?: any;
}
export function CustomTab({
  tabs,
  tab,
  onTabChange,
  onClick = () => null,
  className,
  itemClassName,
}: CustomTabProps) {
  return (
    <Tabs
      value={tab}
      onValueChange={onTabChange}
      defaultValue={tab}
      className="w-max"
    >
      <TabsList
        className={cn(
          "min-w-max grid p-[5px] h-full rounded-[15px] bg-secondary-foreground",
          className
        )}
      >
        {tabs.map((item) => (
          <TabsTrigger
            key={item.id}
            value={item.value}
            className={cn(
              "py-4 px-6 rounded-[15px] h-full data-[state=active]:bg-primary data-[state=active]:text-white flex items-center gap-x-1",
              itemClassName
            )}
            onClick={() => onClick(tab)}
          >
            {item.label}
            {item.icon}
          </TabsTrigger>
        ))}
      </TabsList>
      <TabsContent value="account"></TabsContent>
    </Tabs>
  );
}
