import MenuDetail, { menuDetailMetadata } from '@/components/MenuDetail';

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = async ({ params }: Props) => menuDetailMetadata('korean-corn-dog', (await params).locale);
export default async function Page({ params }: Props) {
  return <MenuDetail slug="korean-corn-dog" locale={(await params).locale} />;
}
