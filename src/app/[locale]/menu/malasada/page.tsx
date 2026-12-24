import MenuDetail, { menuDetailMetadata } from '@/components/MenuDetail';

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = async ({ params }: Props) => menuDetailMetadata('malasada', (await params).locale);
export default async function Page({ params }: Props) {
  return <MenuDetail slug="malasada" locale={(await params).locale} />;
}
