const CMS_API = process.env.NEXT_PUBLIC_CMS_API || "http://localhost:8080";

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  content?: string;
}

export async function submitContactForm(
  data: ContactFormData,
): Promise<{ success: boolean }> {
  const response = await fetch(`${CMS_API}/contact-request`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to submit contact form");
  }

  return { success: true };
}
