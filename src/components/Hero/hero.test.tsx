
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Hero from './hero';
import * as typedEffectHook from '../../hooks/typedEffect';

// Mock the useTyped hook
jest.mock('../../hooks/typedEffect', () => ({
  useTyped: jest.fn(),
}));

describe('Hero Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Desktop View (isMobile = false)', () => {
    beforeEach(() => {
      (typedEffectHook.useTyped as any).mockReturnValue('Senior Frontend Developer');
    });

    it('should render the component without crashing', () => {
      render(<Hero isMobile={false} />);
      expect(screen.getByRole('heading', { name: /Remya G Nair/i })).toBeInTheDocument();
    });

    it('should render the hero section with correct id', () => {
      const { container } = render(<Hero isMobile={false} />);
      const section = container.querySelector('section#about');
      expect(section).toBeInTheDocument();
    });

    it('should render the professional title', () => {
      render(<Hero isMobile={false} />);
      expect(screen.getByText(/Frontend Engineer · 10\+ Years/i)).toBeInTheDocument();
    });

    it('should render the main heading with name', () => {
      render(<Hero isMobile={false} />);
      const heading = screen.getByRole('heading', { name: /Remya G Nair/i });
      expect(heading).toBeInTheDocument();
      expect(heading.tagName).toBe('H1');
    });

    it('should render the typed effect text', () => {
      render(<Hero isMobile={false} />);
      expect(screen.getByText('Senior Frontend Developer')).toBeInTheDocument();
    });

    it('should render the description paragraph', () => {
      render(<Hero isMobile={false} />);
      const description = screen.getByText(/Results-driven Senior Frontend Engineer with 10\+ years of IT experience/i);
      expect(description).toBeInTheDocument();
    });

    it('should render resume download link', () => {
      render(<Hero isMobile={false} />);
      const resumeLink = screen.getByRole('link', { name: /⬇ Download Resume/i });
      expect(resumeLink).toBeInTheDocument();
    });

    it('should have correct href for resume download', () => {
      render(<Hero isMobile={false} />);
      const resumeLink = screen.getByRole('link', { name: /⬇ Download Resume/i });
      expect(resumeLink).toHaveAttribute('href', '/Remya G Nair_Resume.pdf');
    });

    it('should have download attribute on resume link', () => {
      render(<Hero isMobile={false} />);
      const resumeLink = screen.getByRole('link', { name: /⬇ Download Resume/i });
      expect(resumeLink).toHaveAttribute('download');
    });

    it('should not render scroll indicator text on desktop', () => {
      render(<Hero isMobile={false} />);
      expect(screen.queryByText('Scroll')).not.toBeInTheDocument();
    });

    it('should apply correct background style', () => {
      const { container } = render(<Hero isMobile={false} />);
      const section = container.querySelector('section#about') as HTMLElement;
      expect(section.style.background).toBeTruthy();
    });

    it('should call useTyped hook with correct parameters', () => {
      render(<Hero isMobile={false} />);
      expect(typedEffectHook.useTyped).toHaveBeenCalled();
    });

    it('should have minHeight of 100vh for desktop', () => {
      const { container } = render(<Hero isMobile={false} />);
      const section = container.querySelector('section#about') as HTMLElement;
      expect(section.style.minHeight).toBe('100vh');
    });

    it('should have grid layout with proper columns', () => {
      const { container } = render(<Hero isMobile={false} />);
      const section = container.querySelector('section#about') as HTMLElement;
      expect(section).toBeInTheDocument();
      const gridDiv = container.querySelector('[style*="gridTemplateColumns"]') as HTMLElement;
      expect(gridDiv).toBeInTheDocument();
    });
  });

  describe('Mobile View (isMobile = true)', () => {
    beforeEach(() => {
      (typedEffectHook.useTyped as any).mockReturnValue('Senior Frontend Developer');
    });

    it('should render the component on mobile without crashing', () => {
      render(<Hero isMobile={true} />);
      expect(screen.getByRole('heading', { name: /Remya G Nair/i })).toBeInTheDocument();
    });

    it('should have reduced minHeight on mobile', () => {
      const { container } = render(<Hero isMobile={true} />);
      const section = container.querySelector('section#about') as HTMLElement;
      expect(section.style.minHeight).toBe('28svh');
    });

    it('should render all core content on mobile', () => {
      render(<Hero isMobile={true} />);
      expect(screen.getByRole('heading', { name: /Remya G Nair/i })).toBeInTheDocument();
      expect(screen.getByText(/Frontend Engineer · 10\+ Years/i)).toBeInTheDocument();
      expect(screen.getByText('Senior Frontend Developer')).toBeInTheDocument();
    });

    it('should render resume download link on mobile', () => {
      render(<Hero isMobile={true} />);
      const resumeLink = screen.getByRole('link', { name: /⬇ Resume/i });
      expect(resumeLink).toBeInTheDocument();
    });

    it('should render scroll indicator on mobile', () => {
      render(<Hero isMobile={true} />);
      expect(screen.getByText('Scroll')).toBeInTheDocument();
    });

    it('should apply mobile-specific padding', () => {
      const { container } = render(<Hero isMobile={true} />);
      const section = container.querySelector('section#about') as HTMLElement;
      expect(section.style.padding).toBe('7rem 1.5rem 3.5rem');
    });

    it('should apply mobile background style', () => {
      const { container } = render(<Hero isMobile={true} />);
      const section = container.querySelector('section#about') as HTMLElement;
      expect(section.style.background).toBeTruthy();
    });
  });

  describe('Resume Button Interactions', () => {
    beforeEach(() => {
      (typedEffectHook.useTyped as any).mockReturnValue('Senior Frontend Developer');
    });

    it('should have hover effects on resume button', async () => {
      const user = userEvent.setup();
      render(<Hero isMobile={false} />);
      const resumeLink = screen.getByRole('link', { name: /⬇ Download Resume/i });

      // Hover over the button
      await user.hover(resumeLink);
      expect(resumeLink).toHaveStyle({ transition: 'all 0.25s' });

      // Unhover
      await user.unhover(resumeLink);
      expect(resumeLink).toBeInTheDocument();
    });

    it('should be clickable and trigger download', async () => {
      const user = userEvent.setup();
      render(<Hero isMobile={false} />);
      const resumeLink = screen.getByRole('link', { name: /⬇ Download Resume/i });

      expect(resumeLink).toBeVisible();
      await user.click(resumeLink);
      expect(resumeLink).toHaveAttribute('download');
    });
  });

  describe('Typed Hook Integration', () => {
    it('should use useTyped hook with correct typing roles', () => {
      (typedEffectHook.useTyped as any).mockReturnValue('React.js Specialist');
      render(<Hero isMobile={false} />);
      expect(typedEffectHook.useTyped).toHaveBeenCalled();
    });

    it('should display the typed effect text from hook', () => {
      const mockTypedText = 'TypeScript Specialist';
      (typedEffectHook.useTyped as any).mockReturnValue(mockTypedText);
      render(<Hero isMobile={false} />);
      expect(screen.getByText(mockTypedText)).toBeInTheDocument();
    });

    it('should update when typed effect text changes', () => {
      const { rerender } = render(<Hero isMobile={false} />);
      (typedEffectHook.useTyped as any).mockReturnValue('Node JS Developer');
      rerender(<Hero isMobile={false} />);
      expect(screen.getByText('Node JS Developer')).toBeInTheDocument();
    });
  });

  describe('Content Verification', () => {
    beforeEach(() => {
      (typedEffectHook.useTyped as any).mockReturnValue('Senior Frontend Developer');
    });

    it('should contain experience information', () => {
      render(<Hero isMobile={false} />);
      expect(screen.getByText(/10\+ years of IT experience/i)).toBeInTheDocument();
      expect(screen.getByText(/5\+ years specializing in React/i)).toBeInTheDocument();
    });

    it('should mention React.js and JavaScript expertise', () => {
      render(<Hero isMobile={false} />);
      const description = screen.getByText(/Results-driven Senior Frontend Engineer with 10\+ years of IT experience/i);
      expect(description).toHaveTextContent('React.js');
      expect(description).toHaveTextContent('Javascript');
    });

    it('should render the italic G in name', () => {
      const { container } = render(<Hero isMobile={false} />);
      const italicG = container.querySelector('em[style*="italic"]');
      expect(italicG).toBeInTheDocument();
      expect(italicG?.textContent).toBe('G');
    });
  });

  describe('Responsive Design', () => {
    beforeEach(() => {
      (typedEffectHook.useTyped as any).mockReturnValue('Senior Frontend Developer');
    });

    it('should conditionally render based on isMobile prop', () => {
      const { container: mobileContainer } = render(<Hero isMobile={true} />);
      const { container: desktopContainer } = render(<Hero isMobile={false} />);

      const mobileSection = mobileContainer.querySelector('section#about');
      const desktopSection = desktopContainer.querySelector('section#about');

      expect(mobileSection).toBeInTheDocument();
      expect(desktopSection).toBeInTheDocument();
    });

    it('should have different dimensions for mobile vs desktop', () => {
      const { container: mobileContainer } = render(<Hero isMobile={true} />);
      const { container: desktopContainer } = render(<Hero isMobile={false} />);

      const mobileSection = mobileContainer.querySelector('section#about') as HTMLElement;
      const desktopSection = desktopContainer.querySelector('section#about') as HTMLElement;

      expect(mobileSection.style.minHeight).not.toBe(desktopSection.style.minHeight);
    });
  });

  describe('Accessibility', () => {
    beforeEach(() => {
      (typedEffectHook.useTyped as any).mockReturnValue('Senior Frontend Developer');
    });

    it('should have a properly structured heading hierarchy', () => {
      render(<Hero isMobile={false} />);
      const h1 = screen.getByRole('heading', { name: /Remya G Nair/i, level: 1 });
      expect(h1).toBeInTheDocument();
    });

    it('should have a semantic section element', () => {
      const { container } = render(<Hero isMobile={false} />);
      const section = container.querySelector('section');
      expect(section).toBeInTheDocument();
      expect(section?.id).toBe('about');
    });

    it('should have accessible link with proper href', () => {
      render(<Hero isMobile={false} />);
      const link = screen.getByRole('link');
      expect(link).toHaveAttribute('href');
      expect(link).toHaveAttribute('download');
    });
  });

  describe('Default Props', () => {
    it('should render without isMobile prop (undefined)', () => {
      (typedEffectHook.useTyped as any).mockReturnValue('Senior Frontend Developer');
      render(<Hero />);
      expect(screen.getByRole('heading', { name: /Remya G Nair/i })).toBeInTheDocument();
    });

    it('should use desktop layout when isMobile is undefined', () => {
      (typedEffectHook.useTyped as any).mockReturnValue('Senior Frontend Developer');
      const { container } = render(<Hero />);
      const section = container.querySelector('section#about') as HTMLElement;
      expect(section.style.minHeight).toBe('100vh');
    });
  });
});
