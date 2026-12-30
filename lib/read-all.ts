export async function readAll<T>(
  fetchPage: (from: number, to: number) => PromiseLike<{
    data: T[] | null;
    error: { message: string } | null;
  }>
) {
  const rows: T[] = [];
  const size = 1000;
  while (true) {
    const { data, error } = await fetchPage(rows.length, rows.length + size - 1);
    if (error) throw new Error(error.message);
    if (!data?.length) return rows;
    rows.push(...data);
    if (data.length < size) return rows;
  }
}
