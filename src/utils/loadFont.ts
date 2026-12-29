import settings from '../settings';

export default async (content: string = 'A') => {
  try {
    await document.fonts.load(
      `${settings.fontSize}px RoGSanSrfStd-Bd, GlowSansSC-Normal-Heavy_diff`,
      content
    );
  } catch {
    // A missing font subset should still allow the canvas to use system fonts.
  }
};
