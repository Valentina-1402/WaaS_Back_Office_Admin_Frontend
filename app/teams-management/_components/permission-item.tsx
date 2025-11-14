import { Permission } from "@/components/modal/invite-member";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Controller } from "react-hook-form";

export const PermissionItem = ({
  permission,
  index,
  control,
}: {
  permission: Permission;
  index: number;
  control: any;
}) => (
  <div className="flex items-center justify-between py-3 px-1">
    <div className="flex items-center gap-3">
      <Controller
        name={`permissions.${index}.enabled` as any}
        control={control}
        render={({ field }) => (
          <Checkbox
            className="rounded-[4px]"
            checked={field.value}
            onCheckedChange={field.onChange}
          />
        )}
      />
      <div>
        <div className="font-medium text-sm capitalize">
          {permission.name} {`(${permission.accessLevel})`}
        </div>
        <div className="text-xs text-gray-500">{permission.description}</div>
      </div>
    </div>
  </div>
);
