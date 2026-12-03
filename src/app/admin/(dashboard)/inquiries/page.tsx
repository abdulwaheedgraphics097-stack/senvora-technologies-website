import { db } from "@/db";
import { inquiries } from "@/db/schema";
import { desc } from "drizzle-orm";
import { formatDate } from "@/lib/utils";
import { deleteInquiryAction, updateInquiryStatusAction } from "./actions";
import { Mail, Phone, Trash2 } from "lucide-react";
import { ConfirmSubmitButton } from "@/components/admin/confirm-submit-button";

export const dynamic = "force-dynamic";

export default async function AdminInquiriesPage() {
  const rows = await db.select().from(inquiries).orderBy(desc(inquiries.createdAt));
  return (
    <div>
      <h1 className="text-2xl font-semibold text-brand-navy">Contact Inquiries</h1>
      <p className="mt-1 text-sm text-slate-600">View, track, and manage messages submitted from the contact form.</p>
      <div className="mt-6 space-y-4">
        {rows.length === 0 ? (
          <div className="rounded-2xl border border-slate-100 bg-white p-10 text-center text-slate-500 shadow-sm">No inquiries yet.</div>
        ) : rows.map((inq) => (
          <div key={inq.id} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-semibold text-brand-navy">{inq.name}</h2>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${inq.status === "new" ? "bg-cyan-50 text-brand-cyan" : inq.status === "read" ? "bg-slate-100 text-slate-600" : "bg-emerald-50 text-emerald-700"}`}>{inq.status}</span>
                </div>
                <p className="mt-1 text-sm text-slate-500">{inq.subject || "No subject"} · {formatDate(inq.createdAt)}</p>
                <div className="mt-2 flex flex-wrap gap-4 text-sm text-slate-600">
                  <span className="inline-flex items-center gap-1"><Mail className="h-4 w-4" /> {inq.email}</span>
                  {inq.phone && <span className="inline-flex items-center gap-1"><Phone className="h-4 w-4" /> {inq.phone}</span>}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {inq.status !== "read" && (
                  <form action={updateInquiryStatusAction}>
                    <input type="hidden" name="id" value={inq.id} />
                    <input type="hidden" name="status" value="read" />
                    <button className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium hover:border-brand-cyan">Mark Read</button>
                  </form>
                )}
                {inq.status !== "replied" && (
                  <form action={updateInquiryStatusAction}>
                    <input type="hidden" name="id" value={inq.id} />
                    <input type="hidden" name="status" value="replied" />
                    <button className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium hover:border-emerald-300 hover:text-emerald-700">Mark Replied</button>
                  </form>
                )}
                <form action={deleteInquiryAction}>
                  <input type="hidden" name="id" value={inq.id} />
                  <ConfirmSubmitButton message="Delete this inquiry?" className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600" title="Delete"><Trash2 className="h-4 w-4" /></ConfirmSubmitButton>
                </form>
              </div>
            </div>
            <div className="mt-4 rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700 whitespace-pre-line">{inq.message}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
