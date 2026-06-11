/** Shared domain types — mirror app/schemas.py on the backend. */

export type Tier = "low" | "moderate" | "high";
export type PatientStatus = "pending" | "accepted" | "rescheduled";
export type Mode = "Video" | "Home visit";
export type View = "queue" | "schedule" | "patients" | "messages" | "reports" | "settings";

export interface Patient {
  id: number;
  name: string;
  age: number;
  gender: "M" | "F" | "O";
  symptom: string;
  onset: string;
  score: number;
  tier: Tier;
  flags: string[];
  comorb: string[];
  mode: Mode;
  time: string;
  color: string;
  status: PatientStatus;
}

export interface ScheduleSlot {
  t: string;
  pid: number | null;
  open: boolean;
  now: boolean;
}

export interface ScheduleResponse {
  slots: ScheduleSlot[];
  open_slots: string[];
}

export interface Msg {
  who: "me" | "them";
  t: string;
  txt: string;
}

export interface Thread {
  patient_id: number;
  unread: boolean;
  msgs: Msg[];
}

export interface ThreadSummary {
  patient_id: number;
  name: string;
  color: string;
  unread: boolean;
  last: Msg | null;
}

export interface Stats {
  booked_today: number;
  video: number;
  home_visits: number;
  high_triage_pending: number;
  pending: number;
  avg_response_min: number;
  rating: number;
  reviews: number;
  available: boolean;
  unread_messages: number;
}

export interface Profile {
  name: string;
  speciality: string;
  fee: number;
  languages: string;
  bio: string;
  accept_video: boolean;
  accept_home_visits: boolean;
  auto_accept_low: boolean;
  whatsapp_notifications: boolean;
}

export interface Reports {
  summary: {
    consults: number;
    delta_pct: number;
    completion_pct: number;
    no_shows: number;
    avg_consult_min: number;
    earnings_inr: number;
  };
  consults_by_day: { day: string; n: number }[];
  triage_mix: { tier: Tier; n: number; pct: number }[];
  top_symptoms: { symptom: string; n: number }[];
}
