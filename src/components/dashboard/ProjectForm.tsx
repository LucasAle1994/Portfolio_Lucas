'use client';
import { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import type { Project } from '@/services/project.service';

const projectSchema = z.object({
  title: z.string().min(1, 'Título requerido'),
  description: z.string().min(1, 'Descripción requerida'),
  githubUrl: z.string().optional(),
  demoUrl: z.string().optional(),
});

type ProjectFormData = z.infer<typeof projectSchema>;

interface ProjectFormProps {
  initialData?: Project;
  onSubmit: (formData: FormData) => Promise<void>;
  loading?: boolean;
  onCancel?: () => void;
}

export default function ProjectForm({ initialData, onSubmit, loading = false, onCancel }: ProjectFormProps) {
  const [isEditing, setIsEditing] = useState(false);
  const filesRef = useRef<HTMLInputElement>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
    setValue,
  } = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      title: '',
      description: '',
      githubUrl: '',
      demoUrl: '',
    },
  });

  useEffect(() => {
    if (initialData) {
      setIsEditing(true);
      setValue('title', initialData.title);
      setValue('description', initialData.description);
      setValue('githubUrl', initialData.githubUrl || '');
      setValue('demoUrl', initialData.demoUrl || '');
      // Clear files for new uploads
      if (filesRef.current) filesRef.current.value = '';
    } else {
      setIsEditing(false);
      reset();
      if (filesRef.current) filesRef.current.value = '';
    }
  }, [initialData, setValue, reset]);

  const handleFormSubmit = async (data: ProjectFormData) => {
    const formData = new FormData();
    formData.append('title', data.title);
    formData.append('description', data.description);
    if (data.githubUrl) formData.append('githubUrl', data.githubUrl);
    if (data.demoUrl) formData.append('demoUrl', data.demoUrl);
    
    if (filesRef.current?.files && filesRef.current.files.length > 0) {
      Array.from(filesRef.current.files).forEach((file) => {
        formData.append('images', file);
      });
    }
    
    await onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      <div className="space-y-2">
        <label htmlFor="title" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
          Título *
        </label>
        <input
          id="title"
          {...register('title')}
          placeholder="Mi proyecto increíble"
          className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
            errors.title ? 'border-red-500' : 'border-gray-300'
          }`}
          disabled={loading}
        />
        {errors.title && (
          <p className="text-sm text-red-500">{errors.title.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="description" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
          Descripción *
        </label>
        <textarea
          id="description"
          {...register('description')}
          placeholder="Describe tu proyecto..."
          className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
            errors.description ? 'border-red-500' : 'border-gray-300'
          }`}
          rows={4}
          disabled={loading}
        />
        {errors.description && (
          <p className="text-sm text-red-500">{errors.description.message}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label htmlFor="githubUrl" className="text-sm font-medium leading-none">GitHub</label>
          <input
            id="githubUrl"
            {...register('githubUrl')}
            placeholder="https://github.com/user/repo"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            disabled={loading}
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="demoUrl" className="text-sm font-medium leading-none">Demo</label>
          <input
            id="demoUrl"
            {...register('demoUrl')}
            placeholder="https://demo.com"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            disabled={loading}
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="images" className="text-sm font-medium leading-none">Imágenes</label>
        <input 
          ref={filesRef}
          id="images" 
          type="file" 
          multiple 
          accept="image/*" 
          disabled={loading}
          className="w-full file:bg-blue-500 file:text-white file:font-medium file:border-0 file:rounded-md file:px-4 file:py-2 file:mr-4 file:hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-70" 
        />
        <p className={`text-xs ${isEditing ? 'text-gray-500' : 'text-blue-600 font-medium'}`}>
          {isEditing ? 'Sube nuevas imágenes para reemplazar las actuales (PNG, JPG)' : 'Sube múltiples imágenes (PNG, JPG, max 5MB cada una)'}
        </p>
      </div>

      <div className="flex gap-3 pt-2">
        <button 
          type="submit" 
          disabled={loading || !isValid}
          className="flex-1 bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors"
        >
          {loading ? 'Guardando...' : (isEditing ? 'Actualizar Proyecto' : 'Crear Proyecto')}
        </button>
        {isEditing && onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 font-medium text-sm transition-colors"
            disabled={loading}
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}


