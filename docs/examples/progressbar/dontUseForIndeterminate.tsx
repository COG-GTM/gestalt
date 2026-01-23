import { Box, Flex, ProgressBar, Text } from 'gestalt';

export default function Example() {
  return (
    <Box alignItems="center" display="flex" height="100%" justifyContent="center" padding={8}>
      <Flex direction="column" gap={2} width={300}>
        <Text size="200" weight="bold">
          Loading...
        </Text>
        <ProgressBar accessibilityLabel="Loading content" value={50} />
        <Text color="subtle" size="100">
          Please wait while we fetch your data
        </Text>
      </Flex>
    </Box>
  );
}
