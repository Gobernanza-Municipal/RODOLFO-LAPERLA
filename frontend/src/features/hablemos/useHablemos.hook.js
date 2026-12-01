import { useState } from 'react';
import { contactoInputSchema } from '@rodolfo-laperla/shared';
import { submitContacto } from '../../core/api/apiClient.js';

const INITIAL = {
  nombre: '',
  telefono: '',
  zona: 'La Perla Alta',
  mensaje: '',
  aceptoTerminos: false,
  aceptoPrivacidad: false
};

export function useHablemos() {
  const [form, setForm] = useState(INITIAL);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const updateField = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      const valid = contactoInputSchema.parse(form);
      const res = await submitContacto(valid);
      setSuccess(res.message);
      setForm(INITIAL);
    } catch (err) {
      setError(err?.issues?.[0]?.message || err?.message || 'Revisa los datos ingresados.');
    } finally {
      setLoading(false);
    }
  };

  return { form, loading, error, success, updateField, handleSubmit };
}
