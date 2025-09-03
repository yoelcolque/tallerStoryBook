import type { Meta, StoryObj } from '@storybook/react-vite';
import ButtonSend from './ButtonSend';

const meta = {
  title: 'Components/ButtonSend',
  component: ButtonSend,
} satisfies Meta<typeof ButtonSend>;

export default meta;
type Story = StoryObj<typeof ButtonSend>;

export const Primary: Story = {
  args: {
    onButtonClick: ()=> {},
    textContend: "ENVIAR :("
  },
};
