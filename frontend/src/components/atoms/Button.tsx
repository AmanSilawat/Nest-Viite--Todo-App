import * as React from 'react';
import { cn } from '../../lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'danger' | 'outline';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 h-9 px-4 py-2',
                    {
                        'bg-blue-600 text-white hover:bg-blue-700 shadow': variant === 'primary',
                        'bg-red-600 text-white hover:bg-red-700 shadow': variant === 'danger',
                        'border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground':
                            variant === 'outline',
                    },
                    className
                )}
                {...props}
            />
        );
    }
);
Button.displayName = 'Button';
