import { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import { CONTENT } from '../data/translations';
import { Language } from '../types';

const SHARED_APP_URL =
  'https://ais-pre-owsgupwykaqzdg64zmalrv-436334250474.asia-southeast1.run.app';

export function getDefaultWebsiteUrl(): string {
  if (typeof window === 'undefined') {
    return SHARED_APP_URL;
  }
  const { hostname, origin, pathname } = window.location;
  if (hostname.startsWith('ais-dev-') || hostname === 'localhost' || hostname === '127.0.0.1') {
    return SHARED_APP_URL;
  }
  const cleanPath = pathname === '/' ? '' : pathname.replace(/\/+$/, '');
  return `${origin}${cleanPath}`;
}

interface QrCopy {
  sectionTitle: string;
  sectionSub: string;
  scanHeading: string;
  scanInstructions: string;
  langLine: string;
  helplineNote: string;
  printPosterBtn: string;
  downloadPosterBtn: string;
  downloadQrOnlyBtn: string;
  copyLinkBtn: string;
  copiedLabel: string;
  editUrlToggle: string;
  hideUrlToggle: string;
  urlInputLabel: string;
  resetUrlBtn: string;
  invalidUrlMsg: string;
  generatingLabel: string;
  howToUseTitle: string;
  howToUseSteps: string[];
}

const QR_COPY: Record<Language, QrCopy> = {
  en: {
    sectionTitle: 'OPD Desk QR Code',
    sectionSub:
      'Keep this simple QR code poster at the OPD registration desk, consultation table, or waiting area. Parents can scan it with any smartphone camera to open this website immediately.',
    scanHeading: 'Scan to Open Family Guide',
    scanInstructions:
      'Point your phone camera at the code to read child mental health guides, parent tips, and OPD details.',
    langLine: 'Available in English · हिंदी · ગુજરાતી',
    helplineNote: 'Free & Confidential · 24×7 Tele-MANAS: 14416',
    printPosterBtn: 'Print OPD Poster',
    downloadPosterBtn: 'Download Poster (PNG)',
    downloadQrOnlyBtn: 'Download QR Only (PNG)',
    copyLinkBtn: 'Copy Website Link',
    copiedLabel: 'Link Copied',
    editUrlToggle: 'Change website link',
    hideUrlToggle: 'Done editing link',
    urlInputLabel: 'Website URL encoded in QR code',
    resetUrlBtn: 'Reset to default',
    invalidUrlMsg: 'Please enter a valid website link starting with https:// or http://',
    generatingLabel: 'Preparing QR code…',
    howToUseTitle: 'Tips for OPD Display',
    howToUseSteps: [
      'Print on A4 or A5 matte paper and place inside a clear desk standee at the OPD counter or waiting hall.',
      'Use "Download QR Only" to add the compact code directly onto OPD case papers or parent handouts.',
      'High error-correction ensures reliable scanning even from a short distance or under clinic lighting.',
    ],
  },
  hi: {
    sectionTitle: 'ओपीडी डेस्क क्यूआर (QR) कोड',
    sectionSub:
      'इस सरल क्यूआर कोड पोस्टर को ओपीडी पंजीकरण डेस्क, परामर्श मेज़ या प्रतीक्षालय में रखें। माता-पिता किसी भी स्मार्टफोन कैमरे से इसे स्कैन करके तुरंत यह वेबसाइट खोल सकते हैं।',
    scanHeading: 'फैमिली गाइड खोलने के लिए स्कैन करें',
    scanInstructions:
      'बाल मानसिक स्वास्थ्य जानकारी, माता-पिता गाइड और ओपीडी विवरण पढ़ने के लिए फोन का कैमरा कोड पर रखें।',
    langLine: 'English · हिंदी · ગુજરાતી में उपलब्ध',
    helplineNote: 'निःशुल्क एवं गोपनीय · 24×7 टेली-मानस: 14416',
    printPosterBtn: 'ओपीडी पोस्टर प्रिंट करें',
    downloadPosterBtn: 'पोस्टर डाउनलोड करें (PNG)',
    downloadQrOnlyBtn: 'केवल QR डाउनलोड करें (PNG)',
    copyLinkBtn: 'वेबसाइट लिंक कॉपी करें',
    copiedLabel: 'लिंक कॉपी हो गया',
    editUrlToggle: 'वेबसाइट लिंक बदलें',
    hideUrlToggle: 'संपादन बंद करें',
    urlInputLabel: 'QR कोड में जुड़ा वेबसाइट लिंक',
    resetUrlBtn: 'डिफ़ॉल्ट पर रीसेट करें',
    invalidUrlMsg: 'कृपया https:// या http:// से शुरू होने वाला सही लिंक लिखें',
    generatingLabel: 'QR कोड तैयार हो रहा है…',
    howToUseTitle: 'ओपीडी में लगाने के सुझाव',
    howToUseSteps: [
      'इसे A4 या A5 कागज़ पर प्रिंट करके ओपीडी काउंटर या प्रतीक्षालय में स्टैंड पर रखें।',
      'ओपीडी पर्ची या पंपलेट पर छापने के लिए "केवल QR डाउनलोड करें" विकल्प का उपयोग करें।',
      'उच्च स्कैन गुणवत्ता के कारण क्लिनिक की रोशनी में भी यह आसानी से स्कैन हो जाता है।',
    ],
  },
  gu: {
    sectionTitle: 'OPD ડેસ્ક QR કોડ',
    sectionSub:
      'આ સરળ QR કોડ પોસ્ટરને OPD રજિસ્ટ્રેશન ડેસ્ક, કન્સલ્ટેશન ટેબલ અથવા વેઇટિંગ રૂમમાં રાખો. માતા-પિતા કોઈપણ સ્માર્ટફોન કેમેરાથી સ્કેન કરીને તરત જ આ વેબસાઇટ ખોલી શકે છે.',
    scanHeading: 'ફેમિલી ગાઇડ ખોલવા માટે સ્કેન કરો',
    scanInstructions:
      'બાળ માનસિક આરોગ્ય માર્ગદર્શન, માતા-પિતા માટેની ટિપ્સ અને OPD વિગતો વાંચવા માટે ફોનનો કેમેરો કોડ પર રાખો.',
    langLine: 'English · हिंदी · ગુજરાતી માં ઉપલબ્ધ',
    helplineNote: 'નિઃશુલ્ક અને ગોપનીય · 24×7 ટેલિ-માનસ: 14416',
    printPosterBtn: 'OPD પોસ્ટર પ્રિન્ટ કરો',
    downloadPosterBtn: 'પોસ્ટર ડાઉનલોડ કરો (PNG)',
    downloadQrOnlyBtn: 'માત્ર QR ડાઉનલોડ કરો (PNG)',
    copyLinkBtn: 'વેબસાઇટ લિંક કોપી કરો',
    copiedLabel: 'લિંક કોપી થઈ',
    editUrlToggle: 'વેબસાઇટ લિંક બદલો',
    hideUrlToggle: 'ફેરફાર પૂર્ણ',
    urlInputLabel: 'QR કોડમાં સામેલ વેબસાઇટ લિંક',
    resetUrlBtn: 'ડિફૉલ્ટ પર રીસેટ કરો',
    invalidUrlMsg: 'કૃપા કરીને https:// અથવા http:// થી શરૂ થતી માન્ય લિંક દાખલ કરો',
    generatingLabel: 'QR કોડ તૈયાર થઈ રહ્યો છે…',
    howToUseTitle: 'OPD માં મૂકવા માટે સૂચનો',
    howToUseSteps: [
      'A4 અથવા A5 પેપર પર પ્રિન્ટ કરીને OPD કાઉન્ટર અથવા વેઇટિંગ હોલમાં સ્ટેન્ડમાં મૂકો.',
      'OPD કેસ પેપર અથવા પત્રિકા પર છાપવા માટે "માત્ર QR ડાઉનલોડ કરો" બટનનો ઉપયોગ કરો.',
      'ઉચ્ચ ગુણવત્તાવાળો કોડ હોવાથી ક્લિનિકની લાઇટમાં પણ મોબાઈલથી સરળતાથી સ્કેન થાય છે.',
    ],
  },
};

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

interface OpdQrCardProps {
  language: Language;
  compact?: boolean;
}

export function OpdQrCard({ language, compact = false }: OpdQrCardProps) {
  const site = CONTENT[language];
  const copy = QR_COPY[language];
  const defaultUrl = useMemo(() => getDefaultWebsiteUrl(), []);
  const [targetUrl, setTargetUrl] = useState<string>(defaultUrl);
  const [editingUrl, setEditingUrl] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [isPrinting, setIsPrinting] = useState(false);

  const validUrl = isValidHttpUrl(targetUrl);
  const activeUrl = validUrl ? targetUrl.trim() : defaultUrl;

  useEffect(() => {
    let cancelled = false;
    QRCode.toDataURL(activeUrl, {
      width: 1024,
      margin: 2,
      errorCorrectionLevel: 'H',
      color: {
        dark: '#152433',
        light: '#FFFFFF',
      },
    })
      .then((dataUrl) => {
        if (!cancelled) {
          setQrDataUrl(dataUrl);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setQrDataUrl('');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [activeUrl]);

  const handlePrintPoster = () => {
    setIsPrinting(true);
    document.body.classList.add('printing-opd-qr');
    const cleanup = () => {
      document.body.classList.remove('printing-opd-qr');
      setIsPrinting(false);
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    requestAnimationFrame(() => {
      window.print();
    });
    setTimeout(() => {
      document.body.classList.remove('printing-opd-qr');
      setIsPrinting(false);
    }, 1500);
  };

  const handleDownloadQrOnly = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = 'child-psychiatry-opd-qr-code.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadPoster = async () => {
    if (!qrDataUrl) return;
    const width = 1200;
    const height = 1620;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);

    // Outer frame border
    ctx.strokeStyle = '#D8D3C8';
    ctx.lineWidth = 4;
    ctx.strokeRect(36, 36, width - 72, height - 72);

    // Deep clinical teal masthead band
    ctx.fillStyle = '#0D4A45';
    ctx.fillRect(38, 38, width - 76, 260);

    // Department Name
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.font = '600 44px Georgia, "Noto Sans Devanagari", "Noto Sans Gujarati", serif';
    const deptLines = wrapCanvasText(ctx, site.departmentName, width - 160);
    let y = deptLines.length > 1 ? 128 : 154;
    for (const line of deptLines) {
      ctx.fillText(line, width / 2, y);
      y += 54;
    }

    // Hospital Name
    ctx.fillStyle = '#D5ECE7';
    ctx.font = '500 28px "Plus Jakarta Sans", "Noto Sans Devanagari", "Noto Sans Gujarati", sans-serif';
    const hospLines = wrapCanvasText(ctx, site.hospitalName, width - 160);
    y += 6;
    for (const line of hospLines) {
      ctx.fillText(line, width / 2, y);
      y += 38;
    }

    // Scan heading
    ctx.fillStyle = '#152433';
    ctx.font = '600 40px Georgia, "Noto Sans Devanagari", "Noto Sans Gujarati", serif';
    ctx.fillText(copy.scanHeading, width / 2, 382);

    // Subtitle
    ctx.fillStyle = '#4E5D6B';
    ctx.font = '400 25px "Plus Jakarta Sans", "Noto Sans Devanagari", "Noto Sans Gujarati", sans-serif';
    const subLines = wrapCanvasText(ctx, copy.scanInstructions, width - 200);
    let subY = 434;
    for (const line of subLines.slice(0, 2)) {
      ctx.fillText(line, width / 2, subY);
      subY += 36;
    }

    // QR Code outer tile
    const qrBoxSize = 680;
    const qrBoxX = (width - qrBoxSize) / 2;
    const qrBoxY = 515;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(qrBoxX, qrBoxY, qrBoxSize, qrBoxSize);
    ctx.strokeStyle = '#0F6E66';
    ctx.lineWidth = 4;
    ctx.strokeRect(qrBoxX, qrBoxY, qrBoxSize, qrBoxSize);

    // Draw QR image
    const qrImg = new Image();
    await new Promise<void>((resolve, reject) => {
      qrImg.onload = () => resolve();
      qrImg.onerror = () => reject(new Error('QR load failed'));
      qrImg.src = qrDataUrl;
    });
    const padding = 34;
    ctx.drawImage(
      qrImg,
      qrBoxX + padding,
      qrBoxY + padding,
      qrBoxSize - padding * 2,
      qrBoxSize - padding * 2
    );

    // Trilingual scan cue
    ctx.fillStyle = '#0F6E66';
    ctx.font = '600 26px "Plus Jakarta Sans", "Noto Sans Devanagari", "Noto Sans Gujarati", sans-serif';
    ctx.fillText(copy.langLine, width / 2, 1272);

    ctx.fillStyle = '#152433';
    ctx.font = '500 22px "Plus Jakarta Sans", "Noto Sans Devanagari", "Noto Sans Gujarati", sans-serif';
    ctx.fillText(
      'स्कैन करें · સ્કેન કરો · Scan with Camera',
      width / 2,
      1324
    );

    // Divider line
    ctx.strokeStyle = '#D8D3C8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(140, 1372);
    ctx.lineTo(width - 140, 1372);
    ctx.stroke();

    // Helpline note
    ctx.fillStyle = '#A63A1E';
    ctx.font = '600 24px "Plus Jakarta Sans", "Noto Sans Devanagari", "Noto Sans Gujarati", sans-serif';
    ctx.fillText(copy.helplineNote, width / 2, 1430);

    // Website URL
    ctx.fillStyle = '#4E5D6B';
    ctx.font = '400 20px monospace';
    const displayUrl = activeUrl.replace(/^https?:\/\//, '');
    const truncatedUrl =
      displayUrl.length > 68 ? `${displayUrl.slice(0, 65)}...` : displayUrl;
    ctx.fillText(truncatedUrl, width / 2, 1492);

    const pngUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = pngUrl;
    link.download = 'child-psychiatry-opd-qr-poster.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(activeUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be blocked in some contexts
    }
  };

  return (
    <div
      className={
        compact
          ? 'flex flex-col gap-6'
          : 'grid grid-cols-1 lg:grid-cols-12 gap-8 items-start'
      }
    >
      {/* Printable OPD QR Poster Tile */}
      <div
        data-active-qr-print={isPrinting ? 'true' : undefined}
        className={`opd-qr-printable ${
          compact ? 'w-full max-w-md mx-auto' : 'lg:col-span-5'
        } bg-surface-card rounded-card border border-outline shadow-tile overflow-hidden flex flex-col`}
      >
        {/* Deep Clinical Teal Header Band */}
        <div className="bg-masthead text-white px-6 py-5 text-center border-b border-masthead-border">
          <p className="font-display text-[20px] sm:text-[22px] font-medium leading-tight tracking-tight text-white">
            {site.departmentName}
          </p>
          <p className="text-[13px] sm:text-[14px] font-medium text-masthead-muted mt-1 leading-snug">
            {site.hospitalName}
          </p>
        </div>

        {/* Clean High-Contrast QR Zone */}
        <div className="p-6 sm:p-8 flex flex-col items-center text-center gap-4 bg-surface-card">
          <div className="flex flex-col gap-1">
            <h3 className="font-headline text-[20px] font-medium text-on-surface">
              {copy.scanHeading}
            </h3>
            <p className="text-[13px] text-on-surface-muted leading-relaxed max-w-xs mx-auto">
              {copy.scanInstructions}
            </p>
          </div>

          <div className="p-3.5 bg-white rounded-md border-2 border-primary/80 shadow-2xs">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt={`QR code to open ${site.departmentName} website`}
                className="w-52 h-52 sm:w-56 sm:h-56 block"
              />
            ) : (
              <div className="w-52 h-52 sm:w-56 sm:h-56 flex items-center justify-center bg-surface-warm text-on-surface-muted text-sm">
                {copy.generatingLabel}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-1 pt-1">
            <p className="text-[13px] font-semibold text-primary">
              {copy.langLine}
            </p>
            <p className="text-[12px] text-on-surface-muted">
              स्कैन करें · સ્કેન કરો · Scan with Phone Camera
            </p>
          </div>

          <div className="w-full pt-3 mt-1 border-t border-outline flex flex-col gap-1">
            <p className="text-[12px] font-semibold text-alert">
              {copy.helplineNote}
            </p>
            <p className="text-[11px] text-on-surface-muted break-all font-mono">
              {activeUrl.replace(/^https?:\/\//, '')}
            </p>
          </div>
        </div>
      </div>

      {/* Controls & OPD Display Guidance (hidden when printing QR poster) */}
      <div
        className={`opd-qr-controls ${
          compact ? 'w-full' : 'lg:col-span-7'
        } flex flex-col gap-5`}
      >
        {!compact && (
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-headline-md lg:text-headline-lg text-on-surface">
              {copy.sectionTitle}
            </h2>
            <p className="text-body-md text-on-surface-muted max-w-prose">
              {copy.sectionSub}
            </p>
          </div>
        )}

        {/* Primary Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handlePrintPoster}
            disabled={!qrDataUrl}
            className="inline-flex items-center justify-center gap-2 min-h-tap-min px-5 py-2.5 rounded-md bg-primary text-on-primary font-label text-label-md hover:bg-primary-soft transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy cursor-pointer shadow-tile disabled:opacity-50"
          >
            <span
              className="material-symbols-outlined text-[18px]"
              aria-hidden="true"
            >
              print
            </span>
            <span>{copy.printPosterBtn}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadPoster}
            disabled={!qrDataUrl}
            className="inline-flex items-center justify-center gap-2 min-h-tap-min px-5 py-2.5 rounded-md bg-surface-card text-on-surface border border-outline font-label text-label-md hover:bg-surface-warm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer disabled:opacity-50"
          >
            <span
              className="material-symbols-outlined text-[18px] text-primary"
              aria-hidden="true"
            >
              download
            </span>
            <span>{copy.downloadPosterBtn}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadQrOnly}
            disabled={!qrDataUrl}
            className="inline-flex items-center justify-center gap-2 min-h-tap-min px-4 py-2.5 rounded-md bg-surface-card text-on-surface border border-outline font-label text-label-md hover:bg-surface-warm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer disabled:opacity-50"
          >
            <span
              className="material-symbols-outlined text-[18px] text-primary"
              aria-hidden="true"
            >
              qr_code_2
            </span>
            <span>{copy.downloadQrOnlyBtn}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyUrl}
            className="inline-flex items-center justify-center gap-2 min-h-tap-min px-4 py-2.5 rounded-md bg-surface-warm text-on-surface border border-outline font-label text-label-md hover:bg-surface-card transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            <span
              className="material-symbols-outlined text-[18px] text-primary"
              aria-hidden="true"
            >
              {copied ? 'check' : 'content_copy'}
            </span>
            <span>{copied ? copy.copiedLabel : copy.copyLinkBtn}</span>
          </button>
        </div>

        {/* Optional Website Link Customizer */}
        <div className="bg-surface-card rounded-card border border-outline p-4 sm:p-5 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="material-symbols-outlined text-[18px] text-primary shrink-0"
                aria-hidden="true"
              >
                link
              </span>
              <span className="text-[13px] font-medium text-on-surface truncate">
                {activeUrl}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setEditingUrl((prev) => !prev)}
              className="text-[13px] font-semibold text-primary hover:underline underline-offset-4 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
            >
              {editingUrl ? copy.hideUrlToggle : copy.editUrlToggle}
            </button>
          </div>

          {editingUrl && (
            <div className="flex flex-col gap-2 pt-2 border-t border-outline">
              <label
                htmlFor={compact ? 'opd-qr-url-modal' : 'opd-qr-url-page'}
                className="text-[12px] font-semibold text-on-surface-muted"
              >
                {copy.urlInputLabel}
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  id={compact ? 'opd-qr-url-modal' : 'opd-qr-url-page'}
                  type="url"
                  value={targetUrl}
                  onChange={(e) => setTargetUrl(e.target.value)}
                  placeholder="https://..."
                  className="flex-1 min-h-tap-min px-3.5 py-2 rounded-md border border-outline bg-surface text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button
                  type="button"
                  onClick={() => setTargetUrl(defaultUrl)}
                  className="min-h-tap-min px-4 py-2 rounded-md border border-outline bg-surface-warm text-[13px] font-semibold text-on-surface hover:bg-surface-card transition-colors cursor-pointer shrink-0"
                >
                  {copy.resetUrlBtn}
                </button>
              </div>
              {!validUrl && (
                <p className="text-[12px] text-alert font-medium">
                  {copy.invalidUrlMsg}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Display Tips (shown on full Find Help section) */}
        {!compact && (
          <div className="bg-surface-teal rounded-card border border-outline-teal p-5 sm:p-6 flex flex-col gap-3">
            <h3 className="font-title text-[16px] font-semibold text-on-surface flex items-center gap-2">
              <span
                className="material-symbols-outlined text-[20px] text-primary"
                aria-hidden="true"
              >
                desk
              </span>
              <span>{copy.howToUseTitle}</span>
            </h3>
            <ul className="flex flex-col gap-2 list-disc pl-5 text-[14px] text-on-surface-muted leading-relaxed">
              {copy.howToUseSteps.map((step, idx) => (
                <li key={idx}>{step}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
