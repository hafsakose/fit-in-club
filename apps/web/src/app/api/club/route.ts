import { NextResponse } from 'next/server';
import {
  brandTheme,
  clubCampaigns,
  clubInfo,
  clubServices,
  fitBarCatalog,
  getClubOpenStatus,
  membershipPackages,
} from '@fitinclub/shared';

/**
 * Gelecekteki FIT in CLUB mobil uygulaması ve harici entegrasyonlar için
 * tek kaynaklı (single source of truth) JSON API uç noktası.
 */
export async function GET() {
  return NextResponse.json({
    club: clubInfo,
    status: getClubOpenStatus(),
    campaigns: clubCampaigns,
    services: clubServices,
    packages: membershipPackages,
    fitBar: fitBarCatalog,
    theme: brandTheme,
    updatedAt: new Date().toISOString(),
  });
}
