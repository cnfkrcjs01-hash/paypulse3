import React, { createContext, useContext, useMemo, useState } from 'react';

type TabsContextValue = {
  value: string;
  setValue: (v: string) => void;
};

const TabsContext = createContext<TabsContextValue | null>(null);

type TabsProps = React.HTMLAttributes<HTMLDivElement> & {
  defaultValue: string;
};

export const Tabs: React.FC<TabsProps> = ({ defaultValue, children, className = '' }) => {
  const [value, setValue] = useState(defaultValue);
  const ctx = useMemo(() => ({ value, setValue }), [value]);
  return (
    <TabsContext.Provider value={ctx}>
      <div className={className}>{children}</div>
    </TabsContext.Provider>
  );
};

export const TabsList: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className = '', ...props }) => (
  <div className={`inline-grid gap-2 rounded-md border bg-white p-1 ${className}`} {...props} />
);

type TriggerProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { value: string };
export const TabsTrigger: React.FC<TriggerProps> = ({ value, className = '', children, ...props }) => {
  const ctx = useContext(TabsContext);
  if (!ctx) return null;
  const active = ctx.value === value;
  return (
    <button
      type="button"
      onClick={() => ctx.setValue(value)}
      className={`rounded px-3 py-2 text-sm ${active ? 'bg-gray-900 text-white' : 'text-gray-700'} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

type ContentProps = React.HTMLAttributes<HTMLDivElement> & { value: string };
export const TabsContent: React.FC<ContentProps> = ({ value, children, className = '', ...props }) => {
  const ctx = useContext(TabsContext);
  if (!ctx || ctx.value !== value) return null;
  return (
    <div className={className} {...props}>
      {children}
    </div>
  );
};

