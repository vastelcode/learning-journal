

export default async function Profile({ params } : { params: { id: string } }) {

  const { id } = await params;

  return (
    <>
    профиль { id[0] }
    </>
  );
}