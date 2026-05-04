import React, { useState, useEffect, useRef } from 'react';
import { Upload, X as XIcon } from 'lucide-react';
import { useNews } from '@/contexts/NewsContext';
import { Button } from '@/components/ui/button';
import { newsImageUrl } from '@/lib/files';

const NewsForm = ({ initialData, onSuccess }) => {
  const { createNews, updateNews, loading } = useNews();
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    content: '',
    image_url: '',
  });
  const [imageFile, setImageFile] = useState(null);          // newly selected file
  const [imagePreview, setImagePreview] = useState('');      // local preview URL
  const [removeExistingImage, setRemoveExistingImage] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        description: initialData.description || '',
        content: initialData.content || '',
        image_url: initialData.image_url || '',
      });
      setImagePreview(newsImageUrl(initialData, { thumb: '800x600' }));
      setRemoveExistingImage(false);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFile = (file) => {
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    setRemoveExistingImage(false);
  };

  const clearImage = () => {
    setImageFile(null);
    setImagePreview('');
    setRemoveExistingImage(true);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.content) return;

    // If a file is attached OR we're removing the existing image, build FormData.
    // Otherwise send a plain object so non-image edits don't drag the binary.
    let payload;
    if (imageFile || removeExistingImage) {
      const fd = new FormData();
      fd.append('title', formData.title);
      fd.append('description', formData.description || '');
      fd.append('content', formData.content);
      fd.append('image_url', formData.image_url || '');
      if (imageFile) fd.append('image', imageFile);
      else fd.append('image', '');           // empty string clears the file
      payload = fd;
    } else {
      payload = formData;
    }

    try {
      if (initialData?.id) {
        await updateNews(initialData.id, payload);
      } else {
        await createNews(payload);
      }
      if (onSuccess) onSuccess();
      if (!initialData) {
        setFormData({ title: '', description: '', content: '', image_url: '' });
        clearImage();
      }
    } catch (_err) {
      // surfaced as toast in NewsContext
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-900"
          placeholder="Article title"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <input
          type="text"
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-900"
          placeholder="Brief summary shown in the news list"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Cover image</label>
        <div className="flex gap-4 items-start">
          {imagePreview ? (
            <div className="relative w-40 h-28 rounded-lg overflow-hidden border border-gray-200 shrink-0">
              <img src={imagePreview} alt="cover preview" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={clearImage}
                className="absolute top-1 right-1 bg-black/70 hover:bg-black text-white rounded-full p-1"
                title="Remove image"
              >
                <XIcon size={14} />
              </button>
            </div>
          ) : (
            <div className="w-40 h-28 rounded-lg border-2 border-dashed border-gray-200 flex items-center justify-center text-gray-400 shrink-0">
              <Upload size={28} />
            </div>
          )}
          <div className="flex-1">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={(e) => handleFile(e.target.files?.[0])}
              className="block w-full text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
            <p className="text-xs text-gray-500 mt-2">JPG, PNG, WebP, or GIF up to 5 MB. Optional — leave blank for the default placeholder.</p>
            <details className="mt-3">
              <summary className="text-xs text-gray-500 cursor-pointer hover:text-gray-700">Or paste an image URL instead</summary>
              <input
                type="url"
                name="image_url"
                value={formData.image_url}
                onChange={handleChange}
                className="mt-2 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-900"
                placeholder="https://example.com/image.jpg"
              />
            </details>
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Content *</label>
        <textarea
          name="content"
          value={formData.content}
          onChange={handleChange}
          required
          rows={8}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-900"
          placeholder="Full article content..."
        />
      </div>

      <Button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700">
        {loading ? 'Saving…' : initialData ? 'Update article' : 'Publish article'}
      </Button>
    </form>
  );
};

export default NewsForm;
