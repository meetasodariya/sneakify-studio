/**
 * Sneakify Studio — API Client
 * Connects Next.js Frontend to Django REST Backend
 */

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://sneakify-backend-o0lb.onrender.com/api/v1";

export interface Sneaker {
  id: string;
  name: string;
  slug: string;
  sku: string;
  category_name: string;
  gender: string;
  base_price: string;
  original_price: string;
  is_customizable: boolean;
  is_bestseller: boolean;
  is_featured: boolean;
  is_new_release: boolean;
  rating: string;
  review_count: number;
  primary_image?: string | null;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  sneaker_count: number;
}

export interface CustomDesignPayload {
  base_model_id: string;
  title: string;
  configuration: Record<string, any>;
  total_price: number;
  snapshot_url?: string;
  is_public?: boolean;
}

// ----------------------------------------------------
// 👟 Sneakers & Catalog Endpoints
// ----------------------------------------------------

export async function fetchSneakers(params?: {
  category?: string;
  gender?: string;
  min_price?: number;
  max_price?: number;
  ordering?: string;
}): Promise<{ count: number; results: Sneaker[] }> {
  try {
    const query = new URLSearchParams();
    if (params?.category) query.append("category", params.category);
    if (params?.gender) query.append("gender", params.gender);
    if (params?.min_price) query.append("min_price", params.min_price.toString());
    if (params?.max_price) query.append("max_price", params.max_price.toString());
    if (params?.ordering) query.append("ordering", params.ordering);

    const res = await fetch(`${API_BASE_URL}/sneakers/?${query.toString()}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn("API fetch error, using fallback catalog:", err);
    return { count: 0, results: [] };
  }
}

export async function fetchBestsellers(): Promise<Sneaker[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/sneakers/bestsellers/`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn("API fetch error:", err);
    return [];
  }
}

export async function fetchCategories(): Promise<Category[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/sneakers/categories/`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn("API fetch categories error:", err);
    return [];
  }
}

// ----------------------------------------------------
// 🎨 3D Customizer Endpoints
// ----------------------------------------------------

export async function save3DDesign(data: CustomDesignPayload, token?: string) {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE_URL}/customizer/designs/`, {
    method: "POST",
    headers,
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.detail || `Failed to save design (${res.status})`);
  }

  return await res.json();
}

export async function fetchDesignById(id: string) {
  const res = await fetch(`${API_BASE_URL}/customizer/designs/${id}/`);
  if (!res.ok) throw new Error(`Design ${id} not found`);
  return await res.json();
}

// ----------------------------------------------------
// 🔐 Auth Endpoints
// ----------------------------------------------------

export async function loginUser(email: string, password: string) {
  const res = await fetch(`${API_BASE_URL}/auth/login/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || "Invalid credentials");
  }
  return await res.json(); // { access, refresh, user }
}

export async function registerUser(name: string, email: string, password: string) {
  const res = await fetch(`${API_BASE_URL}/auth/register/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password, password_confirm: password }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.email?.[0] || err.detail || "Registration failed");
  }
  return await res.json();
}
