import { Box, Flex, ProgressBar, Text } from 'gestalt';

export default function Example() {
  return (
    <Box alignItems="center" display="flex" height="100%" justifyContent="center" padding={8}>
      <Flex direction="column" gap={4} width={300}>
        <Flex direction="column" gap={2}>
          <Text size="200" weight="bold">
            Info (default)
          </Text>
          <ProgressBar accessibilityLabel="Info progress bar" color="info" value={50} />
        </Flex>
        <Flex direction="column" gap={2}>
          <Text size="200" weight="bold">
            Success
          </Text>
          <ProgressBar accessibilityLabel="Success progress bar" color="success" value={100} />
        </Flex>
        <Flex direction="column" gap={2}>
          <Text size="200" weight="bold">
            Warning
          </Text>
          <ProgressBar accessibilityLabel="Warning progress bar" color="warning" value={75} />
        </Flex>
        <Flex direction="column" gap={2}>
          <Text size="200" weight="bold">
            Error
          </Text>
          <ProgressBar accessibilityLabel="Error progress bar" color="error" value={25} />
        </Flex>
        <Flex direction="column" gap={2}>
          <Text size="200" weight="bold">
            Neutral
          </Text>
          <ProgressBar accessibilityLabel="Neutral progress bar" color="neutral" value={60} />
        </Flex>
      </Flex>
    </Box>
  );
}
