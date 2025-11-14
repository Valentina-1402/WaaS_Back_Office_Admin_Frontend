"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PiUserList, PiTrash } from "react-icons/pi";
import { Input } from "../ui/input";
import { Controller, useForm } from "react-hook-form";
import { useYupValidationResolver } from "@/utils/schema/yupValidator";
import {
  addChargesCapSchema,
  addChargesFixedSchema,
  addChargesNoCapSchema,
  addChargesRangeSchema,
} from "@/utils/schema/charges-schema";
import * as Yup from "yup";
import { useParams } from "next/navigation";
import {
  useAddCharges,
  useChargesType,
  useServiceNames,
} from "@/hooks/use-charges";
import { CustomSelect } from "../custom-inputs/custom-select";
import { RadioOption } from "../custom-inputs/custom-radio";

interface AddChargesModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  title?: string;
  handleSave?: () => void;
  description?: string;
  refetchCharges: any;

  confirmText?: string;
}

interface ChargesTypeProps {
  type: string;
  name: string;
  amount: string;
  chargeTypeId: string;
  description: string;
  percentage: string;
  cap: string;
  rangeAmount: string;
  from: string;
  to: string;
}

interface RangeData {
  id: string;
  name: string;
  from: string;
  to: string;
  amount: string;
}

