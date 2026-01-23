import { Box, Flex, ProgressBar, Text } from 'gestalt';

export default function Example() {
  return (
    <Box alignItems="center" display="flex" height="100%" justifyContent="center" padding={8}>
      <Flex direction="column" gap={2} width={300}>
        <Text size="200" weight="bold">
          Uploading files...
        </Text>
        <ProgressBar accessibilityLabel="File upload progress: 3 of 5 files uploaded" value={60} />
        <Text color="subtle" size="100">
          3 of 5 files uploaded
        </Text>
      </Flex>
    </Box>
  );
}
