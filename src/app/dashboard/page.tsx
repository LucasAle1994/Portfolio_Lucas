'use client';
import { useState, useEffect, useCallback } from 'react';
import ProjectTable from '@/components/dashboard/ProjectTable';
import ProjectForm from '@/components/dashboard/ProjectForm';
import { projectService, type Project } from '@/services/project.service';

export default function Dashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const mutateProjects = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await projectService.getProjects();
      setProjects(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    mutateProjects();
  }, [mutateProjects]);

  const handleCreate = useCallback(async (formData: FormData) => {
    setError(null);
    setSuccess(null);
    try {
      const imagesFiles = formData.getAll('images') as File[];
      const images = imagesFiles.length > 0 ? await projectService.uploadImages(imagesFiles) : [];
      const projectData = {
        title: formData.get('title') as string,
        description: formData.get('description') as string,
        githubUrl: formData.get('githubUrl') as string || undefined,
        demoUrl: formData.get('demoUrl') as string || undefined,
        images,
      };
      const newProject = await projectService.createProject(projectData);
      setProjects(prev => [newProject, ...prev]);
      setSuccess('Proyecto creado exitosamente');
      formData.set('reset', 'true'); // signal reset
    } catch (err: any) {
      setError(err.message);
    }
  }, []);

  const handleEdit = useCallback(async (formData: FormData) => {
    if (!selectedProject) return;
    setError(null);
    setSuccess(null);
    try {
      const imagesFiles = formData.getAll('images') as File[];
      const images = imagesFiles.length > 0 ? await projectService.uploadImages(imagesFiles) : selectedProject.images;
      const projectData: Partial<Project> = {
        title: formData.get('title') as string,
        description: formData.get('description') as string,
        githubUrl: formData.get('githubUrl') as string || undefined,
        demoUrl: formData.get('demoUrl') as string || undefined,
        images,
      };
      const updatedProject = await projectService.updateProject(selectedProject.id, projectData);
      setProjects(prev => prev.map(p => p.id === selectedProject.id ? updatedProject : p));
      setSelectedProject(null);
      setSuccess('Proyecto actualizado exitosamente');
    } catch (err: any) {
      setError(err.message);
    }
  }, [selectedProject]);

  const handleDelete = useCallback(async (id: string) => {
    if (!confirm('¿Eliminar este proyecto permanentemente?')) return;
    setError(null);
    setSuccess(null);
    try {
      await projectService.deleteProject(id);
      setProjects(prev => prev.filter(p => p.id !== id));
      setSuccess('Proyecto eliminado');
    } catch (err: any) {
      setError(err.message);
    }
  }, []);

  const selectForEdit = useCallback((project: Project) => {
    setSelectedProject(project);
  }, []);

  return (
    <div className="container mx-auto py-10 px-4">
      {/* Feedback */}
      {(error || success) && (
        <div className="mb-6 p-4 rounded-lg bg-blue-50 border border-blue-200">
          <p className={`text-sm ${error ? 'text-red-600' : 'text-green-600'}`}>
            {error || success}
          </p>
        </div>
      )}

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
              <h3 className="text-2xl font-semibold">
                Proyectos {loading ? ' (cargando...)' : `(${projects.length})`}
              </h3>
              <p className="text-sm text-gray-500">Todos tus proyectos</p>
            </div>
            <div className="p-6 pt-0">
              <ProjectTable 
                projects={projects} 
                loading={loading}
                onEdit={selectForEdit}
                onDelete={handleDelete}
              />
            </div>
          </div>
        </div>

        {/* Formulario */}
        <div className="space-y-6">
          <div className="rounded-lg border bg-white shadow-sm">
            <div className="flex flex-col space-y-1.5 p-6">
              <h3 className="text-2xl font-semibold">
                {selectedProject ? 'Editar Proyecto' : 'Nuevo Proyecto'}
              </h3>
              <p className="text-sm text-gray-500">Información del proyecto</p>
            </div>
            <div className="p-6 pt-0">
              <ProjectForm 
                initialData={selectedProject || undefined}
                onSubmit={selectedProject ? handleEdit : handleCreate}
                loading={loading}
                onCancel={() => setSelectedProject(null)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}



