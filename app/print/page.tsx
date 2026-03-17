import { PrintDeck } from '../../components/print-deck';

export default async function PrintPage({
  searchParams,
}: {
  searchParams: Promise<{ autoprint?: string }>;
}) {
  const resolvedSearchParams = await searchParams;

  return <PrintDeck autoprint={resolvedSearchParams.autoprint === '1'} />;
}
