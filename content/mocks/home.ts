/**
 * Illustrative data for the home-page mock UIs (spec §6). Every mock that shows it is
 * labelled "Sample data" — none of this is a real patient, customer or statistic (spec §15).
 * Amounts are numbers; they are formatted with the site currency at render time.
 */
import type { Tone } from "@/components/ui/tag";

export const heroCards = {
  vitals: { label: "Vitals · Bed 12", hr: "HR 78", spo2: "SpO₂ 98%", bp: "BP 142/91" },
  queue: { label: "Doctor queue", count: 7 },
  lab: { title: "CBC result verified", subtitle: "Released to Dr. Mehta · 2 flags" },
  revenue: { label: "Revenue today", amount: 48210 },
};

export const alertFeed: { tag: string; tone: Tone; text: string; time: string }[] = [
  { tag: "Alert", tone: "alert", text: "BP 168/102 · Bed 12 · Dr. Mehta notified", time: "09:41" },
  { tag: "Lab", tone: "warn", text: "WBC 12.8 above range · LAB-55120", time: "09:38" },
  { tag: "Queue", tone: "info", text: "Cardiology wait above 20 min · 2 slots opened", time: "09:30" },
  { tag: "Stock", tone: "warn", text: "Amoxicillin 500 mg below reorder level", time: "09:22" },
  { tag: "Vitals", tone: "ok", text: "SpO₂ back in range · Bed 4", time: "09:15" },
  { tag: "Expiry", tone: "alert", text: "Insulin glargine batch B-2291 expires in 14 days", time: "09:02" },
  { tag: "Lab", tone: "ok", text: "HbA1c verified and released", time: "08:55" },
];

export const patient = {
  initials: "EM",
  name: "Elena Marsh",
  meta: "MRN-2026-004817 · 42 F · O+",
  tag: "Insured",
  fields: [
    { label: "Allergy", value: "Penicillin", alert: true },
    { label: "BMI", value: "23.4", mono: true },
    { label: "Last BP", value: "128/84", mono: true },
  ],
  timeline: [
    { title: "Lab released", detail: "Lipid panel, 1 flag", when: "Today 09:12" },
    { title: "Consultation", detail: "Dr. Mehta, Cardiology", when: "Nov 18" },
    { title: "Prescription", detail: "Atorvastatin 20 mg, 30 days", when: "Nov 18" },
    { title: "Invoice paid", detail: "UPI", when: "Nov 18" },
  ],
  phone: { greeting: "Good morning,", name: "Elena", nextVisit: "Tue · 10:30", doctor: "Dr. Mehta · Room 4B", outstanding: 120 },
};

export const doctorConsult = {
  queue: [
    { name: "Tomás Rivera", detail: "10:00 · In progress", active: true },
    { name: "Grace Okafor", detail: "10:15 · Checked in" },
    { name: "Ming Li", detail: "10:30 · Confirmed" },
    { name: "Sara Novak", detail: "10:45 · Telemedicine" },
  ],
  complaint: "Sore throat, low-grade fever for 3 days",
  plan: "Viral pharyngitis likely. Fluids, rest, symptomatic care; review in 5 days.",
  icd: { code: "J06.9", label: "Acute upper respiratory infection" },
};

export const appointment = {
  id: "APT-88213",
  defaultStage: 2,
  stages: [
    { label: "Scheduled", note: "Slot reserved from the doctor's availability; confirmation sent by email and SMS." },
    { label: "Confirmed", note: "Patient confirmed. Reminders go out 24 hours and 1 hour before the visit." },
    { label: "Checked in", note: "Front desk checks the patient in, a visit opens and they join the live queue." },
    { label: "In progress", note: "The doctor starts the consultation; nurse vitals are already on the chart." },
    { label: "Completed", note: "Visit summary saved, follow-up booked and the invoice generated automatically." },
  ],
};

export type CalendarEventKind = "visit" | "new" | "block" | "off";
export const calendar = {
  title: "Dr. Mehta · Week view",
  note: "Slots auto-generated",
  days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
  hours: ["8:00", "9:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00"],
  /** day: 0–4, start: hour index 0–7, span: hours */
  events: [
    { day: 0, start: 0, span: 1, label: "Rivera · Follow-up", kind: "visit" },
    { day: 0, start: 1, span: 2, label: "Okafor · New", kind: "new" },
    { day: 0, start: 4, span: 1, label: "Lunch", kind: "off" },
    { day: 1, start: 0, span: 2, label: "Echo clinic", kind: "block" },
    { day: 1, start: 3, span: 1, label: "Li · Labs", kind: "visit" },
    { day: 1, start: 5, span: 2, label: "Novak · Video", kind: "new" },
    { day: 2, start: 0, span: 8, label: "On leave", kind: "off" },
    { day: 3, start: 1, span: 1, label: "Price · Review", kind: "visit" },
    { day: 3, start: 2, span: 2, label: "Ward round", kind: "block" },
    { day: 3, start: 6, span: 1, label: "Sato · New", kind: "new" },
    { day: 4, start: 0, span: 1, label: "Shah · Follow-up", kind: "visit" },
    { day: 4, start: 2, span: 1, label: "Peña · New", kind: "new" },
    { day: 4, start: 4, span: 3, label: "Procedures", kind: "block" },
  ] as { day: number; start: number; span: number; label: string; kind: CalendarEventKind }[],
};

