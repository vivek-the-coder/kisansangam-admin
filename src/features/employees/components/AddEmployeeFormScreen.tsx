"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import { WorkflowBackBar } from "@/components/workflow/WorkflowPrimitives";
import { mockEmployeeService } from "@/lib/services/mock-mutations";

const ASSET = "/figma-assets/add-employee-form";

const REGIONS = [
  "Anand",
  "Mehsana",
  "Kheda",
  "Vadodara",
  "Surat",
  "Rajkot",
  "Junagadh",
  "Amreli",
] as const;

type FormState = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  dob: string;
  gender: string;
  address1: string;
  address2: string;
  district: string;
  city: string;
  state: string;
  pin: string;
  emergencyName: string;
  relationship: string;
  emergencyPhone: string;
  employeeId: string;
  role: string;
  department: string;
  joiningDate: string;
  employmentType: "Full Time" | "Part Time" | "Contract";
  manager: string;
  salary: string;
  regions: string[];
};

const INITIAL: FormState = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  dob: "",
  gender: "Male",
  address1: "",
  address2: "",
  district: "Anand",
  city: "",
  state: "Gujarat",
  pin: "388001",
  emergencyName: "",
  relationship: "Spouse",
  emergencyPhone: "98765 01234",
  employeeId: "EMP-8492",
  role: "Field Agent",
  department: "Soil Testing",
  joiningDate: "2024-10-12",
  employmentType: "Full Time",
  manager: "Rajesh Sharma (Supervisor)",
  salary: "",
  regions: ["Anand", "Mehsana", "Kheda"],
};

function Label({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <label className="mb-1.5 block text-[13px] font-semibold text-[#374151]">
      {children}
      {required ? <span className="text-[#dc2626]">*</span> : null}
    </label>
  );
}

function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`w-full rounded-lg border border-[#e5e7eb] bg-white px-3 py-2.5 text-sm text-[#1f2937] outline-none placeholder:text-[#9ca3af] focus:border-[#059669] ${props.className ?? ""}`}
    />
  );
}

function SelectInput(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select
        {...props}
        className={`w-full appearance-none rounded-lg border border-[#e5e7eb] bg-white px-3 py-2.5 pr-9 text-sm text-[#1f2937] outline-none focus:border-[#059669] ${props.className ?? ""}`}
      />
      <span className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2">
        <Image src={`${ASSET}/chevron-down.svg`} alt="" fill className="object-contain" />
      </span>
    </div>
  );
}

