import classnames from 'classnames';
import styles from './Skeleton.css';
import useExperimentalTheme from './utils/useExperimentalTheme';

type Props = {
  /**
   * Whether to show the shimmer animation effect. When set to false, displays a static placeholder.
   */
  animation?: boolean;
  /**
   * Available for testing purposes, if needed. Consider [better queries](https://testing-library.com/docs/queries/about/#priority) before using this prop.
   */
  dataTestId?: string;
  /**
   * The height of the skeleton. Can be a number (pixels) or a string (e.g., '100%', '2rem').
   */
  height?: number | string;
  /**
   * The shape of the skeleton placeholder.
   * - `text`: A rounded rectangle suitable for text placeholders (default)
   * - `circle`: A circular shape suitable for avatars or icons
   * - `rectangle`: A rectangle with slightly rounded corners suitable for images or cards
   */
  shape?: 'text' | 'circle' | 'rectangle';
  /**
   * The width of the skeleton. Can be a number (pixels) or a string (e.g., '100%', '200px').
   */
  width?: number | string;
};

/**
 * [Skeleton](https://gestalt.pinterest.systems/web/skeleton) is a placeholder loading component that displays a preview of content while data is being fetched.
 *
 * ![Skeleton light mode](https://raw.githubusercontent.com/pinterest/gestalt/master/playwright/visual-test/Skeleton.spec.ts-snapshots/Skeleton-chromium-darwin.png)
 * ![Skeleton dark mode](https://raw.githubusercontent.com/pinterest/gestalt/master/playwright/visual-test/Skeleton-dark.spec.ts-snapshots/Skeleton-dark-chromium-darwin.png)
 *
 */
export default function Skeleton({
  animation = true,
  dataTestId,
  height = 16,
  shape = 'text',
  width = '100%',
}: Props) {
  const theme = useExperimentalTheme();

  const heightStyle = typeof height === 'number' ? `${height}px` : height;
  const widthStyle = typeof width === 'number' ? `${width}px` : width;

  const getShapeClass = () => {
    if (theme.MAIN) {
      const vrShapeMap = { text: styles.textVR, circle: styles.circleVR, rectangle: styles.rectangleVR };
      return vrShapeMap[shape];
    }
    const classicShapeMap = { text: styles.text, circle: styles.circle, rectangle: styles.rectangle };
    return classicShapeMap[shape];
  };

  const getAnimationClass = () => {
    if (animation) {
      return theme.MAIN ? styles.animatedVR : styles.animated;
    }
    return theme.MAIN ? styles.staticVR : styles.static;
  };

  const shapeClass = getShapeClass();
  const animationClass = getAnimationClass();

  return (
    <div
      aria-busy="true"
      aria-label="Loading"
      className={classnames(styles.skeleton, shapeClass, animationClass)}
      data-test-id={dataTestId}
      role="progressbar"
      style={{
        height: heightStyle,
        width: widthStyle,
      }}
    />
  );
}

Skeleton.displayName = 'Skeleton';
