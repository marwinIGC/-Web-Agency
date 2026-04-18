import { updateLeadStatus } from "@/lib/actions/admin";
import type { LeadRecord } from "@/lib/types";

import { CardShell } from "@/components/ui/card-shell";
import { StatusBadge } from "@/components/ui/status-badge";

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-KW", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date));
}

export function LeadsTable({ leads }: { leads: LeadRecord[] }) {
  if (!leads.length) {
    return (
      <CardShell className="mt-6 rounded-[1.8rem] p-8">
        <h2 className="text-2xl font-semibold text-white">No leads yet</h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-fade">
          Once visitors submit the project request or contact forms, new leads
          will appear here with filters and status controls.
        </p>
      </CardShell>
    );
  }

  return (
    <CardShell className="mt-6 overflow-hidden rounded-[1.8rem] p-0">
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead>
            <tr className="border-b border-white/8 bg-white/4 text-left text-xs uppercase tracking-[0.24em] text-white/45">
              {["Lead", "Project", "Details", "Status", "Created"].map((heading) => (
                <th key={heading} className="px-5 py-4 font-medium">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.id} className="border-b border-white/8 align-top">
                <td className="px-5 py-5">
                  <p className="font-medium text-white">{lead.name}</p>
                  <p className="mt-2 text-sm text-fade">{lead.business_name || "No business name"}</p>
                  <p className="mt-2 text-sm text-fade">{lead.email}</p>
                  <p className="mt-1 text-sm text-fade">{lead.phone}</p>
                </td>
                <td className="px-5 py-5 text-sm leading-7 text-fade">
                  <p>{lead.service_type || "General enquiry"}</p>
                  <p>{lead.package_name || "No package selected"}</p>
                  <p>{lead.source === "project_request" ? "Project request" : "Contact form"}</p>
                </td>
                <td className="px-5 py-5 text-sm leading-7 text-fade">
                  <p>{lead.timeline || "No timeline"}</p>
                  <p>{lead.budget || "No budget"}</p>
                  <p>
                    Features: {lead.features?.length ? lead.features.join(", ") : "No features selected"}
                  </p>
                  <p>Admin dashboard: {lead.need_admin_dashboard ? "Yes" : "No"}</p>
                  <p>Booking system: {lead.need_booking_system ? "Yes" : "No"}</p>
                  <p className="mt-3 max-w-sm text-white/78">{lead.project_details}</p>
                </td>
                <td className="px-5 py-5">
                  <StatusBadge status={lead.status} />
                  <form action={updateLeadStatus} className="mt-4 space-y-3">
                    <input type="hidden" name="id" value={lead.id} />
                    <select
                      name="status"
                      defaultValue={lead.status}
                      className="h-10 rounded-xl border border-white/10 bg-white/5 px-3 text-sm text-white"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="proposal_sent">Proposal Sent</option>
                      <option value="closed">Closed</option>
                    </select>
                    <button
                      type="submit"
                      className="inline-flex rounded-full border border-white/10 bg-white/6 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/80 transition hover:bg-white/10"
                    >
                      Save
                    </button>
                  </form>
                </td>
                <td className="px-5 py-5 text-sm text-fade">
                  {formatDate(lead.created_at)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </CardShell>
  );
}
