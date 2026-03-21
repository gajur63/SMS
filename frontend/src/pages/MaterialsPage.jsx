import { useCallback, useEffect, useState, useRef } from 'react';
import { api } from '../lib/api';
import PageHeader from '../components/shared/PageHeader';
import DataTable from '../components/shared/DataTable';
import { Trash2, Upload } from 'lucide-react';

export default function MaterialsPage({ token, user }) {
  const [materials, setMaterials] = useState([]);
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({ title: '', type: 'file', url: '', courseId: '' });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitLoading, setSubmitLoading] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const loadMaterials = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [materialsRes, coursesRes] = await Promise.all([
        api.listMaterials(token),
        user.role === 'teacher' || user.role === 'admin'
          ? api.listCourses(token)
          : Promise.resolve({ courses: [] })
      ]);
      setMaterials(materialsRes.materials || []);
      setCourses(coursesRes.courses || []);
    } catch (requestError) {
      setError(requestError.message || 'Failed to load materials.');
    } finally {
      setLoading(false);
    }
  }, [token, user.role]);

  useEffect(() => {
    loadMaterials();
  }, [loadMaterials]);

  function handleTypeChange(type) {
    setForm((prev) => ({
      ...prev,
      type,
      url: type === 'file' ? '' : (prev.url || '')
    }));
    if (type === 'file') {
      setFile(null);
    }
  }

  function handleDrag(e) {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }

  function handleDrop(e) {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  }

  async function createMaterial(event) {
    event.preventDefault();
    setSubmitLoading(true);
    setError('');
    try {
      if (form.type === 'file') {
        if (!file) {
          setError('Please select a file');
          setSubmitLoading(false);
          return;
        }
        const formData = new FormData();
        formData.append('title', form.title);
        formData.append('type', form.type);
        formData.append('file', file);
        if (form.courseId) {
          formData.append('courseId', form.courseId);
        }
        await api.createMaterial(formData, token);
      } else {
        if (!form.url) {
          setError('Please enter a URL');
          setSubmitLoading(false);
          return;
        }
        const formData = new FormData();
        formData.append('title', form.title);
        formData.append('type', form.type);
        formData.append('url', form.url);
        if (form.courseId) {
          formData.append('courseId', form.courseId);
        }
        await api.createMaterial(formData, token);
      }
      
      setForm({ title: '', type: 'file', url: '', courseId: '' });
      setFile(null);
      setSuccess('Material added successfully!');
      setTimeout(() => setSuccess(''), 3000);
      await loadMaterials();
    } catch (requestError) {
      setError(requestError.message || 'Could not create material.');
    } finally {
      setSubmitLoading(false);
    }
  }

  async function deleteMaterial(materialId) {
    setDeleteLoading(true);
    try {
      await api.deleteMaterial(materialId, token);
      setSuccess('Material deleted successfully!');
      setTimeout(() => setSuccess(''), 3000);
      setConfirmDelete(null);
      await loadMaterials();
    } catch (requestError) {
      setError(requestError.message || 'Could not delete material.');
    } finally {
      setDeleteLoading(false);
    }
  }

  const canDeleteMaterial = (material) => {
    return user.role === 'admin' || (user.role === 'teacher' && material.createdBy === user.id);
  };

  const getFileUrl = (material) => {
    if (material.type === 'file') {
      return api.getPublicFileUrl(material.url);
    }
    return material.url;
  };

  const tableRows = materials.map((item) => {
    const cells = [
      item.title,
      <span key={`type-${item.id}`} className="type-badge">{item.type}</span>,
      item.courseId || '-',
      <a 
        href={getFileUrl(item)} 
        target="_blank" 
        rel="noreferrer" 
        key={`link-${item.id}`}
        className="material-link"
      >
        {item.type === 'file' ? 'Download' : 'Open'}
      </a>
    ];

    if (user.role === 'teacher' || user.role === 'admin') {
      cells.push(
        <div key={`delete-${item.id}`} className="material-actions">
          {canDeleteMaterial(item) && (
            <button
              className="delete-btn"
              onClick={() => setConfirmDelete(item.id)}
              title="Delete material"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
      );
    }

    return cells;
  });

  const columns = ['Title', 'Type', 'Course ID', 'Link'];
  if (user.role === 'teacher' || user.role === 'admin') {
    columns.push('Actions');
  }

  return (
    <div className="function-page">
      <PageHeader title="Materials" subtitle="Share and access learning resources." />

      {(user.role === 'teacher' || user.role === 'admin') && (
        <form className="form-panel" onSubmit={createMaterial}>
          <h3>Add Material</h3>
          
          <div className="form-row">
            <input
              placeholder="Title"
              value={form.title}
              onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
              required
            />
            
            <div className="type-selector">
              {['file', 'link'].map((type) => (
                <label key={type} className="radio-label">
                  <input
                    type="radio"
                    value={type}
                    checked={form.type === type}
                    onChange={() => handleTypeChange(type)}
                  />
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </label>
              ))}
            </div>

            {form.type === 'file' ? (
              <div
                className={`file-drop-zone ${dragActive ? 'active' : ''}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={24} />
                <p>{file ? file.name : 'Select file'}</p>
                <input
                  ref={fileInputRef}
                  type="file"
                  style={{ display: 'none' }}
                  onChange={(e) => e.target.files && setFile(e.target.files[0])}
                />
              </div>
            ) : (
              <input
                placeholder="Resource URL"
                value={form.url}
                onChange={(event) => setForm((prev) => ({ ...prev, url: event.target.value }))}
                required={form.type !== 'file'}
              />
            )}

            <select
              value={form.courseId}
              onChange={(event) => setForm((prev) => ({ ...prev, courseId: event.target.value }))}
            >
              <option value="">No course link</option>
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.title}
                </option>
              ))}
            </select>

            <button 
              className="primary-button" 
              type="submit"
              disabled={submitLoading}
            >
              {submitLoading ? 'Adding...' : 'Add'}
            </button>
          </div>
        </form>
      )}

      {error ? <p className="status error">{error}</p> : null}
      {success ? <p className="status success">{success}</p> : null}

      {confirmDelete && (
        <div className="modal-overlay">
          <div className="modal-dialog">
            <h3>Delete Material?</h3>
            <p>This action cannot be undone.</p>
            <div className="modal-actions">
              <button
                className="secondary-button"
                onClick={() => setConfirmDelete(null)}
                disabled={deleteLoading}
              >
                Cancel
              </button>
              <button
                className="danger-button"
                onClick={() => deleteMaterial(confirmDelete)}
                disabled={deleteLoading}
              >
                {deleteLoading ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}

      {!loading && materials.length === 0 ? (
        <div className="empty-state">
          <p>No materials yet. {user.role === 'teacher' || user.role === 'admin' ? 'Add one above!' : ''}</p>
        </div>
      ) : (
        <DataTable
          columns={columns}
          loading={loading}
          rows={tableRows}
        />
      )}
    </div>
  );
}
