import "server-only";
import { getAdminClient, isSupabaseConfigured } from "@/lib/supabase/admin";
import { FALLBACK_PRODUCTS, type PublicProduct } from "@/config/site";

/**
 * Validates external URLs retrieved from the database to allow only http/https protocols.
 */
function sanitizeExternalUrl(rawUrl: unknown): string | null {
  if (typeof rawUrl !== "string" || !rawUrl.trim()) return null;
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Fetches active showcased products server-side from the `products` table,
 * falling back cleanly to config defaults when DB is unconfigured in local dev.
 */
export async function getActiveProducts(): Promise<PublicProduct[]> {
  if (!isSupabaseConfigured()) {
    return FALLBACK_PRODUCTS;
  }

  try {
    const supabase = getAdminClient();
    const { data, error } = await supabase
      .from("products")
      .select(
        "id, slug, name, tagline, description, key_features, destination_url, badge_text, launch_status, display_order"
      )
      .eq("is_active", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return FALLBACK_PRODUCTS;
    }

    return data.map((row) => ({
      id: String(row.id),
      slug: String(row.slug),
      name: String(row.name),
      tagline: String(row.tagline),
      description: String(row.description),
      key_features: Array.isArray(row.key_features)
        ? row.key_features.map((item) => String(item))
        : [],
      destination_url: sanitizeExternalUrl(row.destination_url),
      badge_text: typeof row.badge_text === "string" ? row.badge_text : null,
      launch_status: String(row.launch_status || "live"),
      display_order: typeof row.display_order === "number" ? row.display_order : 0,
    }));
  } catch (err) {
    console.error("Failed to fetch active products:", err);
    return FALLBACK_PRODUCTS;
  }
}
