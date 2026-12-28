// Tells dt-next to drop its cached blog pages the moment a post changes,
// instead of waiting out its hourly `revalidate = 3600`. Fire-and-forget: a
// dashboard save must never fail, or feel slow, because the frontend is
// unreachable.
async function revalidateFrontend() {
  const { FRONTEND_URL, REVALIDATE_SECRET } = process.env;
  if (!FRONTEND_URL || !REVALIDATE_SECRET) return;

  try {
    const response = await fetch(
      `${FRONTEND_URL}/api/revalidate?secret=${REVALIDATE_SECRET}`,
      { method: 'POST' }
    );
    if (!response.ok) {
      console.error(`revalidateFrontend: frontend answered ${response.status}`);
    }
  } catch (error) {
    console.error('revalidateFrontend: failed to reach frontend', error.message);
  }
}

module.exports = { revalidateFrontend };
