"use client";

import { ReactNode, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PiUserList } from "react-icons/pi";
import { Input } from "../ui/input";
import CustomCheckbox from "../custom-inputs/custom-checkbox";
import { Controller, useForm } from "react-hook-form";
import { useYupValidationResolver } from "@/utils/schema/yupValidator";
import {
  addChargesCapSchema,
  addChargesFixedSchema,
  addChargesNoCapSchema,
  addChargesRangeSchema,
} from "@/utils/schema/charges-schema";
import { useParams } from "next/navigation";
import {
  useEditCharges,
  useChargesType,
  useServiceNames,
} from "@/hooks/use-charges";
import { Textarea } from "../ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { CustomSelect } from "../custom-inputs/custom-select";
import { RadioGroup, RadioOption } from "../custom-inputs/custom-radio";

interface EditChargesModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  title?: string;
  handleSave?: () => void;
  description?: string;
  refetchCharges: any;
  selectedCharge: any;
  confirmText?: string;
}

interface ChargesTypeProps {
  type?: string;
  name?: string;
  amount?: string;
  rate?: string;
  description?: string;
  chargeType?: string;
  chargeTypeId?: string;
  from?: string;
  to?: string;
  percentage?: string;
  cap?: string;
  rangeAmount?: string;
}

export default function EditChargesModal({
  open,
  onOpenChange,
  onConfirm,
  handleSave,
  refetchCharges,
  selectedCharge,
  title = "Edit Charges",
  confirmText = "Update",
}: EditChargesModalProps) {
  const params = useParams();
  const organizationid = params?.organizationid;

  const { editCharges, isLoading, isSuccess } = useEditCharges();

  const { chargesType, isLoadingChargesType } = useChargesType({});

  const { serviceNames, isLoadingServiceNames } = useServiceNames({});

  const [validation, setValidation] = useState<any>(addChargesFixedSchema);
  const [vatValue, setVatValue] = useState("applicable");

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    reset,
    formState: { isSubmitting, isValid, errors },
  } = useForm({
    resolver: useYupValidationResolver(validation),
    mode: "onChange",
    defaultValues: {
      type: "",
      name: "",
      amount: "",
      rate: "",
      description: "",
      chargeType: "Fixed",
      chargeTypeId: "",
      from: "",
      to: "",
      percentage: "",
      cap: "",
      rangeAmount: "",
    },
  });

  // Set form values when selectedCharge changes
  useEffect(() => {
    if (selectedCharge && open) {
      setValue("name", selectedCharge.chargeService || "");
      setValue("amount", selectedCharge.amount || "");
      setValue("percentage", selectedCharge.percentage || "");
      setValue("cap", selectedCharge.cap || "");
      
      // Find the chargeTypeId that corresponds to the selectedCharge.chargeType
      const selectedChargeType = chargesType?.data?.data?.find(
        (type: any) => type.name === selectedCharge.chargeType
      );
      
      if (selectedChargeType) {
        setValue("chargeTypeId", selectedChargeType.id);
        setValue("chargeType", selectedChargeType.name);
      } else {
        setValue("chargeType", selectedCharge.chargeType || "Fixed");
      }
      
      // Set validation based on charge type
      if (selectedCharge.chargeType === "Fixed") {
        setValidation(addChargesFixedSchema);
      } else if (selectedCharge.chargeType === "Percentage No Cap") {
        setValidation(addChargesNoCapSchema);
      } else if (selectedCharge.chargeType === "Percentage Capped") {
        setValidation(addChargesCapSchema);
      } else if (selectedCharge.chargeType === "Amount Range") {
        setValidation(addChargesRangeSchema);
      }
    }
  }, [selectedCharge, open, setValue, chargesType?.data?.data]);

  const handleEditCharge = (data: ChargesTypeProps) => {
    const submitData = {
      chargeTypeId: data.chargeTypeId || undefined,
      serviceName: data.name || undefined,
      amount: data.amount || data.rangeAmount || undefined,
      percentage: data.percentage || undefined,
      cap: data.cap || undefined,
      rangeAmounts: data.from
        ? [
            {
              from: data.from || undefined,
              to: data.to || undefined,
              amount: data.rangeAmount || undefined,
            },
          ]
        : undefined,
      organizationId: organizationid,
      isVatApplicable: vatValue === "applicable" ? true : false,
    };
    editCharges({ data: submitData });
  };

  useEffect(() => {
    if (isSuccess) {
      onOpenChange(false);
      refetchCharges();
      reset();
    }
  }, [isSuccess]);

  const mappedChargeType = chargesType?.data?.data
    ?.filter(
      ({ name }: { name: string }) =>
        name !== "Fixed, Percentage No Cap" &&
        name !== "Fixed, Percentage Capped"
    )
    ?.map(
      ({
        id,
        name,
        description,
      }: {
        id: string;
        name: string;
        description: string;
      }) => ({
        value: id,
        label: name,
        description,
      })
    );

  const mappedServiceNames = serviceNames?.data?.map((item: any[]) => ({
    value: item,
    label: item,
  }));

  // Map to convert between IDs and internal form types
  const chargeTypeMap = chargesType?.data?.data
    ?.filter(
      ({ name }: { name: string }) =>
        name !== "Fixed, Percentage No Cap" && name !== "Fixed, Percentage Cap"
    )
    ?.reduce(
      (
        acc: Record<string, string>,
        { id, name }: { id: string; name: string }
      ) => {
        acc[id] = name;
        return acc;
      },
      {}
    );

  const chargeType = watch("chargeType");
  const chargeTypeId = watch("chargeTypeId");

  // Update the internal chargeType whenever chargeTypeId changes
  useEffect(() => {
    const internalType =
      chargeTypeMap?.[chargeTypeId as keyof typeof chargeTypeMap];
    if (internalType && internalType !== chargeType) {
      setValue("chargeType", internalType);

      // Reset fields for the new charge type
      if (internalType === "Fixed") {
        setValue("amount", "");
        setValidation(addChargesFixedSchema);
        setValue("from", "");
        setValue("to", "");
        setValue("rangeAmount", "");
      } else if (internalType === "Percentage No Cap") {
        setValue("percentage", "");
        setValidation(addChargesNoCapSchema);
        setValue("from", "");
        setValue("to", "");
        setValue("rangeAmount", "");
      } else if (internalType === "Percentage Capped") {
        setValue("percentage", "");
        setValue("cap", "");
        setValue("from", "");
        setValue("to", "");
        setValue("rangeAmount", "");
        setValidation(addChargesCapSchema);
      } else if (internalType === "Amount Range") {
        setValue("from", "");
        setValue("to", "");
        setValue("rangeAmount", "");
        setValidation(addChargesRangeSchema);
      }
    }
  }, [chargeTypeId, chargeType, chargeTypeMap, setValue]);

  const rateOptions = [
    { value: "per-amount", label: "Per Amount" },
    { value: "per-api-call", label: "Per API Call" },
    { value: "per-card", label: "Per Card" },
    { value: "per-request", label: "Per Request" },
    { value: "per-transfer", label: "Per Transfer" },
  ];

  const vatOptions: RadioOption[] = [
    {
      value: "applicable",
      label: "VAT is Applicable",
    },
    {
      value: "notApplicable",
      label: "VAT is Not Applicable",
    },
  ];

  return (
    <div className="flex items-center justify-center">
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent
          className="sm:max-w-lg p-0 overflow-hidden border-0"
          onClick={(e) => e.stopPropagation()}
        >
          <form onSubmit={handleSubmit(handleEditCharge)} className="">
            <DialogHeader className="px-9 py-4 border-b border-[#DFDFDF] mt-4 mb-3 space-y-2 text-left">
              <DialogTitle className="text-xl font-medium text-primary">
                {title}
              </DialogTitle>
            </DialogHeader>
            <div className="px-6 mb-4">
              <div className="grid gap-x-7 gap-y-3">
                <Controller
                  name="name"
                  control={control}
                  defaultValue=""
                  render={({ field }) => (
                    <div>
                      <label
                        htmlFor="name"
                        className="text-muted-foreground text-sm font-medium"
                      >
                        Name/Service
                      </label>
                      <CustomSelect
                        options={mappedServiceNames}
                        value={field.value}
                        onValueChange={field.onChange}
                        disabled={true}
                        placeholder="Select service"
                        triggerClassName="rounded-[10px] h-10 border-[1px] border-border-two mb-3 p-3 mt-3 hover:bg-transparent"
                        contentClassName="rounded-[8px] z-[9999]"
                        error={errors.name?.message}
                      />
                    </div>
                  )}
                />
                <div className="mt-1 grid gap-x-2">
                  <Controller
                    name="chargeTypeId"
                    control={control}
                    defaultValue=""
                    render={({ field }) => (
                      <div>
                        <label
                          htmlFor="chargeTypeId"
                          className="text-muted-foreground text-sm font-medium"
                        >
                          Charge Type
                        </label>

                        <CustomSelect
                          options={mappedChargeType}
                          value={field.value}
                          onValueChange={field.onChange}
                          placeholder="Select charge"
                          triggerClassName="rounded-[10px] h-10 border-[1px] border-border-two mb-3 p-3 mt-3 hover:bg-transparent"
                          contentClassName="rounded-[8px] z-[9999]"
                          error={errors.chargeTypeId?.message}
                        />
                      </div>
                    )}
                  />
                </div>

                {chargeType === "Fixed" && (
                  <div>
                    <label
                      htmlFor="amount"
                      className="text-muted-foreground text-sm font-medium"
                    >
                      Amount
                    </label>
                    <Input
                      {...register("amount")}
                      name="amount"
                      placeholder="Enter amount"
                      labelClass="text-muted-foreground text-sm font-medium"
                      className="rounded-[10px] h-10 border-[1px] border-border-two mb-3"
                      error={errors.amount?.message}
                    />
                  </div>
                )}

                {chargeType === "Percentage No Cap" && (
                  <div>
                    <label
                      htmlFor="percentage"
                      className="text-muted-foreground text-sm font-medium"
                    >
                      Percentage
                    </label>
                    <Input
                      {...register("percentage")}
                      name="percentage"
                      placeholder="Enter percentage"
                      labelClass="text-muted-foreground text-sm font-medium"
                      className="rounded-[10px] h-10 border-[1px] border-border-two mb-3"
                      error={errors.percentage?.message}
                    />
                  </div>
                )}

                {chargeType === "Percentage Capped" && (
                  <>
                    <div>
                      <label
                        htmlFor="percentage"
                        className="text-muted-foreground text-sm font-medium"
                      >
                        Percentage
                      </label>
                      <Input
                        {...register("percentage")}
                        name="percentage"
                        placeholder="Enter percentage"
                        labelClass="text-muted-foreground text-sm font-medium"
                        className="rounded-[10px] h-10 border-[1px] border-border-two mb-3"
                        error={errors.percentage?.message}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="cap"
                        className="text-muted-foreground text-sm font-medium"
                      >
                        Cap
                      </label>
                      <Input
                        {...register("cap")}
                        name="cap"
                        placeholder="Enter cap"
                        labelClass="text-muted-foreground text-sm font-medium"
                        className="rounded-[10px] h-10 border-[1px] border-border-two mb-3"
                        error={errors.cap?.message}
                      />
                    </div>
                  </>
                )}

                {chargeType === "Amount Range" && (
                  <>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label
                          htmlFor="from"
                          className="text-muted-foreground text-sm font-medium"
                        >
                          From
                        </label>
                        <Input
                          {...register("from")}
                          name="from"
                          placeholder="From amount"
                          labelClass="text-muted-foreground text-sm font-medium"
                          className="rounded-[10px] h-10 border-[1px] border-border-two mb-3"
                          error={errors.from?.message}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="to"
                          className="text-muted-foreground text-sm font-medium"
                        >
                          To
                        </label>
                        <Input
                          {...register("to")}
                          name="to"
                          placeholder="To amount"
                          labelClass="text-muted-foreground text-sm font-medium"
                          className="rounded-[10px] h-10 border-[1px] border-border-two mb-3"
                          error={errors.to?.message}
                        />
                      </div>
                    </div>
                    <div>
                      <label
                        htmlFor="rangeAmount"
                        className="text-muted-foreground text-sm font-medium"
                      >
                        Amount
                      </label>
                      <Input
                        {...register("rangeAmount")}
                        name="rangeAmount"
                        placeholder="Enter amount"
                        labelClass="text-muted-foreground text-sm font-medium"
                        className="rounded-[10px] h-10 border-[1px] border-border-two mb-3"
                        error={errors.rangeAmount?.message}
                      />
                    </div>
                  </>
                )}
              </div>
            </div>
            <DialogFooter className="border-t border-[#DFDFDF] p-4 flex-row justify-end gap-2">
              <Button
                variant="outline"
                type="button"
                className="rounded-[15px] border-primary text-primary"
                onClick={() => onOpenChange(false)}
              >
                Cancel & close
              </Button>
              <Button
                type="submit"
                className="rounded-[15px] bg-primary"
                disabled={!isValid || isSubmitting}
                loading={isLoading}
                loadingText="Update"
              >
                {confirmText}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