export const invoice = {
  number: "INV-2026-11-0472",
  lines: [
    { label: "Consultation — Cardiology", amount: 300 },
    { label: "Lipid panel + CBC", amount: 180 },
    { label: "Echocardiogram", amount: 720 },
    { label: "Discount (insurance network)", amount: -60, muted: true },
    { label: "Tax", amount: 100, muted: true },
  ],
  total: 1240,
  methods: [
    { id: "cash", label: "Cash" },
    { id: "card", label: "Card" },
    { id: "upi", label: "UPI" },
    { id: "bank", label: "Bank transfer" },
  ],
  defaultMethod: "upi",
  defaultPaid: 800,
  step: 10,
};

export const prescription = {
  id: "RX-31007",
  items: [
    { name: "Amoxicillin 500 mg", dose: "1-0-1", timing: "After meals", duration: "7 days", note: "Complete the course" },
    { name: "Paracetamol 650 mg", dose: "1-1-1", timing: "After meals", duration: "3 days", note: "Only if fever" },
    { name: "Pantoprazole 40 mg", dose: "1-0-0", timing: "Before breakfast", duration: "7 days", note: "" },
  ],
};

export const stock: { name: string; pct: number; reorder: number; meta: string; tag: string; tone: Tone }[] = [
  { name: "Amoxicillin 500 mg", pct: 18, reorder: 25, meta: "Batch A-1120 · exp 2027-08", tag: "Reorder", tone: "warn" },
  { name: "Paracetamol 650 mg", pct: 76, reorder: 20, meta: "Batch P-9041 · exp 2028-01", tag: "Healthy", tone: "ok" },
  { name: "Insulin glargine", pct: 42, reorder: 30, meta: "Batch B-2291 · exp in 14 days", tag: "Expiring", tone: "alert" },
  { name: "Surgical gloves (M)", pct: 64, reorder: 35, meta: "Supplier: MedLine Partners", tag: "Healthy", tone: "ok" },
  { name: "Saline 0.9% 500 ml", pct: 9, reorder: 20, meta: "Batch S-3307 · exp 2027-03", tag: "Low stock", tone: "alert" },
];

export const labOrder = {
  title: "Lab order · LAB-55120 · CBC",
  defaultStage: 3,
  stages: ["Ordered", "Sample collected", "Processing", "Completed", "Verified", "Released"],
  results: [
    { test: "Hemoglobin", value: "11.2 g/dL", ref: "13.0–17.0", flag: "Low", tone: "alert" },
    { test: "WBC", value: "12.8 ×10³/µL", ref: "4.0–11.0", flag: "High", tone: "warn" },
    { test: "Platelets", value: "245 ×10³/µL", ref: "150–400", flag: "Normal", tone: "ok" },
    { test: "Glucose (fasting)", value: "96 mg/dL", ref: "70–99", flag: "Normal", tone: "ok" },
  ] as { test: string; value: string; ref: string; flag: string; tone: Tone }[],
};

export const analyticsSeries = [
  {
    id: "financial",
    label: "Financial",
    metric: "Monthly revenue",
    big: "{money:1280000|compact}",
    values: [42, 48, 45, 53, 58, 55, 63, 67, 64, 72, 78, 84],
    reports: ["Daily / weekly / monthly revenue", "Payment method breakdown", "Outstanding receivables", "Refund summary"],
  },
  {
    id: "clinical",
    label: "Clinical",
    metric: "Patient visits",
    big: "4,872",
    values: [310, 335, 320, 360, 372, 390, 401, 385, 420, 438, 452, 470],
    reports: ["Patient visit summary", "Diagnosis distribution", "Doctor productivity", "Average consultation time"],
  },
  {
    id: "operational",
    label: "Operational",
    metric: "No-show rate",
    big: "5.9%",
    values: [9.8, 9.1, 8.7, 8.9, 8.2, 7.6, 7.9, 7.1, 6.8, 6.5, 6.2, 5.9],
    reports: ["Appointment statistics", "No-show rates", "Peak hours analysis", "Department utilization"],
  },
  {
    id: "inventory",
    label: "Inventory",
    metric: "Consumption index",
    big: "77",
    values: [62, 58, 66, 71, 64, 69, 75, 73, 70, 78, 81, 77],
    reports: ["Stock levels", "Expiring items", "Consumption trends", "Low-stock history"],
  },
];

export const auditLog = [
  { time: "09:41:07", action: "record.view", detail: "dr.mehta → MedicalRecord #20931" },
  { time: "09:40:52", action: "vital.create", detail: "n.okoro → Vital #88120 (BP 168/102)" },
  { time: "09:40:31", action: "invoice.update", detail: "a.khan → Invoice #472 paid: 0 → 800.00" },
  { time: "09:39:58", action: "auth.failed", detail: "unknown@10.4.2.18 · attempt 3 · locked" },
  { time: "09:39:12", action: "lab.release", detail: "t.ward → LabOrder #55120" },
  { time: "09:38:44", action: "role.update", detail: "admin.aurel → user #311 Nurse → Senior Nurse" },
  { time: "09:38:02", action: "export.create", detail: "a.khan → claims_q3.xlsx" },
  { time: "09:37:30", action: "auth.login", detail: "dr.iyer · 2FA verified" },
  { time: "09:36:49", action: "record.amend", detail: "dr.mehta → MedicalRecord #20877 v2 → v3" },
];
