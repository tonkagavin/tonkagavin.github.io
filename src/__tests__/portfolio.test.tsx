import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import emailjs from '@emailjs/browser';
import App from '../app';
import { projects, resumeFiles } from '../data/portfolioData';

vi.mock('@emailjs/browser', () => ({
  default: {
    init: vi.fn(),
    send: vi.fn(),
  },
}));

describe('Gavin McKay AI Engineer Portfolio', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders the hero, selected work gateways with Tuffy Wolf artwork, and About portrait', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Gavin\s*McKay\.?/);
    expect(screen.getByTestId('tuffy-wolf-artwork')).toBeInTheDocument();
    expect(screen.getByTestId('personal-splash-artwork')).toBeInTheDocument();

    const portrait = screen.getByAltText('Gavin McKay portrait');
    expect(portrait).toHaveAttribute('src', '/profile.jpg');
  });

  it('falls back to initials if the profile image fails to load', () => {
    render(<App />);
    const portrait = screen.getByAltText('Gavin McKay portrait');
    fireEvent.error(portrait);

    expect(screen.getByLabelText('Gavin McKay')).toHaveTextContent('GM');
  });

  it('navigates to School & Org Projects and displays all school/hackathon projects including Elroi.ai', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('tab', { name: 'School Projects' }));

    expect(screen.getByRole('heading', { name: /School & Org Projects/i })).toBeInTheDocument();
    expect(screen.getByText('UX Redesign for Elroi.ai')).toBeInTheDocument();
    expect(screen.getByText('CogniShift')).toBeInTheDocument();
    expect(screen.getByText('DownUnder')).toBeInTheDocument();
    expect(screen.getByText('Neurotech AAC & BCI Suite')).toBeInTheDocument();
    expect(screen.getByText('AI Agent & Autonomous Robot Cleaner')).toBeInTheDocument();
    expect(screen.getByText('MNIST Deep Learning & Model Robustness')).toBeInTheDocument();
    expect(screen.getByText('StudentLife Planner PWA')).toBeInTheDocument();
    expect(screen.getByText('Multi-threaded Authenticated Game Server')).toBeInTheDocument();
    expect(screen.getByText('WolfCafe')).toBeInTheDocument();
    expect(screen.getByText('Bit-Shifting Zip Compressor')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Back to home/i }));
    expect(screen.getByRole('heading', { name: /Selected work/i })).toBeInTheDocument();
  });

  it('navigates to Personal Projects and separates active projects from Archive & Older Projects', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('tab', { name: 'Personal Projects' }));

    expect(screen.getByText('CageIntel')).toBeInTheDocument();
    expect(screen.getAllByText(/100\+ Beta Users/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('CourtVision')).toBeInTheDocument();
    expect(screen.getByText('Hypr Wallpaper')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Archive & Older Projects/i })).toBeInTheDocument();
    expect(screen.getByText('Password Manager')).toBeInTheDocument();
    expect(screen.getByText('Bitcoin Scraper')).toBeInTheDocument();
    expect(screen.getByText('Space Invaders')).toBeInTheDocument();
    expect(screen.getByText('Email Spam Classifier')).toBeInTheDocument();
    expect(projects.filter((item) => item.group === 'personal')).toHaveLength(7);
  });

  it('navigates to Résumé tab with all resume download links, Tech Stack, Organizations, and updated SaNDAI & Vantaca experience', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('tab', { name: 'Résumé' }));

    expect(screen.getByText('Project Manager / AIR Development Lead')).toBeInTheDocument();
    expect(screen.getByText(/SaNDAI/)).toBeInTheDocument();
    expect(screen.getByText('AI Engineer Intern')).toBeInTheDocument();
    expect(screen.getAllByText(/40\+ production \.NET defects/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('Human-Computer Interaction (CSC 454)')).toBeInTheDocument();
    expect(screen.getByText('Organizations (2)')).toBeInTheDocument();
    expect(screen.getByText('NSBE')).toBeInTheDocument();
    expect(screen.getByText('Code Black')).toBeInTheDocument();
    expect(screen.getByText(/Intramural Basketball/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Skills & Technologies/i })).toBeInTheDocument();
    expect(screen.getAllByText('Master')).toHaveLength(3);

    for (const file of resumeFiles) {
      const link = screen.getByRole('link', { name: file.label });
      expect(link).toHaveAttribute('href', file.href);
      expect(link).toHaveAttribute('download');
    }
  });

  it('shows a scroll-to-top control after scrolling down and returns to the top on click', async () => {
    const user = userEvent.setup();
    const scrollTo = vi.fn();
    window.scrollTo = scrollTo;
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 0, writable: true });

    render(<App />);
    expect(screen.queryByRole('button', { name: /Scroll to top/i })).not.toBeInTheDocument();

    Object.defineProperty(window, 'scrollY', { configurable: true, value: 500, writable: true });
    fireEvent.scroll(window);

    const scrollTopButton = await screen.findByRole('button', { name: /Scroll to top/i });
    await user.click(scrollTopButton);

    expect(scrollTo).toHaveBeenCalledWith(
      expect.objectContaining({
        top: 0,
      })
    );
  });

  it('validates empty contact form fields before attempting EmailJS submission', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Launch Message/i }));

    expect(screen.getByRole('status')).toHaveTextContent(/Please fill out your name, email, and message/i);
    expect(emailjs.send).not.toHaveBeenCalled();
  });

  it('submits the contact form via EmailJS when env vars are configured and shows confirmation', async () => {
    vi.stubEnv('VITE_EMAILJS_SERVICE_ID', 'svc_test');
    vi.stubEnv('VITE_EMAILJS_TEMPLATE_ID', 'tpl_test');
    vi.stubEnv('VITE_EMAILJS_PUBLIC_KEY', 'pub_test');
    vi.mocked(emailjs.send).mockResolvedValueOnce({ status: 200, text: 'OK' });

    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText('Name'), 'Recruiter Jane');
    await user.type(screen.getByLabelText('Email'), 'jane@example.com');
    await user.type(screen.getByLabelText('Message'), 'We would love to interview you!');
    await user.click(screen.getByRole('button', { name: /Launch Message/i }));

    await waitFor(() => {
      expect(emailjs.send).toHaveBeenCalledTimes(1);
    });
    expect(screen.getByRole('status')).toHaveTextContent(/Message sent successfully/i);

    vi.unstubAllEnvs();
  });
});
