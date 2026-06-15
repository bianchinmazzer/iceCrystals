// Uploads an image through the admin API route (uses the service role on the
// server, so it bypasses Storage RLS and creates the bucket if missing).
export async function uploadImage(file: File, folder = "products"): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("folder", folder);

  const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || `Error al subir ${file.name}`);
  }
  return data.url as string;
}
