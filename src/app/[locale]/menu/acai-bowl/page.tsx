import MenuDetail, { menuDetailMetadata } from '@/components/MenuDetail';

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = async ({ params }: Props) => menuDetailMetadata('acai-bowl', (await params).locale);
export default async function Page({ params }: Props) {
  return <MenuDetail slug="acai-bowl" locale={(await params).locale} />;
}
