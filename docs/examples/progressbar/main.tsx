import { Box, ProgressBar } from 'gestalt';

export default function Example() {
  return (
    <Box alignItems="center" display="flex" height="100%" justifyContent="center" padding={8}>
      <Box width={300}>
        <ProgressBar accessibilityLabel="Profile completion progress" value={65} />
      </Box>
    </Box>
  );
}
