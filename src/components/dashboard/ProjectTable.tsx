const mockProjects = [
  {
    id: 1,
    title: 'E-commerce Platform',
    description: 'Full stack shopping cart with Stripe integration',
    githubUrl: 'https://github.com/lucas/ecommerce',
    demoUrl: 'https://ecommerce.lucas.dev',
    imageCount: 8,
  },
  {
    id: 2,
    title: 'Dashboard Admin',
    description: 'React dashboard with real-time analytics',
    githubUrl: 'https://github.com/lucas/dashboard',
    demoUrl: null,
    imageCount: 5,
  },
  {
    id: 3,
    title: '3D Portfolio',
    description: 'Next.js portfolio with Three.js animations',
    githubUrl: null,
    demoUrl: 'https://portfolio.lucas.dev',
    imageCount: 12,
  },
];

export default function ProjectTable() {
  const handleEdit = (id: number) => {
    console.log('Editar proyecto:', id);
  };

  const handleDelete = (id: number) => {
    if (confirm('¿Eliminar este proyecto?')) {
      console.log('Eliminar proyecto:', id);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Proyectos ({mockProjects.length})</h3>
        <button className="h-9 px-3 rounded-md border border-gray-300 bg-white hover:bg-gray-50 text-sm font-medium">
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
            {mockProjects.map((project) => (
              <tr key={project.id} className="border-b hover:bg-gray-50 transition-colors">
                <td className="p-4 align-middle font-medium">#{project.id}</td>
                <td className="p-4 align-middle font-semibold max-w-[200px] truncate">
                  {project.title}
                </td>
                <td className="p-4 align-middle">
                  <span className="inline-flex items-center rounded-full bg-gray-200 px-2.5 py-0.5 text-xs font-semibold text-gray-800">
                    {project.imageCount}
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
                      className="h-9 px-3 rounded-md border border-gray-300 bg-white hover:bg-gray-50 text-sm font-medium"
                      onClick={() => handleEdit(project.id)}
                    >
                      Editar
                    </button>
                    <button 
                      className="h-9 px-3 rounded-md bg-red-500 text-white hover:bg-red-600 text-sm font-medium"
                      onClick={() => handleDelete(project.id)}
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

      {mockProjects.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 0v6m0-6H3m6 0h12" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold mb-2">No hay proyectos</h3>
          <p className="text-gray-500 mb-6">Crea tu primer proyecto para empezar.</p>
          <button className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 font-medium">
            Crear proyecto
          </button>
        </div>
      )}
    </div>
  );
}

