'use client';

export function FieldError({ field, errors }: { field: string; errors: Record<string, string> }) {
  if (!errors[field]) return null;
  return (
    <p className="mt-1.5 text-[0.8125rem] text-danger" id={`${field}-error`}>
      {errors[field]}
    </p>
  );
}