export default function AddChargesModal({
  open,
  onOpenChange,
  refetchCharges,
  title = "Are you sure you want to deactivate this organization?",
  confirmText = "Deactivate",
}: AddChargesModalProps) {
  const params = useParams();
  const organizationid = params?.organizationid;

  const { addCharges, isLoading, isSuccess } = useAddCharges();

  const { chargesType, isLoadingChargesType } = useChargesType({});

  const { serviceNames, isLoadingServiceNames } = useServiceNames({});

  const [validation, setValidation] = useState<any>(addChargesFixedSchema);
  const [vatValue, setVatValue] = useState("applicable");
  const [ranges, setRanges] = useState<RangeData[]>([
    {
      id: "1",
      name: "",
      from: "",
      to: "",
      amount: "",
    },
  ]);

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

  const handleAddCharge = (data: ChargesTypeProps) => {
    // login(data);
    const submitData = {
      chargeTypeId: data.chargeTypeId || undefined,
      serviceName: data.name || undefined,
      amount: data.amount || undefined,
      // description: data.description || undefined,
      percentage: data.percentage || undefined,
      cap: data.cap || undefined,
      rangeAmounts:
        chargeType === "Amount Range"
          ? ranges.map((range) => ({
              from: range.from,
              to: range.to,
              amount: range.amount,
              // description: range.description,
            }))
          : undefined,
      organizationId: organizationid,
      isVatApplicable: vatValue === "applicable" ? true : false,
    };
    addCharges(submitData);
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

  // Custom validation for ranges
  const validateRanges = () => {
    if (chargeType !== "Amount Range") return true;

    // Check if ranges array is empty
    if (ranges.length === 0) return false;

    // Check if all ranges have required fields and they're not empty strings
    return ranges.every(
      (range) =>
        range.from &&
        range.from.trim() !== "" &&
        range.to &&
        range.to.trim() !== "" &&
        range.amount &&
        range.amount.trim() !== ""
    );
  };

  // Override form validation for range amounts
  const isFormValid =
    chargeType === "Amount Range"
      ? validateRanges()
      : isValid && Object.keys(errors).length === 0;

  // Clear range-related form errors when switching to Amount Range
  useEffect(() => {
    if (chargeType === "Amount Range") {
      // Clear the form errors for range fields since they're managed by local state
      setValue("from", "", { shouldValidate: false });
      setValue("to", "", { shouldValidate: false });
      setValue("rangeAmount", "", { shouldValidate: false });
    }
  }, [chargeType, setValue]);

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
        // Use empty Yup schema for range fields since they're managed by local state
        setValidation(Yup.object().shape({}));
        // Reset ranges to default state for validation
        setRanges([
          {
            id: "1",
            name: "",
            from: "",
            to: "",
            amount: "",
          },
        ]);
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
      label: "VAT is Applicable",
    },
  ];

  const addNewRange = () => {
    const newId = (ranges.length + 1).toString();
    const newRange: RangeData = {
      id: newId,
      name: "",
      // description: "",
      from: "",
      to: "",
      amount: "",
    };
    setRanges([...ranges, newRange]);
  };

  const removeRange = (id: string) => {
    setRanges(ranges.filter((range) => range.id !== id));
  };

  const updateRange = (id: string, field: keyof RangeData, value: string) => {
    setRanges(
      ranges.map((range) =>
        range.id === id ? { ...range, [field]: value } : range
      )
    );
  };

  return (
    <div className="flex items-center justify-center">
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent
          className="sm:max-w-lg p-0 overflow-hidden border-0"
          onClick={(e) => e.stopPropagation()}
        >
          <form onSubmit={handleSubmit(handleAddCharge)} className="">
            <DialogHeader className="px-9 py-4 border-b border-[#DFDFDF] mt-4 mb-3 space-y-2 text-left">
              <DialogTitle className="text-xl font-medium text-primary">
                {title}
              </DialogTitle>
            </DialogHeader>
            <div className="px-6 mb-4">
              <div className="grid gap-x-7 gap-y-3">
                {/* {chargeType !== "Amount Range" && ( */}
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
                        placeholder="Select Name/Service"
                        triggerClassName="rounded-[10px] h-10 border-[1px] border-border-two mb-3 p-3 mt-3 hover:bg-transparent"
                        contentClassName="rounded-[8px] z-[9999]"
                        error={errors.name?.message}
                      />
                    </div>
                  )}
                />
                {/* )} */}
                {/* <Input
                  {...register("description")}
                  name="description"
                  label="Wallet/Description"
                  error={errors.description?.message}
                  placeholder="KYC & Compliance"
                  labelClass="text-muted-foreground text-sm font-medium"
                  className="rounded-[10px] h-10 border-[1px] border-border-two mb-3"
                /> */}
                <div className="mt-1 grid gap-x-2">
                  <Controller
                    name="chargeTypeId" // Name for React Hook Form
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
                        <div className="flex items-center justify-between w-full gap-x-3">
                          <CustomSelect
                            options={mappedChargeType}
                            value={field.value}
                            onValueChange={field.onChange}
                            placeholder="Select charge"
                            triggerClassName="rounded-[10px] h-10 border-[1px] border-border-two mb-3 p-3 mt-3 hover:bg-transparent w-full"
                            contentClassName="rounded-[8px] z-[9999]"
                            error={errors.chargeTypeId?.message}
                          />
                          {chargeType === "Amount Range" && (
                            <div className="flex items-center justify-between w-[150px]">
                              <Button
                                type="button"
                                onClick={addNewRange}
                                className="bg-primary text-white px-4 py-2 rounded-[8px] hover:bg-primary"
                              >
                                New Range
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  />

                  {/* <Controller
                    name="rate"
                    control={control}
                    defaultValue=""
                    render={({ field }) => (
                      <div>
                        <label
                          htmlFor="chargeType"
                          className="text-muted-foreground text-sm font-medium"
                        >
                          Rate
                        </label>

                        <CustomSelect
                          options={rateOptions}
                          value={field.value}
                          onValueChange={field.onChange}
                          placeholder="Select rate"
                          triggerClassName="rounded-[10px] h-10 border-[1px] border-border-two mb-3 p-3 mt-3 hover:bg-transparent"
                          contentClassName="rounded-[8px] z-[9999]"
                        />
                      </div>
                    )}
                  /> */}
                </div>
                {chargeType === "Fixed" && (
                  <div className="grid">
                    <Input
                      {...register("amount")}
                      name="amount"
                      label="Amount (NGN)"
                      autoComplete={`off`}
                      error={errors.amount?.message}
                      labelClass="text-muted-foreground text-sm font-medium"
                      className="rounded-[10px] h-10 border-[1px] border-border-two mb-3"
                    />
                  </div>
                )}
                {chargeType === "Percentage No Cap" && (
                  <div className="grid">
                    <Input
                      {...register("percentage")}
                      name="percentage"
                      label="Percentage %"
                      autoComplete={`off`}
                      error={errors.percentage?.message}
                      labelClass="text-muted-foreground text-sm font-medium"
                      className="rounded-[10px] h-10 border-[1px] border-border-two mb-3"
                    />
                  </div>
                )}
                {chargeType === "Percentage Capped" && (
                  <div className="grid grid-cols-2 gap-x-2">
                    <Input
                      {...register("percentage")}
                      name="percentage"
                      label="Percentage %"
                      autoComplete={`off`}
                      error={errors.percentage?.message}
                      labelClass="text-muted-foreground text-sm font-medium"
                      className="rounded-[10px] h-10 border-[1px] border-border-two mb-3"
                    />
                    <Input
                      {...register("cap")}
                      name="cap"
                      label="Capped at (NGN)"
                      autoComplete={`off`}
                      error={errors.cap?.message}
                      labelClass="text-muted-foreground text-sm font-medium"
                      className="rounded-[10px] h-10 border-[1px] border-border-two mb-3"
                    />
                  </div>
                )}
                {chargeType === "Amount Range" && (
                  <div className="space-y-4">
                    <div className="h-[350px] overflow-y-auto">
                      {ranges.map((range, index) => (
                        <div
                          key={range.id}
                          className="border-b border-[#DFDFDF] pb-3"
                        >
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="font-medium text-gray-700">
                              Range {index + 1}
                            </h4>
                            <button
                              type="button"
                              onClick={() => removeRange(range.id)}
                              className="text-red-500 hover:text-red-700 p-1"
                            >
                              <PiTrash className="w-5 h-5" />
                            </button>
                          </div>

                          <div className="grid gap-3">
                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <label className="text-muted-foreground text-sm font-medium">
                                  Transactions from (NGN)
                                </label>
                                <Input
                                  value={range.from}
                                  onChange={(e) =>
                                    updateRange(
                                      range.id,
                                      "from",
                                      e.target.value
                                    )
                                  }
                                  className="rounded-[10px] h-10 border-[1px] border-border-two mt-2"
                                  placeholder="0"
                                  type="number"
                                />
                              </div>

                              <div>
                                <label className="text-muted-foreground text-sm font-medium">
                                  To (NGN)
                                </label>
                                <Input
                                  value={range.to}
                                  onChange={(e) =>
                                    updateRange(range.id, "to", e.target.value)
                                  }
                                  className="rounded-[10px] h-10 border-[1px] border-border-two mt-2"
                                  placeholder="0"
                                  type="number"
                                />
                              </div>
                            </div>

                            <div>
                              <label className="text-muted-foreground text-sm font-medium">
                                Charge Amount (NGN)
                              </label>
                              <Input
                                value={range.amount}
                                onChange={(e) =>
                                  updateRange(
                                    range.id,
                                    "amount",
                                    e.target.value
                                  )
                                }
                                className="rounded-[10px] h-10 border-[1px] border-border-two mt-2"
                                placeholder="0"
                                type="number"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {/* <RadioGroup
                  title="Applicable VAT"
                  options={vatOptions}
                  value={vatValue}
                  onChange={setVatValue}
                  name="vat-method"
                /> */}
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
                disabled={!isFormValid || isSubmitting}
                loading={isLoading}
                loadingText="Continue"
              >
                Save edits
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
