import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const projectSchema = z.object({
  title: z.string().min(1, 'Título requerido'),
  description: z.string().min(1, 'Descripción requerida'),
  githubUrl: z.string().optional(),
  demoUrl: z.string().optional(),
});

type ProjectFormData = z.infer<typeof projectSchema>;

export default function ProjectForm() {
  const [isEditing, setIsEditing] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
  } = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      title: '',
      description: '',
      githubUrl: '',
      demoUrl: '',
    },
  });

  const onSubmit = (data: ProjectFormData) => {
    console.log('Proyecto guardado (mock):', data);
    reset();
    setIsEditing(false);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <label htmlFor="title" className="text-sm font-medium">Título *</label>
        <input
          id="title"
          {...register('title')}
          placeholder="Mi proyecto increíble"
          className={`w-full px-3 py-2 border rounded-md ${errors.title ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
        />
        {errors.title && (
          <p className="text-sm text-red-500">{errors.title.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="description" className="text-sm font-medium">Descripción *</label>
        <textarea
          id="description"
          {...register('description')}
          placeholder="Describe tu proyecto..."
          className={`w-full px-3 py-2 border rounded-md ${errors.description ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
          rows={4}
        />
        {errors.description && (
          <p className="text-sm text-red-500">{errors.description.message}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label htmlFor="githubUrl" className="text-sm font-medium">GitHub</label>
          <input
            id="githubUrl"
            {...register('githubUrl')}
            placeholder="https://github.com/user/repo"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="demoUrl" className="text-sm font-medium">Demo</label>
          <input
            id="demoUrl"
            {...register('demoUrl')}
            placeholder="https://demo.com"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="images" className="text-sm font-medium">Imágenes</label>
        <input id="images" type="file" multiple accept="image/*" className="w-full file:bg-blue-500 file:text-white file:font-medium file:border-0 file:rounded-md file:px-4 file:py-2" />
        <p className="text-sm text-gray-500">
          Sube múltiples imágenes (PNG, JPG, max 5MB cada una)
        </p>
      </div>

      <button type="submit" className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed font-medium" disabled={!isValid}>
        {isEditing ? 'Actualizar' : 'Crear Proyecto'}
      </button>
    </form>
  );
}

