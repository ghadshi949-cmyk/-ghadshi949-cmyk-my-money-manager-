import React, { useState } from 'react';
import { Wallet } from 'lucide-react';

interface AppLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<AppLogoProps['size']>, string> = {
  sm: 'h-8 w-8 rounded-lg',
  md: 'h-9 w-9 rounded-xl',
  lg: 'h-10 w-10 rounded-xl',
  xl: 'h-14 w-14 rounded-2xl',
};

export const AppLogo: React.FC<AppLogoProps> = ({ size = 'md', className = '' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex shrink-0 items-center justify-center bg-emerald-600 text-white shadow-sm ${SIZE_CLASSES[size]} ${className}`}
      >
        <Wallet className={size === 'xl' ? 'h-7 w-7' : size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'} />
      </div>
    );
  }

  return (
    <img
      src="/src/assets/images/money_manager_logo_1798629601012.jpg"
      alt="MY MONEY MANAGER logo"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`shrink-0 object-cover shadow-sm ${SIZE_CLASSES[size]} ${className}`}
    />
  );
};
