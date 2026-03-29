// file: app/(public)/layout.tsx
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import Header from '@/components/public/Header';
import Footer from '@/components/public/Footer';
import MobileBottomNav from '@/components/public/MobileBottomNav';
import WhatsAppButton from '@/components/public/WhatsAppButton';

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let isLoggedIn = false;
  let menus: any[] = [];
  const settings: Record<string, unknown> = {};

  try {
    const supabase = createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();
    isLoggedIn = !!user;
  } catch {
    // Auth check failed — treat as logged out
  }

  try {
    const admin = createAdminClient();

    const { data: menusData } = await admin
      .from('menus')
      .select('*')
      .eq('is_active', true)
      .order('display_order');
    menus = menusData || [];

    const { data: settingsData } = await admin
      .from('app_settings')
      .select('key, value')
      .in('key', ['site_name', 'social_links', 'whatsapp_number', 'telegram_channel']);
    settingsData?.forEach((s: any) => { settings[s.key] = s.value; });
  } catch {
    // Database queries failed — use defaults
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header
        menus={menus}
        siteName={(settings.site_name as string) || 'JK Career Hub'}
        isLoggedIn={isLoggedIn}
      />
      <main className="flex-1 pb-20 lg:pb-0 page-enter">
        {children}
      </main>
      <Footer
        menus={menus}
        siteName={(settings.site_name as string) || 'JK Career Hub'}
        socialLinks={(settings.social_links as Record<string, string>) || {}}
        whatsappNumber={(settings.whatsapp_number as string) || ''}
        telegramChannel={(settings.telegram_channel as string) || ''}
      />
      <MobileBottomNav />
      <WhatsAppButton />
    </div>
  );
}
