import { Box, Flex, ProgressBar, Text } from 'gestalt';

export default function Example() {
  return (
    <Box alignItems="center" display="flex" height="100%" justifyContent="center" padding={8}>
      <Flex direction="column" gap={4} width={300}>
        <Flex direction="column" gap={2}>
          <Text size="200" weight="bold">
            Without label
          </Text>
          <ProgressBar accessibilityLabel="Upload progress" value={45} />
        </Flex>
        <Flex direction="column" gap={2}>
          <Text size="200" weight="bold">
            With label
          </Text>
          <ProgressBar accessibilityLabel="Upload progress" showLabel value={45} />
        </Flex>
      </Flex>
    </Box>
  );
}