function Card({
  title,
  icon,
  children,
}: {
  title: string;
  icon: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-[#e5e7eb] bg-white p-5 shadow-[0_4px_6px_rgba(0,0,0,0.03)]">
      <div className="mb-4 flex items-center gap-2">
        <span className="relative block size-5">
          <Image src={icon} alt="" fill className="object-contain" />
        </span>
        <h2 className="text-base font-bold text-[#1f2937]">{title}</h2>
      </div>
      {children}
    </section>
  );
}

export function AddEmployeeFormScreen() {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(INITIAL);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function toggleRegion(region: string) {
    setForm((prev) => ({
      ...prev,
      regions: prev.regions.includes(region)
        ? prev.regions.filter((r) => r !== region)
        : [...prev.regions, region],
    }));
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    startTransition(async () => {
      try {
        await mockEmployeeService.createEmployee({
          fullName: `${form.firstName} ${form.lastName}`.trim(),
          email: form.email,
          phone: form.phone,
          role: form.role,
          district: form.district,
        });
        router.push("/employees/review-confirm");
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to continue.");
      }
    });
  }

  return (
    <div
      className="flex w-full flex-col gap-6 p-8 pb-28 font-geist"
      data-node-id="9:644"
      data-name="add-employee-form"
    >
      <WorkflowBackBar parentHref="/employees" parentLabel="Employees" />

      <div className="flex flex-col gap-1">
        <p className="text-xs font-medium text-[#6b7280]">Employees &gt; Add New Employee</p>
        <h1 className="text-[28px] font-bold text-[#1f2937]">Add New Employee</h1>
        <p className="text-sm text-[#4b5563]">
          Fill in the details to register a new field employee.
        </p>
      </div>

      <form onSubmit={onSubmit} className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <div className="flex flex-col gap-5">
          <Card title="Personal Information" icon={`${ASSET}/user.svg`}>
            <div className="mb-5 flex items-start gap-4">
              <div className="flex size-20 shrink-0 items-center justify-center rounded-full bg-[#f3f4f6]">
                <span className="relative block size-8">
                  <Image src={`${ASSET}/camera.svg`} alt="" fill className="object-contain" />
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-sm font-semibold text-[#1f2937]">Profile Photo</p>
                <p className="text-xs text-[#6b7280]">
                  Upload a clear passport size photo. JPG, PNG formats accepted (max 2MB).
                </p>
                <button
                  type="button"
                  className="mt-1 w-fit text-sm font-semibold text-[#059669]"
                >
                  Upload Photo
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <Label required>First Name</Label>
                <TextInput
                  value={form.firstName}
                  onChange={(e) => set("firstName", e.target.value)}
                  placeholder="Enter first name"
                  required
                />
              </div>
              <div>
                <Label required>Last Name</Label>
                <TextInput
                  value={form.lastName}
                  onChange={(e) => set("lastName", e.target.value)}
                  placeholder="Enter last name"
                  required
                />
              </div>
              <div>
                <Label required>Phone Number</Label>
                <div className="flex overflow-hidden rounded-lg border border-[#e5e7eb]">
                  <span className="flex items-center gap-1 border-r border-[#e5e7eb] bg-[#f9fafb] px-3 text-sm text-[#6b7280]">
                    <span className="relative block size-3.5">
                      <Image src={`${ASSET}/phone.svg`} alt="" fill className="object-contain" />
                    </span>
                    +91
                  </span>
                  <input
                    value={form.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    placeholder="98765 43210"
                    required
                    className="min-w-0 flex-1 px-3 py-2.5 text-sm outline-none"
                  />
                </div>
              </div>
              <div>
                <Label required>Email Address</Label>
                <TextInput
                  type="email"
                  value={form.email}
                  onChange={(e) => set("email", e.target.value)}
                  placeholder="name@kisansangam.com"
                  required
                />
              </div>
              <div>
                <Label required>Date of Birth</Label>
                <div className="relative">
                  <TextInput
                    type="date"
                    value={form.dob}
                    onChange={(e) => set("dob", e.target.value)}
                    required
                    className="pr-10"
                  />
                  <span className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2">
                    <Image src={`${ASSET}/calendar.svg`} alt="" fill className="object-contain" />
                  </span>
                </div>
              </div>
              <div>
                <Label required>Gender</Label>
                <SelectInput
                  value={form.gender}
                  onChange={(e) => set("gender", e.target.value)}
                >
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </SelectInput>
              </div>
            </div>
          </Card>

          <Card title="Address Details" icon={`${ASSET}/map-pin.svg`}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Label required>Address Line 1</Label>
                <TextInput
                  value={form.address1}
                  onChange={(e) => set("address1", e.target.value)}
                  placeholder="House no, Street name, Land mark"
                  required
                />
              </div>
              <div className="sm:col-span-2">
                <Label>Address Line 2</Label>
                <TextInput
                  value={form.address2}
                  onChange={(e) => set("address2", e.target.value)}
                  placeholder="Area, Locality"
                />
              </div>
              <div>
                <Label required>District</Label>
                <SelectInput
                  value={form.district}
                  onChange={(e) => set("district", e.target.value)}
                >
                  {REGIONS.map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </SelectInput>
              </div>
              <div>
                <Label required>City/Village</Label>
                <TextInput
                  value={form.city}
                  onChange={(e) => set("city", e.target.value)}
                  placeholder="Enter city or village"
                  required
                />
              </div>
              <div>
                <Label required>State</Label>
                <SelectInput value={form.state} onChange={(e) => set("state", e.target.value)}>
                  <option>Gujarat</option>
                  <option>Maharashtra</option>
                  <option>Rajasthan</option>
                </SelectInput>
              </div>
              <div>
                <Label required>PIN Code</Label>
                <TextInput
                  value={form.pin}
                  onChange={(e) => set("pin", e.target.value)}
                  required
                />
              </div>
            </div>
          </Card>

          <Card title="Emergency Contact" icon={`${ASSET}/phone.svg`}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <Label required>Contact Name</Label>
                <TextInput
                  value={form.emergencyName}
                  onChange={(e) => set("emergencyName", e.target.value)}
                  placeholder="Enter kin name"
                  required
                />
              </div>
              <div>
                <Label required>Relationship</Label>
                <SelectInput
                  value={form.relationship}
                  onChange={(e) => set("relationship", e.target.value)}
                >
                  <option>Spouse</option>
                  <option>Parent</option>
                  <option>Sibling</option>
                  <option>Other</option>
                </SelectInput>
              </div>
              <div className="sm:col-span-2">
                <Label required>Phone Number</Label>
                <div className="flex overflow-hidden rounded-lg border border-[#e5e7eb]">
                  <span className="border-r border-[#e5e7eb] bg-[#f9fafb] px-3 py-2.5 text-sm text-[#6b7280]">
                    +91
                  </span>
                  <input
                    value={form.emergencyPhone}
                    onChange={(e) => set("emergencyPhone", e.target.value)}
                    required
                    className="min-w-0 flex-1 px-3 py-2.5 text-sm outline-none"
                  />
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="flex flex-col gap-5">
          <Card title="Employment Details" icon={`${ASSET}/briefcase.svg`}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <Label required>Employee ID</Label>
                <TextInput value={form.employeeId} readOnly className="bg-[#f9fafb]" />
              </div>
              <div>
                <Label required>Role</Label>
                <SelectInput value={form.role} onChange={(e) => set("role", e.target.value)}>
                  <option>Field Agent</option>
                  <option>Field Executive</option>
                  <option>Soil Testing Operator</option>
                  <option>Operations Manager</option>
                </SelectInput>
              </div>
              <div>
                <Label required>Department</Label>
                <SelectInput
                  value={form.department}
                  onChange={(e) => set("department", e.target.value)}
                >
                  <option>Soil Testing</option>
                  <option>Field Operations</option>
                  <option>Finance</option>
                  <option>Support</option>
                </SelectInput>
              </div>
              <div>
                <Label required>Joining Date</Label>
                <TextInput
                  type="date"
                  value={form.joiningDate}
                  onChange={(e) => set("joiningDate", e.target.value)}
                  required
                />
              </div>
              <div className="sm:col-span-2">
                <Label required>Employment Type</Label>
                <div className="flex flex-wrap gap-4 pt-1">
                  {(["Full Time", "Part Time", "Contract"] as const).map((type) => (
                    <label key={type} className="flex items-center gap-2 text-sm text-[#1f2937]">
                      <input
                        type="radio"
                        name="employmentType"
                        checked={form.employmentType === type}
                        onChange={() => set("employmentType", type)}
                        className="accent-[#059669]"
                      />
                      {type}
                    </label>
                  ))}
                </div>
              </div>
              <div className="sm:col-span-2">
                <Label required>Reporting Manager</Label>
                <SelectInput
                  value={form.manager}
                  onChange={(e) => set("manager", e.target.value)}
                >
                  <option>Rajesh Sharma (Supervisor)</option>
                  <option>Priya Shah (Ops Lead)</option>
                  <option>Kiran Joshi (Manager)</option>
                </SelectInput>
              </div>
              <div className="sm:col-span-2">
                <Label required>Monthly Salary</Label>
                <div className="flex overflow-hidden rounded-lg border border-[#e5e7eb]">
                  <span className="border-r border-[#e5e7eb] bg-[#f9fafb] px-3 py-2.5 text-sm text-[#6b7280]">
                    ₹
                  </span>
                  <input
                    value={form.salary}
                    onChange={(e) => set("salary", e.target.value)}
                    placeholder="e.g. 25,000"
                    required
                    className="min-w-0 flex-1 px-3 py-2.5 text-sm outline-none"
                  />
                </div>
              </div>
            </div>
          </Card>

          <Card title="Assigned Regions" icon={`${ASSET}/map.svg`}>
            <p className="mb-3 text-xs text-[#6b7280]">
              Employee will be assigned tasks from selected regions
            </p>
            <div className="grid grid-cols-2 gap-2">
              {REGIONS.map((region) => (
                <label
                  key={region}
                  className="flex items-center gap-2 rounded-lg border border-[#e5e7eb] px-3 py-2 text-sm text-[#1f2937]"
                >
                  <input
                    type="checkbox"
                    checked={form.regions.includes(region)}
                    onChange={() => toggleRegion(region)}
                    className="accent-[#059669]"
                  />
                  {region}
                </label>
              ))}
            </div>
          </Card>

          <Card title="Document Upload" icon={`${ASSET}/file-text.svg`}>
            <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[#d1d5db] bg-[#f9fafb] px-4 py-10 text-center">
              <span className="relative block size-8">
                <Image src={`${ASSET}/upload-cloud.svg`} alt="" fill className="object-contain" />
              </span>
              <p className="text-sm font-semibold text-[#1f2937]">
                Upload Document <span className="text-[#dc2626]">*</span>
              </p>
              <p className="text-xs text-[#6b7280]">Click to upload or drag &amp; drop</p>
            </div>
          </Card>
        </div>

        {error ? (
          <p className="xl:col-span-2 text-sm font-semibold text-[#b91c1c]">{error}</p>
        ) : null}

        <div className="fixed bottom-0 left-0 right-0 z-20 border-t border-[#e5e7eb] bg-white px-4 py-3 sm:px-8 sm:py-4 lg:left-[240px]">
          <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3">
            <Link
              href="/employees"
              className="rounded-lg border border-[#e5e7eb] bg-white px-4 py-2.5 text-sm font-semibold text-[#1f2937]"
            >
              Cancel
            </Link>
            <div className="flex gap-3">
              <Link
                href="/employees"
                className="rounded-lg border border-[#059669] bg-white px-4 py-2.5 text-sm font-semibold text-[#059669]"
              >
                Save as Draft
              </Link>
              <button
                type="submit"
                disabled={pending}
                className="rounded-lg bg-[#1b5e20] px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
              >
                {pending ? "Saving…" : "Add Employee"}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
