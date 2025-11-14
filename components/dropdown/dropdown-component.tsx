import { BsDownload } from "react-icons/bs";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { Dictionary } from "@/types/dictionary";
import Link from "next/link";

interface DropdownComponentprop {
  icon?: any;
  dropdownItems?: any;
  id?: string | number | Dictionary;
  selectedItem?: Dictionary;
  type?: string;
  title?: string;
  triggerClass?: string;
  dropdownClass?: string;
  contentClass?: string;
  headerTitle?: string;
  onSelect?: () => void;
}
export function DropdownComponent({
  icon,
  dropdownItems,
  id,
  type,
  selectedItem,
  title,
  triggerClass,
  contentClass,
  dropdownClass,
  headerTitle,
  onSelect = () => null,
}: DropdownComponentprop) {
  return (
    <div className="flex items-center gap-2">
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          {type === "icon" ? (
            <div className="cursor-pointer">{icon}</div>
          ) : (
            <Button
              variant="ghost"
              className={cn("", triggerClass)}
              onClick={() => onSelect()}
            >
              <div className="flex items-center gap-x-2">
                {icon}
                {title && <p className="text-[15px] font-medium">{title}</p>}
              </div>
            </Button>
          )}
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className={cn("w-50 rounded-lg shadow", contentClass)}
        >
          <DropdownMenuGroup className="grid">
            <h4 className="px-[22px] text-sm font-semibold border-b border-gray-200 pt-3 pb-2 mb-2">
              {headerTitle}
            </h4>
            {dropdownItems?.map((item: any) =>
              item.href ? (
                <Link href={item.href(selectedItem?.id)} key={item.id}>
                  <DropdownMenuItem
                    className={cn(
                      "flex py-2 gap-x-3 cursor-pointer",
                      typeof item.className === "function" ? item.className(selectedItem) : item.className,
                      dropdownClass
                    )}
                    onSelect={() => item?.onClick(selectedItem)}
                  >
                    {typeof item.title === "function" ? item.title(selectedItem) : item.title}
                  </DropdownMenuItem>
                </Link>
              ) : (
                <DropdownMenuItem
                  className={cn(
                    "flex py-2 gap-x-3 cursor-pointer",
                    typeof item.className === "function" ? item.className(selectedItem) : item.className,
                    dropdownClass
                  )}
                  onSelect={
                    item?.onClick
                      ? () => item?.onClick(selectedItem)
                      : () => null
                  }
                  key={item.id}
                >
                  {item.icon && <Image src={item.icon} alt="" />}
                  {typeof item.title === "function" ? item.title(selectedItem) : item.title}
                </DropdownMenuItem>
              )
            )}
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
