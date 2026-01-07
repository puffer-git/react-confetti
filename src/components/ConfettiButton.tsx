import React, { CSSProperties, ReactNode, ButtonHTMLAttributes } from 'react';
import { useConfetti, ConfettiOptions } from '../providers/ConfettiContext';

export type ButtonVariant = 'contained' | 'outlined' | 'text';
export type ButtonColor = 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info';
export type ButtonSize = 'small' | 'medium' | 'large';

export interface ConfettiButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'onClick'
> {
  children: ReactNode;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  variant?: ButtonVariant;
  color?: ButtonColor;
  size?: ButtonSize;
  disabled?: boolean;
  fullWidth?: boolean;
  confettiOptions?: ConfettiOptions;
  className?: string;
  sx?: CSSProperties;
  style?: CSSProperties;
}

interface VariantStyles {
  backgroundColor: string;
  color: string;
  border?: string;
  '&:hover'?: {
    backgroundColor?: string;
  };
}

interface ColorPalette {
  [key: string]: {
    contained: VariantStyles;
    outlined: VariantStyles;
    text: VariantStyles;
  };
}

/**
 * ConfettiButton - A customizable button component with confetti effect
 *
 * A MUI-like button component that automatically triggers confetti when clicked.
 * Supports multiple variants, colors, and sizes with full customization options.
 */
const ConfettiButton: React.FC<ConfettiButtonProps> = ({
  children,
  onClick,
  variant = 'contained',
  color = 'primary',
  size = 'medium',
  disabled = false,
  fullWidth = false,
  confettiOptions = {},
  className = '',
  sx = {},
  style = {},
  ...otherProps
}) => {
  const { fireConfetti } = useConfetti();
  const [isHovered, setIsHovered] = React.useState<boolean>(false);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled) return;

    // Fire confetti with custom options
    fireConfetti(confettiOptions);

    // Call custom onClick if provided
    if (onClick) {
      onClick(e);
    }
  };

  // Base styles
  const baseStyles: CSSProperties = {
    fontFamily: 'inherit',
    fontWeight: 500,
    textTransform: 'uppercase',
    letterSpacing: '0.02857em',
    cursor: disabled ? 'not-allowed' : 'pointer',
    border: 'none',
    borderRadius: '4px',
    transition: 'all 0.2s ease-in-out',
    outline: 'none',
    position: 'relative',
    overflow: 'hidden',
    width: fullWidth ? '100%' : 'auto',
    opacity: disabled ? 0.6 : 1,
  };

  // Size styles
  const sizeStyles: Record<ButtonSize, CSSProperties> = {
    small: {
      padding: '6px 16px',
      fontSize: '0.8125rem',
      minHeight: '32px',
    },
    medium: {
      padding: '8px 22px',
      fontSize: '0.875rem',
      minHeight: '36px',
    },
    large: {
      padding: '11px 28px',
      fontSize: '0.9375rem',
      minHeight: '42px',
    },
  };

  // Color palette
  const colorPalette: ColorPalette = {
    primary: {
      contained: {
        backgroundColor: '#1976d2',
        color: '#fff',
        '&:hover': { backgroundColor: '#1565c0' },
      },
      outlined: {
        backgroundColor: 'transparent',
        color: '#1976d2',
        border: '1px solid #1976d2',
        '&:hover': { backgroundColor: 'rgba(25, 118, 210, 0.04)' },
      },
      text: {
        backgroundColor: 'transparent',
        color: '#1976d2',
        '&:hover': { backgroundColor: 'rgba(25, 118, 210, 0.04)' },
      },
    },
    secondary: {
      contained: {
        backgroundColor: '#dc004e',
        color: '#fff',
        '&:hover': { backgroundColor: '#c51162' },
      },
      outlined: {
        backgroundColor: 'transparent',
        color: '#dc004e',
        border: '1px solid #dc004e',
        '&:hover': { backgroundColor: 'rgba(220, 0, 78, 0.04)' },
      },
      text: {
        backgroundColor: 'transparent',
        color: '#dc004e',
        '&:hover': { backgroundColor: 'rgba(220, 0, 78, 0.04)' },
      },
    },
    success: {
      contained: {
        backgroundColor: '#2e7d32',
        color: '#fff',
        '&:hover': { backgroundColor: '#1b5e20' },
      },
      outlined: {
        backgroundColor: 'transparent',
        color: '#2e7d32',
        border: '1px solid #2e7d32',
        '&:hover': { backgroundColor: 'rgba(46, 125, 50, 0.04)' },
      },
      text: {
        backgroundColor: 'transparent',
        color: '#2e7d32',
        '&:hover': { backgroundColor: 'rgba(46, 125, 50, 0.04)' },
      },
    },
    error: {
      contained: {
        backgroundColor: '#d32f2f',
        color: '#fff',
        '&:hover': { backgroundColor: '#c62828' },
      },
      outlined: {
        backgroundColor: 'transparent',
        color: '#d32f2f',
        border: '1px solid #d32f2f',
        '&:hover': { backgroundColor: 'rgba(211, 47, 47, 0.04)' },
      },
      text: {
        backgroundColor: 'transparent',
        color: '#d32f2f',
        '&:hover': { backgroundColor: 'rgba(211, 47, 47, 0.04)' },
      },
    },
    warning: {
      contained: {
        backgroundColor: '#ed6c02',
        color: '#fff',
        '&:hover': { backgroundColor: '#e65100' },
      },
      outlined: {
        backgroundColor: 'transparent',
        color: '#ed6c02',
        border: '1px solid #ed6c02',
        '&:hover': { backgroundColor: 'rgba(237, 108, 2, 0.04)' },
      },
      text: {
        backgroundColor: 'transparent',
        color: '#ed6c02',
        '&:hover': { backgroundColor: 'rgba(237, 108, 2, 0.04)' },
      },
    },
    info: {
      contained: {
        backgroundColor: '#0288d1',
        color: '#fff',
        '&:hover': { backgroundColor: '#01579b' },
      },
      outlined: {
        backgroundColor: 'transparent',
        color: '#0288d1',
        border: '1px solid #0288d1',
        '&:hover': { backgroundColor: 'rgba(2, 136, 209, 0.04)' },
      },
      text: {
        backgroundColor: 'transparent',
        color: '#0288d1',
        '&:hover': { backgroundColor: 'rgba(2, 136, 209, 0.04)' },
      },
    },
  };

  // Get variant and color styles
  const variantColorStyles = colorPalette[color]?.[variant] || colorPalette.primary.contained;

  // Merge all styles
  const mergedStyles: CSSProperties = {
    ...baseStyles,
    ...sizeStyles[size],
    backgroundColor: variantColorStyles.backgroundColor,
    color: variantColorStyles.color,
    ...(variantColorStyles.border && { border: variantColorStyles.border }),
    ...sx,
    ...style,
  };

  // Apply hover effect
  const finalStyles: CSSProperties = {
    ...mergedStyles,
    backgroundColor:
      isHovered && !disabled && variantColorStyles['&:hover']?.backgroundColor
        ? variantColorStyles['&:hover'].backgroundColor!
        : mergedStyles.backgroundColor,
  };

  return (
    <button
      className={className}
      onClick={handleClick}
      disabled={disabled}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={finalStyles}
      {...otherProps}
    >
      {children}
    </button>
  );
};

export default ConfettiButton;
