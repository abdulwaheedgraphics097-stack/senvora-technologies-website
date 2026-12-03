import { getAllServices } from "@/lib/site";
import { ServiceEditor } from "./service-editor";

export const dynamic = "force-dynamic";

export default async function AdminServicesPage() {
  const all = await getAllServices();
  return (
    <div>
      <h1 className="text-2xl font-semibold text-brand-navy">Services Management</h1>
      <p className="mt-1 text-sm text-slate-600">Add, edit, reorder, publish, or remove services displayed on the website.</p>
      <div className="mt-6 space-y-6">
        <ServiceEditor />
        {all.map((svc) => (
          <ServiceEditor key={svc.id} service={svc} />
        ))}
      </div>
    </div>
  );
}
