import AccessibilitySection from '../../docs-components/AccessibilitySection';
import docGen, { DocGen } from '../../docs-components/docgen';
import GeneratedPropTable from '../../docs-components/GeneratedPropTable';
import MainSection from '../../docs-components/MainSection';
import Page from '../../docs-components/Page';
import PageHeader from '../../docs-components/PageHeader';
import QualityChecklist from '../../docs-components/QualityChecklist';
import SandpackExample from '../../docs-components/SandpackExample';
import colors from '../../examples/progressbar/colors';
import dontUseForIndeterminate from '../../examples/progressbar/dontUseForIndeterminate';
import doUseForDeterminate from '../../examples/progressbar/doUseForDeterminate';
import main from '../../examples/progressbar/main';
import sizes from '../../examples/progressbar/sizes';
import withLabel from '../../examples/progressbar/withLabel';

export default function DocsPage({ generatedDocGen }: { generatedDocGen: DocGen }) {
  return (
    <Page title={generatedDocGen?.displayName}>
      <PageHeader description={generatedDocGen?.description} name={generatedDocGen?.displayName}>
        <SandpackExample
          code={main}
          hideEditor
          name="Primary ProgressBar example"
          previewHeight={150}
        />
      </PageHeader>

      <GeneratedPropTable generatedDocGen={generatedDocGen} />

      <MainSection name="Usage guidelines">
        <MainSection.Subsection columns={2}>
          <MainSection.Card
            cardSize="md"
            description={`
          - To show the completion progress of a task with a known duration or amount.
          - To indicate how much of a goal has been achieved.
          - For file uploads, downloads, or data processing with measurable progress.
        `}
            title="When to use"
            type="do"
          />
          <MainSection.Card
            cardSize="md"
            description={`
          - For indeterminate loading states where progress cannot be measured. Use [Spinner](/web/spinner) instead.
          - To show the status of a process without a measurable progress. Use [Status](/web/status) instead.
        `}
            title="When not to use"
            type="don't"
          />
        </MainSection.Subsection>
      </MainSection>

      <MainSection name="Best practices">
        <MainSection.Subsection columns={2}>
          <MainSection.Card
            cardSize="md"
            description="Use ProgressBar for tasks with determinate progress, such as file uploads or multi-step processes."
            sandpackExample={
              <SandpackExample
                code={doUseForDeterminate}
                hideEditor
                name="Do - Determinate"
                previewHeight={200}
              />
            }
            type="do"
          />
          <MainSection.Card
            cardSize="md"
            description="Use ProgressBar for indeterminate loading states. Use Spinner instead when the progress cannot be measured."
            sandpackExample={
              <SandpackExample
                code={dontUseForIndeterminate}
                hideControls
                hideEditor
                name="Don't - Indeterminate"
                previewHeight={200}
              />
            }
            type="don't"
          />
        </MainSection.Subsection>
      </MainSection>

      <AccessibilitySection
        description={`
        ProgressBar uses the \`progressbar\` role and includes \`aria-valuemin\`, \`aria-valuemax\`, and \`aria-valuenow\` attributes to communicate progress to assistive technologies.

        Always provide a descriptive \`accessibilityLabel\` that explains what the progress bar represents. For example, "File upload progress: 3 of 5 files uploaded" is more helpful than just "Progress".
        `}
        name={generatedDocGen?.displayName}
      />

      <MainSection name="Variants">
        <MainSection.Subsection
          description="ProgressBar comes in three sizes: small (4px), medium (8px, default), and large (12px)."
          title="Sizes"
        >
          <MainSection.Card
            sandpackExample={<SandpackExample code={sizes} layout="column" name="Sizes" />}
          />
        </MainSection.Subsection>

        <MainSection.Subsection
          description="ProgressBar supports multiple colors to convey different meanings: info (default), success, warning, error, and neutral."
          title="Colors"
        >
          <MainSection.Card
            sandpackExample={<SandpackExample code={colors} layout="column" name="Colors" />}
          />
        </MainSection.Subsection>

        <MainSection.Subsection
          description="Use the `showLabel` prop to display the percentage value next to the progress bar."
          title="With label"
        >
          <MainSection.Card
            sandpackExample={
              <SandpackExample code={withLabel} layout="column" name="With label" />
            }
          />
        </MainSection.Subsection>
      </MainSection>

      <QualityChecklist component={generatedDocGen?.displayName} />

      <MainSection name="Related">
        <MainSection.Subsection
          description={`
**[Spinner](/web/spinner)**
Use Spinner for indeterminate loading states when progress cannot be measured.

**[Status](/web/status)**
Use Status to indicate the state of an item without showing progress.
    `}
        />
      </MainSection>
    </Page>
  );
}

export async function getServerSideProps(): Promise<{
  props: {
    generatedDocGen: DocGen;
  };
}> {
  return {
    props: { generatedDocGen: await docGen('ProgressBar') },
  };
}
