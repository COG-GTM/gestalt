import { create } from 'react-test-renderer';
import Skeleton from './Skeleton';

it('Skeleton renders with default props', () => {
  const component = create(<Skeleton />);
  const tree = component.toJSON();
  expect(tree).toMatchSnapshot();
});

it('Skeleton renders with text shape', () => {
  const instance = create(<Skeleton shape="text" />).root;
  const { className } = instance.find((element: any) => element.type === 'div').props;

  expect(className).toContain('text');
});

it('Skeleton renders with circle shape', () => {
  const instance = create(<Skeleton shape="circle" />).root;
  const { className } = instance.find((element: any) => element.type === 'div').props;

  expect(className).toContain('circle');
});

it('Skeleton renders with rectangle shape', () => {
  const instance = create(<Skeleton shape="rectangle" />).root;
  const { className } = instance.find((element: any) => element.type === 'div').props;

  expect(className).toContain('rectangle');
});

it('Skeleton renders with animation enabled', () => {
  const instance = create(<Skeleton animation />).root;
  const { className } = instance.find((element: any) => element.type === 'div').props;

  expect(className).toContain('animated');
});

it('Skeleton renders with animation disabled', () => {
  const instance = create(<Skeleton animation={false} />).root;
  const { className } = instance.find((element: any) => element.type === 'div').props;

  expect(className).toContain('static');
});

it('Skeleton renders with custom width and height as numbers', () => {
  const instance = create(<Skeleton height={100} width={200} />).root;
  const { style } = instance.find((element: any) => element.type === 'div').props;

  expect(style.width).toBe('200px');
  expect(style.height).toBe('100px');
});

it('Skeleton renders with custom width and height as strings', () => {
  const instance = create(<Skeleton height="50%" width="100%" />).root;
  const { style } = instance.find((element: any) => element.type === 'div').props;

  expect(style.width).toBe('100%');
  expect(style.height).toBe('50%');
});

it('Skeleton has correct accessibility attributes', () => {
  const instance = create(<Skeleton />).root;
  const divProps = instance.find((element: any) => element.type === 'div').props;

  expect(divProps['aria-busy']).toBe('true');
  expect(divProps['aria-label']).toBe('Loading');
  expect(divProps.role).toBe('progressbar');
});

it('Skeleton renders with dataTestId', () => {
  const instance = create(<Skeleton dataTestId="test-skeleton" />).root;
  const divProps = instance.find((element: any) => element.type === 'div').props;

  expect(divProps['data-test-id']).toBe('test-skeleton');
});
