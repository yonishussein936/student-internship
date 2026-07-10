import React, { useState } from 'react';
import { FiX } from 'react-icons/fi';
import styles from './InternshipModal.module.css';

const EMPTY_FORM = {
  title: '',
  department: '',
  location: '',
  duration: '',
  salary: '',
  requirements: '',
  deadline: '',
};

export default function InternshipModal({ open, onClose, onSubmit }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  if (!open) return null;

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = () => {
    const nextErrors = {};
    Object.entries(form).forEach(([key, value]) => {
      if (!value.trim()) nextErrors[key] = 'This field is required.';
    });
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(form);
    setForm(EMPTY_FORM);
  };

  const fields = [
    { key: 'title', label: 'Internship Title', placeholder: 'e.g. Frontend Engineer Intern' },
    { key: 'department', label: 'Department', placeholder: 'e.g. Engineering' },
    { key: 'location', label: 'Location', placeholder: 'e.g. Remote / New York, NY' },
    { key: 'duration', label: 'Duration', placeholder: 'e.g. 3 months' },
    { key: 'salary', label: 'Salary', placeholder: 'e.g. $1,800/mo' },
    { key: 'deadline', label: 'Application Deadline', type: 'date' },
  ];

  return (
    <div className={styles.overlay} onMouseDown={onClose}>
      <div className={styles.dialog} onMouseDown={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h3>Post New Internship</h3>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
            <FiX />
          </button>
        </div>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.grid}>
            {fields.map((f) => (
              <label key={f.key} className={styles.field}>
                <span className={styles.fieldLabel}>{f.label}</span>
                <input
                  type={f.type || 'text'}
                  placeholder={f.placeholder}
                  value={form[f.key]}
                  onChange={handleChange(f.key)}
                  className={`${styles.input} ${errors[f.key] ? styles.inputError : ''}`}
                />
                {errors[f.key] && <span className={styles.errorText}>{errors[f.key]}</span>}
              </label>
            ))}

            <label className={`${styles.field} ${styles.fullWidth}`}>
              <span className={styles.fieldLabel}>Requirements</span>
              <textarea
                rows={3}
                placeholder="e.g. Familiar with React, comfortable with Git workflows…"
                value={form.requirements}
                onChange={handleChange('requirements')}
                className={`${styles.textarea} ${errors.requirements ? styles.inputError : ''}`}
              />
              {errors.requirements && (
                <span className={styles.errorText}>{errors.requirements}</span>
              )}
            </label>
          </div>

          <div className={styles.footer}>
            <button type="button" className={styles.cancelBtn} onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className={`${styles.submitBtn} ripple`}>
              Post Internship
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
