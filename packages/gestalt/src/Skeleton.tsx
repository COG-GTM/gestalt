import classnames from 'classnames';
import styles from './Skeleton.css';
import useExperimentalTheme from './utils/useExperimentalTheme';

type Props = {
  /**
   * The animation effect for the skeleton. 'pulse' creates a pulsing opacity effect, 'wave' creates a shimmer effect moving across the skeleton. Use 'none' to disable animation.
   */
  animation?: 'pulse' | 'wave' | 'none';
  /**
   * Available for testing purposes, if needed. Consider [better queries](https://testing-library.com/docs/queries/about/#priority) before using this prop.
   */
  dataTestId?: string;
  /**
   * The height of the skeleton. Can be a number (in pixels) or a string with units (e.g., '100%', '2rem').
   */
  height?: number | string;
  /**
   * The shape variant of the skeleton. 'text' is for text placeholders with a default height of 16px. 'circular' creates a circle (requires equal width and height). 'rectangular' is for general rectangular placeholders.
   */
  variant?: 'text' | 'circular' | 'rectangular';
  /**
   * The width of the skeleton. Can be a number (in pixels) or a string with units (e.g., '100%', '200px').
   */
  width?: number | string;
};

/**
 * [Skeleton](https://gestalt.pinterest.systems/web/skeleton) is a placeholder component that displays a loading state while content is being fetched. It improves perceived performance by showing users a preview of the content layout.
 *
 * ![Skeleton light mode](https://raw.githubusercontent.com/pinterest/gestalt/master/playwright/visual-test/Skeleton.spec.ts-snapshots/Skeleton-chromium-darwin.png)
 * ![Skeleton dark mode](https://raw.githubusercontent.com/pinterest/gestalt/master/playwright/visual-test/Skeleton-dark.spec.ts-snapshots/Skeleton-dark-chromium-darwin.png)
 *
 */
export default function Skeleton({
  animation = 'pulse',
  dataTestId,
  height,
  variant = 'text',
  width,
}: Props) {
  const theme = useExperimentalTheme();

  const getVariantClass = () => {
    if (theme.MAIN) {
      if (variant === 'text') return styles.textVR;
      if (variant === 'rectangular') return styles.rectangularVR;
      return styles.circular;
    }
    if (variant === 'text') return styles.text;
    if (variant === 'rectangular') return styles.rectangular;
    return styles.circular;
  };

  const getAnimationClass = () => {
    if (animation === 'none') return undefined;
    if (animation === 'wave') {
      return theme.MAIN ? styles.waveVR : styles.wave;
    }
    return styles.pulse;
  };

  const style: React.CSSProperties = {};

  if (width !== undefined) {
    style.width = typeof width === 'number' ? `${width}px` : width;
  }

  if (height !== undefined) {
    style.height = typeof height === 'number' ? `${height}px` : height;
  }

  if (variant === 'circular' && width !== undefined && height === undefined) {
    style.height = style.width;
  }

  return (
    <div
      className={classnames(
        theme.MAIN ? styles.skeletonVR : styles.skeleton,
        getVariantClass(),
        getAnimationClass(),
      )}
      data-testid={dataTestId}
      style={style}
    />
  );
}

Skeleton.displayName = 'Skeleton';
