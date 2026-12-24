import MenuDetail, { menuDetailMetadata } from '@/components/MenuDetail';

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = async ({ params }: Props) => menuDetailMetadata('bingsu', (await params).locale);
export default async function Page({ params }: Props) {
  return <MenuDetail slug="bingsu" locale={(await params).locale} />;
}
