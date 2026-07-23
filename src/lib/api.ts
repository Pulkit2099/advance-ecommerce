import { ApiResponse, PaginatedResponse } from "@/types";

const API_BASE = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export async function fetchApi<T>(
  url: string,
  options?: RequestInit,
): Promise<ApiResponse<T>> {
  try {
    const res = await fetch(`${API_BASE}${url}`, {
      headers: { "Content-Type": "application/json", ...options?.headers },
      ...options,
    });
    const data = await res.json();
    if (!res.ok) return { success: false, error: data.error || "Something went wrong" };
    return { success: true, data };
  } catch {
    return { success: false, error: "Network error" };
  }
}

export async function getProducts(params: Record<string, string | undefined>) {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value) searchParams.set(key, value);
  });
  return fetchApi<PaginatedResponse<unknown>>(`/api/products?${searchParams.toString()}`);
}

export async function getProduct(slug: string) {
  return fetchApi<unknown>(`/api/products/${slug}`);
}
