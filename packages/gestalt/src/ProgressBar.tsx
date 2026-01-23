import classnames from 'classnames';
import Box from './Box';
import Flex from './Flex';
import styles from './ProgressBar.css';
import Text from './Text';

type Props = {
  /**
   * String that clients such as VoiceOver will read to describe the element. Always localize the label. See [Accessibility](#Accessibility) section for more info.
   */
  accessibilityLabel: string;
  /**
   * Available for testing purposes, if needed. Consider [better queries](https://testing-library.com/docs/queries/about/#priority) before using this prop.
   */
  dataTestId?: string;
  /**
   * The color of the progress bar fill. Defaults to 'info'.
   */
  color?: 'info' | 'success' | 'warning' | 'error' | 'neutral';
  /**
   * Whether to show the percentage label next to the progress bar.
   */
  showLabel?: boolean;
  /**
   * The size of the progress bar. Defaults to 'md'.
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * The current progress value as a percentage (0-100).
   */
  value: number;
};

/**
 * [ProgressBar](https://gestalt.pinterest.systems/web/progressbar) is a visual indicator of progress toward a goal or completion of a task.
 *
 * ![ProgressBar light mode](https://raw.githubusercontent.com/pinterest/gestalt/master/playwright/visual-test/ProgressBar.spec.ts-snapshots/ProgressBar-chromium-darwin.png)
 * ![ProgressBar dark mode](https://raw.githubusercontent.com/pinterest/gestalt/master/playwright/visual-test/ProgressBar-dark.spec.ts-snapshots/ProgressBar-dark-chromium-darwin.png)
 *
 */
export default function ProgressBar({
  accessibilityLabel,
  dataTestId,
  color = 'info',
  showLabel = false,
  size = 'md',
  value,
}: Props) {
  const normalizedValue = Math.min(100, Math.max(0, value));

  const progressBarContent = (
    <div
      aria-label={accessibilityLabel}
      aria-valuemax={100}
      aria-valuemin={0}
      aria-valuenow={normalizedValue}
      className={classnames(styles.progressBar)}
      data-testid={dataTestId}
      role="progressbar"
    >
      <div className={classnames(styles.track, styles[size])}>
        <div
          className={classnames(styles.fill, styles[size], styles[color])}
          style={{ width: `${normalizedValue}%` }}
        />
      </div>
    </div>
  );

  if (showLabel) {
    return (
      <Flex alignItems="center" gap={{ row: 2, column: 0 }} width="100%">
        <Box flex="grow">{progressBarContent}</Box>
        <Text size="200">{`${Math.round(normalizedValue)}%`}</Text>
      </Flex>
    );
  }

  return progressBarContent;
}

ProgressBar.displayName = 'ProgressBar';
