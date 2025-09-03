import type { Meta, StoryObj } from '@storybook/react-vite';
import PaperUI from './PaperUI';

const meta: Meta<typeof PaperUI> = {
  title: 'Components/PaperUI',
  component: PaperUI,
  tags: ['autodocs'],
  argTypes: {
    elevation: { control: 'number', description: 'Nivel de sombra del Paper' },
    color: {
      control: {
        type: 'select',
        options: ['error', 'primary', 'secondary', 'success', 'info', 'warning'],
      },
      description: 'Color del fondo según el theme',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    elevation: 4,
    color: 'primary',
    children: 'Contenido dentro del Paper',
  },
};

export const Secondary: Story = {
  args: {
    elevation: 8,
    color: 'secondary',
    children: 'Paper con mas elevation (aunque no se nota XD)',
  },
};
