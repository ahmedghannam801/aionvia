import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    include: ['tests/vitest/**/*.test.{ts,tsx}'],
    clearMocks: true,
    restoreMocks: true,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      // The scope of what this suite covers: the source files the browser
      // tests under `tests/vitest/` actually import.
      //
      // It used to name one file only — the payment checkout's copy field, the
      // component that rendered a wallet number for a candidate to copy. That
      // component is gone with the rest of the manual-payment checkout, so the
      // scope now follows the suite instead of the deleted file.
      include: [
        'shared/cvTemplates.ts',
        'shared/cvTemplateSample.ts',
        'src/components/admin/AdminRouteGuard.tsx',
        'src/components/admin/EmailDeliveryPanel.tsx',
        'src/components/auth/AuthModal.tsx',
        'src/components/career/CareerTimelineDashboard.tsx',
        'src/components/charts/BarChart.tsx',
        'src/components/charts/DonutChart.tsx',
        'src/components/charts/LineChart.tsx',
        'src/components/copilot/CopilotRobot.tsx',
        'src/components/cv/CvPreview.tsx',
        'src/components/cv/studio/CvSectionOrderControl.tsx',
        'src/components/cv/templates/CvTemplateRenderer.tsx',
        'src/components/motion/Morph.tsx',
        'src/components/ui/TabButtons.tsx',
        'src/components/views/CVStudioView.tsx',
        'src/lib/careerTimelineMetrics.ts',
        'src/lib/spiralTimeline.ts',
        'src/lib/useDebouncedValue.ts',
      ],
      exclude: ['**/*.test.{ts,tsx}', 'src/test/**'],
    },
  },
});
