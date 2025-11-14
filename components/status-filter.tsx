import { getStatusDisplayName } from "@/utils/helpers";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";

type StatusFilterProps = {
  statusKeys?: string[];
  filters: Record<string, boolean>;
  handleStatusChange: any;
};

const StatusFilter: React.FC<StatusFilterProps> = ({
  statusKeys,
  filters,
  handleStatusChange,
}) => {
  return (
    <div className="grid grid-cols-1 gap-2">
      {statusKeys?.map((status) => (
        <div className="flex items-center space-x-2" key={status}>
          <Checkbox
            id={`status-${status}`}
            checked={filters[status] ?? false}
            onCheckedChange={(checked) =>
              handleStatusChange(status, checked as boolean)
            }
            className="rounded-sm"
          />
          <Label htmlFor={`status-${status}`} className="text-sm font-normal">
            {getStatusDisplayName(status)}
          </Label>
        </div>
      ))}
    </div>
  );
};

export default StatusFilter;
