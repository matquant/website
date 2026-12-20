import React, { useState, useEffect, useRef } from 'react';
import { Lock, KeyRound, Eye, EyeOff, X } from 'lucide-react';
import { Button } from './ui/Button';

interface ProprietaryAuthModalProps {
  onClose: () => void;
  onSuccess: () => void;
}

// Allowed access keys hashes (SHA-256 hex)
const VALID_PASSWORD_HASHES = [
  '81defdcd49d8029d7c545d008b0d6e6aee51809cfec9ec372418e44da6163b86'
];

// Helper to hash password
const hashPassword = async (password: string) => {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
};

export const ProprietaryAuthModal: React.FC<ProprietaryAuthModalProps> = ({
  onClose,
  onSuccess
}) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    inputRef.current?.focus();
    return () => dialog?.close();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPass = password.trim().toLowerCase();

    if (!cleanPass) {
      setError('Please enter a password.');
      inputRef.current?.focus();
      return;
    }

    const hashedPass = await hashPassword(cleanPass);

    if (VALID_PASSWORD_HASHES.includes(hashedPass)) {
      setError('');
      try {
        sessionStorage.setItem('mat_proprietary_auth', 'true');
      } catch (err) {
        console.warn('Session storage unavailable', err);
      }
      onSuccess();
      onClose();
    } else {
      setError('Incorrect password.');
      inputRef.current?.focus();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="Proprietary research"
      onCancel={onClose}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
      className="m-auto w-full max-w-lg max-h-[90dvh] bg-surface text-text backdrop:bg-background/85"
    >
      <div className="relative p-6 md:p-10">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-muted hover:text-white transition-colors p-2"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        {/* Title & Description */}
        <div className="space-y-3 mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-primary/10 border border-primary/30 text-primary">
              <Lock size={22} />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
              Proprietary research
            </h2>
          </div>
          <p className="text-sm text-muted leading-relaxed font-sans">
            Access internal quantitative models, live execution architecture, and proprietary alpha strategies. Authorized MAT researchers and desks only.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="research-password" className="block text-sm font-bold text-muted">
              Password
            </label>
            <div className="relative flex items-center">
              <div className="absolute left-3 text-muted/60 pointer-events-none">
                <KeyRound size={16} />
              </div>
              <input
                id="research-password"
                ref={inputRef}
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                }}
                placeholder="ENTER PASSWORD..."
                className="w-full bg-background border border-white/20 pl-10 pr-12 py-3.5 text-sm text-white placeholder:text-muted/40 focus:border-primary transition-colors"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 text-muted hover:text-white transition-colors p-1"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            {/* Error Message */}
            {error ? (
              <div role="alert" className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 px-3 py-2 mt-2">
                {error}
              </div>
            ) : null}
          </div>



          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button
              type="submit"
              variant="primary"
              className="h-12 flex-1 text-sm"
            >
              Authenticate
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
              className="h-12 sm:w-28 text-sm"
            >
              Cancel
            </Button>
          </div>
        </form>

        {/* Footer Note */}
        <div className="mt-6 pt-4 border-t border-white/5 text-sm text-muted text-center">
          MAT multi-factor alpha repository
        </div>
      </div>
    </dialog>
  );
};
