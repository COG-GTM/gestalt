import { Box, Flex, ProgressBar, Text } from 'gestalt';

export default function Example() {
  return (
    <Box alignItems="center" display="flex" height="100%" justifyContent="center" padding={8}>
      <Flex direction="column" gap={4} width={300}>
        <Flex direction="column" gap={2}>
          <Text size="200" weight="bold">
            Small
          </Text>
          <ProgressBar accessibilityLabel="Small progress bar" size="sm" value={40} />
        </Flex>
        <Flex direction="column" gap={2}>
          <Text size="200" weight="bold">
            Medium (default)
          </Text>
          <ProgressBar accessibilityLabel="Medium progress bar" size="md" value={60} />
        </Flex>
        <Flex direction="column" gap={2}>
          <Text size="200" weight="bold">
            Large
          </Text>
          <ProgressBar accessibilityLabel="Large progress bar" size="lg" value={80} />
        </Flex>
      </Flex>
    </Box>
  );
}
