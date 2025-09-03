import type { Meta, StoryObj } from '@storybook/react-vite';
import BoxUI from './BoxUI';
import { ThemeProvider, createTheme } from '@mui/material/styles';

const meta= {
  title: 'Components/BoxUI',
  component: BoxUI,
  decorators: [
    (Story) => (
      <ThemeProvider theme={createTheme()}>
        <Story />
      </ThemeProvider>
    ),
  ],
} satisfies Meta<typeof BoxUI> ;

export default meta;
type Story = StoryObj<typeof BoxUI>;

export const Primary: Story = {
  args: {text:"creo que a este no debi ponerle story XD"},
};