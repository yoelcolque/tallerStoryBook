import type { Meta, StoryObj } from '@storybook/react-vite';
import ButtonDelete from './ButtonDelete';

const meta = {
  title: 'Components/ButtonDelete',
  component: ButtonDelete,
} satisfies Meta<typeof ButtonDelete>;
export default meta;

type Story = StoryObj<typeof ButtonDelete>;

export const Primary: Story = {
  args: {
    onButtonClick: ()=> {},
    textContend: "ELIMINAR :)"
  },
};
