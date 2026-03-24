import ProjectTable from '@/components/dashboard/ProjectTable';
import ProjectForm from '@/components/dashboard/ProjectForm';

export default function Dashboard() {
  return (
    <div className="container mx-auto py-10 px-4">
      <div className="grid lg:grid-cols-4 gap-8 mb-8">
        <div className="rounded-lg border bg-white shadow-sm p-6">
          <div className="flex flex-col space-y-1.5">
            <h3 className="text-3xl font-bold">Admin Dashboard</h3>
            <p className="text-sm text-gray-500">Gestiona tus proyectos</p>
          </div>
          <p className="text-lg text-gray-500">
            Crea, edita y elimina proyectos de tu portfolio.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Lista de proyectos */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-lg border bg-white shadow-sm">
            <div className="flex flex-col space-y-1.5 p-6">
              <h3 className="text-2xl font-semibold">Proyectos</h3>
              <p className="text-sm text-gray-500">Todos tus proyectos</p>
            </div>
            <div className="p-6 pt-0">
              <ProjectTable />
            </div>
          </div>
        </div>

        {/* Formulario */}
        <div className="space-y-6">
          <div className="rounded-lg border bg-white shadow-sm">
            <div className="flex flex-col space-y-1.5 p-6">
              <h3 className="text-2xl font-semibold">Nuevo Proyecto</h3>
              <p className="text-sm text-gray-500">Información del proyecto</p>
            </div>
            <div className="p-6 pt-0">
              <ProjectForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


