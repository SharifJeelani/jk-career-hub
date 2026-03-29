// file: components/public/ShareButtons.tsx
'use client';
import { Share2, Copy, Check } from 'lucide-react';
import { useState } from 'react';

export default function ShareButtons({ title, url }: { title: string; url?: string }) {
  const [copied, setCopied] = useState(false);
  const shareUrl = url || (typeof window !== 'undefined' ? window.location.href : '');

  const copy = async () => {
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareWhatsapp = () => window.open(`https://wa.me/?text=${encodeURIComponent(`${title}\n${shareUrl}`)}`, '_blank');
  const shareTelegram = () => window.open(`https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(title)}`, '_blank');
  const shareTwitter = () => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(shareUrl)}`, '_blank');

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-dark-400 flex items-center gap-1"><Share2 className="h-3 w-3" /> Share:</span>
      <button onClick={shareWhatsapp} className="p-1.5 rounded-lg bg-green-500/20 text-green-400 hover:bg-green-500/30 text-xs">WhatsApp</button>
      <button onClick={shareTelegram} className="p-1.5 rounded-lg bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 text-xs">Telegram</button>
      <button onClick={shareTwitter} className="p-1.5 rounded-lg bg-sky-500/20 text-sky-400 hover:bg-sky-500/30 text-xs">Twitter</button>
      <button onClick={copy} className="p-1.5 rounded-lg bg-dark-700 text-dark-300 hover:bg-dark-600 text-xs flex items-center gap-1">
        {copied ? <><Check className="h-3 w-3" /> Copied</> : <><Copy className="h-3 w-3" /> Copy</>}
      </button>
    </div>
  );
}
