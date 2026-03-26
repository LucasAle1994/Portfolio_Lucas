import type { Project } from '@/services/project.service';

interface ProjectTableProps {
  projects: Project[];
  loading: boolean;
  onEdit: (project: Project) => void;
  onDelete: (id: string) => void;
}

export default function ProjectTable({ projects, loading, onEdit, onDelete }: ProjectTableProps) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Proyectos ({projects.length})</h3>
        <button className="h-9 px-3 rounded-md border border-gray-300 bg-white hover:bg-gray-50 text-sm font-medium" disabled={loading}>
          Filtros
        </button>
      </div>
      
      <div className="rounded-md border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b">
              <th className="w-[50px] h-12 px-4 text-left align-middle font-medium text-gray-500">ID</th>
              <th className="h-12 px-4 text-left align-middle font-medium text-gray-500">Título</th>
              <th className="h-12 px-4 text-left align-middle font-medium text-gray-500">Imágenes</th>
              <th className="h-12 px-4 text-left align-middle font-medium text-gray-500">Estado</th>
              <th className="h-12 px-4 text-left align-middle font-medium text-gray-500">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr key={project.id} className="border-b hover:bg-gray-50 transition-colors">
                <td className="p-4 align-middle font-medium">#{project.id.slice(0, 8)}</td>
                <td className="p-4 align-middle font-semibold max-w-[200px] truncate" title={project.title}>
                  {project.title}
                </td>
                <td className="p-4 align-middle">
                  <span className="inline-flex items-center rounded-full bg-gray-200 px-2.5 py-0.5 text-xs font-semibold text-gray-800">
                    {project.images?.length ?? 0}
                  </span>
                </td>
                <td className="p-4 align-middle">
                  <span className="inline-flex items-center rounded-full bg-green-500 px-2.5 py-0.5 text-xs font-semibold text-white">
                    Activo
                  </span>
                </td>
                <td className="p-4 align-middle">
                  <div className="flex gap-2">
                    <button 
                      className="h-9 px-3 rounded-md border border-gray-300 bg-white hover:bg-gray-50 text-sm font-medium transition-colors"
                      onClick={() => onEdit(project)}
                      disabled={loading}
                    >
                      Editar
                    </button>
                    <button 
                      className="h-9 px-3 rounded-md bg-red-500 text-white hover:bg-red-600 text-sm font-medium transition-colors"
                      onClick={() => onDelete(project.id)}
                      disabled={loading}
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {projects.length === 0 && !loading && (
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 0v6m0-6H3m6 0h12" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold mb-2">No hay proyectos</h3>
          <p className="text-gray-500 mb-6">Crea tu primer proyecto para empezar.</p>
          <button className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 font-medium transition-colors">
            Crear proyecto
          </button>
        </div>
      )}

      {loading && (
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          <p className="text-sm text-gray-500 mt-2">Cargando proyectos...</p>
        </div>
      )}
    </div>
  );
}


