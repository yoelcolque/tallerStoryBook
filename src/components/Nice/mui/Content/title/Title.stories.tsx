import type { Meta, StoryObj } from '@storybook/react-vite';
import TitleUI from './Title';

const meta = {
  title: 'Components/Title',
  component: TitleUI,
} satisfies Meta<typeof TitleUI>;

export default meta;
type Story = StoryObj<typeof TitleUI>;

export const Primary: Story = {
  args: {
    title: 'Hola estoy desde stories',
  },
};
