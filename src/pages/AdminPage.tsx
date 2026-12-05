import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  AlertTriangle,
  Download,
  Info,
  Lock,
  LogOut,
  MessageCircle,
  Pencil,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { PageMeta } from '@/components/common';
import { PageShell } from '@/components/layout';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { resizeAndCompressImage } from '@/lib/imageProcessor';
import { updateOrderStatus } from '@/lib/orderService';
import {
  deleteSellerProduct,
  exportMergedCatalogJson,
  importCatalogJson,
  saveSellerProduct,
  updateSellerProduct,
} from '@/lib/productService';
import {
  ADMIN_PASSCODE,
  formatINR,
  isDefaultAdminPasscode,
  siteConfig,
} from '@/lib/site';
import { useToast } from '@/lib/toastContext';
import { useCatalog } from '@/lib/useCatalog';
import { useOrders } from '@/lib/useOrders';
import { openOrderWhatsApp } from '@/lib/whatsapp';
import {
  ORDER_STATUSES,
  PRODUCT_CATEGORIES,
  STOCK_STATUSES,
  type OrderStatus,
  type Product,
  type ProductCategory,
  type StockStatus,
} from '@/types/store';

const CATEGORY_DEFAULT_IMAGE: Record<ProductCategory, string> = {
  Cameras: './images/products/cam-mirrorless-black.jpg',
  Lenses: './images/products/lens-prime-black.jpg',
  Consoles: './images/products/console-ps-tower.jpg',
  Games: './images/products/game-case-collection.jpg',
  Accessories: './images/products/acc-controller.jpg',
};

const ADMIN_SESSION_KEY = 'maazhub_admin_unlocked';

interface ProductFormState {
  name: string;
  brand: string;
  category: ProductCategory;
  price: string;
  oldPrice: string;
  rating: string;
  shortSpecs: string;
  description: string;
  stockStatus: StockStatus;
  tags: string;
  images: string[];
}

const INITIAL_FORM: ProductFormState = {
  name: '',
  brand: '',
  category: 'Cameras',
  price: '',
  oldPrice: '',
  rating: '4.7',
  shortSpecs: '',
  description: '',
  stockStatus: 'In Stock',
  tags: 'New Arrival',
  images: [],
};

/**
 * Passcode-protected Seller Admin portal for managing browser-local seller products,
 * exporting/importing catalog JSON, and tracking local WhatsApp orders.
 */
export function AdminPage() {
  const { products, sellerProducts } = useCatalog();
  const { orders } = useOrders();
  const { showToast } = useToast();

  const [unlocked, setUnlocked] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
  });
  const [passcodeInput, setPasscodeInput] = useState('');
  const [passcodeError, setPasscodeError] = useState('');

  const [formMode, setFormMode] = useState<'basic' | 'all'>('all');
  const [catalogScope, setCatalogScope] = useState<'seller' | 'all'>('all');
  const [catalogSearch, setCatalogSearch] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProductFormState>(INITIAL_FORM);
  const [formError, setFormError] = useState('');
  const [isProcessingImages, setIsProcessingImages] = useState(false);

  const importInputRef = useRef<HTMLInputElement>(null);

  const handleLogin = (event: FormEvent) => {
    event.preventDefault();
    if (passcodeInput === ADMIN_PASSCODE) {
      setUnlocked(true);
      setPasscodeError('');
      setPasscodeInput('');
      window.sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
    } else {
      setPasscodeError('Incorrect admin passcode.');
    }
  };

  const handleLogout = () => {
    setUnlocked(false);
    window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
  };

  const handleImageUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    if (files.length === 0) return;

    const remainingSlots = 4 - form.images.length;
    if (remainingSlots <= 0) {
      showToast({
        title: 'Image limit reached',
        description: 'You can upload up to 4 images per product.',
        variant: 'info',
      });
      return;
    }

    setIsProcessingImages(true);
    try {
      const selectedFiles = files.slice(0, remainingSlots);
      const compressed = await Promise.all(
        selectedFiles.map((file) => resizeAndCompressImage(file)),
      );
      setForm((prev) => ({
        ...prev,
        images: [...prev.images, ...compressed].slice(0, 4),
      }));
    } catch {
      showToast({
        title: 'Image upload failed',
        description: 'Could not process one or more selected images.',
        variant: 'error',
      });
    } finally {
      setIsProcessingImages(false);
      event.target.value = '';
    }
  };

  const handleProductSubmit = (event: FormEvent) => {
    event.preventDefault();
    const numericPrice = Number(form.price);
    const numericOldPrice = form.oldPrice.trim() ? Number(form.oldPrice) : undefined;
    const numericRating = Number(form.rating);
    const trimmedDesc = form.description.trim();

    if (
      form.name.trim().length < 2 ||
      !Number.isFinite(numericPrice) ||
      numericPrice <= 0 ||
      trimmedDesc.length < 4
    ) {
      setFormError(
        'Please complete Product Name, a valid INR Price, and Description.',
      );
      return;
    }

    if (
      formMode === 'all' &&
      (form.brand.trim().length < 2 || form.shortSpecs.trim().length < 2)
    ) {
      setFormError(
        'Please complete Brand and Short Specs (or switch to Product & Description mode).',
      );
      return;
    }

    const derivedBrand = form.brand.trim() || siteConfig.name;
    const derivedSpecs =
      form.shortSpecs.trim() ||
      (trimmedDesc.length > 65 ? `${trimmedDesc.slice(0, 62)}...` : trimmedDesc);

    setFormError('');
    const payload = {
      name: form.name.trim(),
      brand: derivedBrand,
      category: form.category,
      price: Math.round(numericPrice),
      oldPrice:
        numericOldPrice && Number.isFinite(numericOldPrice) && numericOldPrice > numericPrice
          ? Math.round(numericOldPrice)
          : undefined,
      rating:
        Number.isFinite(numericRating) && numericRating >= 1 && numericRating <= 5
          ? Number(numericRating.toFixed(1))
          : 4.5,
      shortSpecs: derivedSpecs,
      description: trimmedDesc,
      images:
        form.images.length > 0
          ? form.images
          : [CATEGORY_DEFAULT_IMAGE[form.category]],
      stockStatus: form.stockStatus,
      tags: form.tags
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean),
    };

    if (editingId) {
      updateSellerProduct(editingId, payload);
      showToast({
        title: 'Product updated',
        description: `${payload.name} updated in seller catalog.`,
      });
    } else {
      saveSellerProduct(payload);
      showToast({
        title: 'Product added',
        description: `${payload.name} added to live catalog.`,
      });
    }

    setEditingId(null);
    setForm(INITIAL_FORM);
  };

  const startEdit = (product: Product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      brand: product.brand,
      category: product.category,
      price: String(product.price),
      oldPrice: product.oldPrice ? String(product.oldPrice) : '',
      rating: String(product.rating),
      shortSpecs: product.shortSpecs,
      description: product.description,
      stockStatus: product.stockStatus,
      tags: product.tags.join(', '),
      images: product.images,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (product: Product) => {
    deleteSellerProduct(product.id);
    if (editingId === product.id) {
      setEditingId(null);
      setForm(INITIAL_FORM);
    }
    showToast({
      title: 'Product deleted',
      description: `${product.name} removed from seller catalog.`,
      variant: 'info',
    });
  };

  const handleExport = () => {
    const json = exportMergedCatalogJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'products.json';
    anchor.click();
    URL.revokeObjectURL(url);
    showToast({
      title: 'Catalog exported',
      description: 'Downloaded merged products.json catalog.',
    });
  };

  const handleImportFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const result = importCatalogJson(text);
    event.target.value = '';

    if (result.error) {
      showToast({
        title: 'Import notice',
        description: result.error,
        variant: 'error',
      });
      return;
    }

    showToast({
      title: 'Catalog imported',
      description: `Imported ${result.importedCount} product(s) into seller storage.`,
    });
  };

  return (
    <PageShell>
      <PageMeta
        title={`Seller Admin — ${siteConfig.name}`}
        description="Manage MaazHub seller products, export/import catalog JSON, and update WhatsApp order statuses."
      />

      <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 md:py-8">
        {isDefaultAdminPasscode ? (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-card border border-danger/50 bg-danger/10 p-4 text-sm text-text-primary"
          >
            <AlertTriangle className="mt-0.5 size-5 shrink-0 text-danger" aria-hidden="true" />
            <div>
              <p className="font-semibold text-danger">
                Default Admin Passcode Active (&ldquo;changeme&rdquo;)
              </p>
              <p className="text-caption text-text-secondary">
                Set <code className="text-text-primary">VITE_ADMIN_PASSCODE</code> in your <code className="text-text-primary">.env</code> file before deploying to production.
              </p>
            </div>
          </div>
        ) : null}

        {!unlocked ? (
          <section className="mx-auto max-w-md rounded-card-lg border border-border bg-surface p-6 sm:p-8">
            <div className="mb-4 inline-flex size-12 items-center justify-center rounded-pill bg-surface-raised text-lime">
              <Lock className="size-5" aria-hidden="true" />
            </div>
            <h1 className="text-h2 font-bold text-text-primary">Seller Admin</h1>
            <p className="mt-1 text-body text-text-secondary">
              Enter your MaazHub admin passcode to manage products and WhatsApp orders.
            </p>
            <form onSubmit={handleLogin} className="mt-5 space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="admin-passcode"
                  className="block text-sm font-medium text-text-primary"
                >
                  Admin Passcode
                </label>
                <Input
                  id="admin-passcode"
                  type="password"
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  placeholder="Enter passcode"
                />
                {passcodeError ? (
                  <p className="text-caption text-danger">{passcodeError}</p>
                ) : null}
              </div>
              <Button type="submit" className="w-full">
                Unlock Admin
              </Button>
            </form>
          </section>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="h-7 w-1 rounded-pill bg-lime" aria-hidden="true" />
                <h1 className="text-h1 font-bold text-text-primary">
                  Seller Admin
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Button type="button" variant="outline" size="sm" onClick={handleExport}>
                  <Download aria-hidden="true" />
                  Export Products
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => importInputRef.current?.click()}
                >
                  <Upload aria-hidden="true" />
                  Import Products
                </Button>
                <input
                  ref={importInputRef}
                  type="file"
                  accept="application/json,.json"
                  aria-label="Import products JSON"
                  onChange={handleImportFile}
                  className="hidden"
                />
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={handleLogout}
                >
                  <LogOut aria-hidden="true" />
                  Lock
                </Button>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-card border border-border bg-surface p-4 text-caption text-text-secondary">
              <Info className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden="true" />
              <p>
                Products and orders live in this browser&apos;s <code className="text-text-primary">localStorage</code> only until a real database is connected. Use <strong className="text-text-primary">Export Products</strong> to download the merged <code className="text-text-primary">products.json</code> for <code className="text-text-primary">src/data/products.json</code> or another device.
              </p>
            </div>

            <Tabs defaultValue="products" className="space-y-6">
              <TabsList className="h-auto gap-2 rounded-pill bg-surface p-1.5">
                <TabsTrigger
                  value="products"
                  className="min-h-10 rounded-pill px-5 data-[state=active]:bg-lime data-[state=active]:text-on-lime"
                >
                  Products ({products.length})
                </TabsTrigger>
                <TabsTrigger
                  value="orders"
                  className="min-h-10 rounded-pill px-5 data-[state=active]:bg-lime data-[state=active]:text-on-lime"
                >
                  Orders ({orders.length})
                </TabsTrigger>
              </TabsList>

              {/* PRODUCTS TAB */}
              <TabsContent value="products" className="space-y-6">
                <form
                  onSubmit={handleProductSubmit}
                  className="space-y-5 rounded-card-lg border border-border bg-surface p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-h3 font-semibold text-text-primary">
                      {editingId ? 'Edit Product' : 'Add New Product'}
                    </h2>

                    <div className="flex flex-wrap items-center gap-2">
                      <div
                        role="group"
                        aria-label="Product form fields mode"
                        className="inline-flex rounded-pill border border-border bg-surface-raised p-1"
                      >
                        <button
                          type="button"
                          onClick={() => setFormMode('basic')}
                          aria-pressed={formMode === 'basic'}
                          className={
                            formMode === 'basic'
                              ? 'min-h-9 rounded-pill bg-lime px-3.5 text-xs font-semibold text-on-lime'
                              : 'min-h-9 rounded-pill px-3.5 text-xs font-medium text-text-secondary hover:text-text-primary'
                          }
                        >
                          Product &amp; Description
                        </button>
                        <button
                          type="button"
                          onClick={() => setFormMode('all')}
                          aria-pressed={formMode === 'all'}
                          className={
                            formMode === 'all'
                              ? 'min-h-9 rounded-pill bg-lime px-3.5 text-xs font-semibold text-on-lime'
                              : 'min-h-9 rounded-pill px-3.5 text-xs font-medium text-text-secondary hover:text-text-primary'
                          }
                        >
                          All Fields
                        </button>
                      </div>

                      {editingId ? (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setEditingId(null);
                            setForm(INITIAL_FORM);
                          }}
                        >
                          Cancel Edit
                        </Button>
                      ) : null}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <div className="space-y-1.5">
                      <label htmlFor="prod-name" className="text-caption font-medium text-text-secondary">
                        Product Name *
                      </label>
                      <Input
                        id="prod-name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Alpha A7C II Body"
                      />
                    </div>

                    {formMode === 'all' ? (
                      <div className="space-y-1.5">
                        <label htmlFor="prod-brand" className="text-caption font-medium text-text-secondary">
                          Brand *
                        </label>
                        <Input
                          id="prod-brand"
                          value={form.brand}
                          onChange={(e) => setForm({ ...form, brand: e.target.value })}
                          placeholder="e.g. Sony"
                        />
                      </div>
                    ) : null}

                    <div className="space-y-1.5">
                      <label htmlFor="prod-category" className="text-caption font-medium text-text-secondary">
                        Category *
                      </label>
                      <Select
                        value={form.category}
                        onValueChange={(value) =>
                          setForm({ ...form, category: value as ProductCategory })
                        }
                      >
                        <SelectTrigger
                          id="prod-category"
                          className="h-11 w-full rounded-input border-border bg-surface-raised text-text-primary"
                        >
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="border-border bg-surface-raised text-text-primary">
                          {PRODUCT_CATEGORIES.map((category) => (
                            <SelectItem key={category} value={category}>
                              {category}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="prod-price" className="text-caption font-medium text-text-secondary">
                        Price (INR) *
                      </label>
                      <Input
                        id="prod-price"
                        type="number"
                        min={1}
                        value={form.price}
                        onChange={(e) => setForm({ ...form, price: e.target.value })}
                        placeholder="e.g. 149990"
                      />
                    </div>

                    {formMode === 'all' ? (
                      <>
                        <div className="space-y-1.5">
                          <label htmlFor="prod-old-price" className="text-caption font-medium text-text-secondary">
                            Old Price (Optional INR)
                          </label>
                          <Input
                            id="prod-old-price"
                            type="number"
                            min={1}
                            value={form.oldPrice}
                            onChange={(e) => setForm({ ...form, oldPrice: e.target.value })}
                            placeholder="e.g. 169990"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="prod-stock" className="text-caption font-medium text-text-secondary">
                            Stock Status
                          </label>
                          <Select
                            value={form.stockStatus}
                            onValueChange={(value) =>
                              setForm({ ...form, stockStatus: value as StockStatus })
                            }
                          >
                            <SelectTrigger
                              id="prod-stock"
                              className="h-11 w-full rounded-input border-border bg-surface-raised text-text-primary"
                            >
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="border-border bg-surface-raised text-text-primary">
                              {STOCK_STATUSES.map((status) => (
                                <SelectItem key={status} value={status}>
                                  {status}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="prod-rating" className="text-caption font-medium text-text-secondary">
                            Rating (1–5)
                          </label>
                          <Input
                            id="prod-rating"
                            type="number"
                            step="0.1"
                            min={1}
                            max={5}
                            value={form.rating}
                            onChange={(e) => setForm({ ...form, rating: e.target.value })}
                          />
                        </div>

                        <div className="space-y-1.5 sm:col-span-2">
                          <label htmlFor="prod-specs" className="text-caption font-medium text-text-secondary">
                            Short Specs *
                          </label>
                          <Input
                            id="prod-specs"
                            value={form.shortSpecs}
                            onChange={(e) =>
                              setForm({ ...form, shortSpecs: e.target.value })
                            }
                            placeholder="e.g. 33 MP Full-Frame | AI AF | Compact Body"
                          />
                        </div>
                      </>
                    ) : null}
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label htmlFor="prod-desc" className="text-caption font-medium text-text-secondary">
                        Description *
                      </label>
                      <textarea
                        id="prod-desc"
                        rows={3}
                        value={form.description}
                        onChange={(e) =>
                          setForm({ ...form, description: e.target.value })
                        }
                        placeholder="Condition, shutter count, included accessories..."
                        className="w-full rounded-input border border-border bg-surface-raised px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      />
                    </div>

                    <div className="space-y-3">
                      {formMode === 'all' ? (
                        <div className="space-y-1.5">
                          <label htmlFor="prod-tags" className="text-caption font-medium text-text-secondary">
                            Tags (comma-separated)
                          </label>
                          <Input
                            id="prod-tags"
                            value={form.tags}
                            onChange={(e) => setForm({ ...form, tags: e.target.value })}
                            placeholder="Limited Stock, Bestseller"
                          />
                        </div>
                      ) : null}

                      <div className="space-y-1.5">
                        <label htmlFor="prod-images" className="text-caption font-medium text-text-secondary">
                          Product Images (up to 4, resized to 800px)
                        </label>
                        <Input
                          id="prod-images"
                          type="file"
                          accept="image/*"
                          multiple
                          disabled={isProcessingImages || form.images.length >= 4}
                          onChange={handleImageUpload}
                        />
                      </div>
                    </div>
                  </div>

                  {form.images.length > 0 ? (
                    <div className="flex flex-wrap gap-3">
                      {form.images.map((src, idx) => (
                        <div
                          key={`${src.slice(0, 32)}-${idx}`}
                          className="relative size-20 overflow-hidden rounded-input border border-border bg-surface-raised"
                        >
                          <img
                            src={src}
                            alt={`Upload preview ${idx + 1}`}
                            className="size-full object-cover"
                          />
                          <button
                            type="button"
                            aria-label={`Remove image ${idx + 1}`}
                            onClick={() =>
                              setForm((prev) => ({
                                ...prev,
                                images: prev.images.filter((_, i) => i !== idx),
                              }))
                            }
                            className="absolute top-1 right-1 inline-flex size-6 items-center justify-center rounded-pill bg-bg/85 text-text-primary hover:bg-danger"
                          >
                            <X className="size-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  {formError ? (
                    <p className="text-caption text-danger">{formError}</p>
                  ) : null}

                  <Button type="submit" disabled={isProcessingImages}>
                    <Plus aria-hidden="true" />
                    {isProcessingImages
                      ? 'Resizing Images...'
                      : editingId
                        ? 'Save Changes'
                        : 'Add Product'}
                  </Button>
                </form>

                {/* Catalog Products List */}
                <section className="space-y-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setCatalogScope('all')}
                        aria-pressed={catalogScope === 'all'}
                        className={
                          catalogScope === 'all'
                            ? 'min-h-10 rounded-pill bg-lime px-4 text-xs font-semibold text-on-lime'
                            : 'min-h-10 rounded-pill border border-border bg-surface px-4 text-xs font-medium text-text-secondary hover:text-text-primary'
                        }
                      >
                        All Products ({products.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setCatalogScope('seller')}
                        aria-pressed={catalogScope === 'seller'}
                        className={
                          catalogScope === 'seller'
                            ? 'min-h-10 rounded-pill bg-lime px-4 text-xs font-semibold text-on-lime'
                            : 'min-h-10 rounded-pill border border-border bg-surface px-4 text-xs font-medium text-text-secondary hover:text-text-primary'
                        }
                      >
                        Added / Edited ({sellerProducts.length})
                      </button>
                    </div>

                    <Input
                      type="search"
                      value={catalogSearch}
                      onChange={(e) => setCatalogSearch(e.target.value)}
                      placeholder="Filter catalog products..."
                      aria-label="Filter catalog products"
                      className="sm:max-w-xs"
                    />
                  </div>

                  {(() => {
                    const sourceList =
                      catalogScope === 'seller' ? sellerProducts : products;
                    const q = catalogSearch.trim().toLowerCase();
                    const visibleList = q
                      ? sourceList.filter((item) =>
                          `${item.name} ${item.brand} ${item.category} ${item.description}`
                            .toLowerCase()
                            .includes(q),
                        )
                      : sourceList;

                    if (visibleList.length === 0) {
                      return (
                        <p className="rounded-card border border-border bg-surface p-6 text-body text-text-secondary">
                          {catalogScope === 'seller'
                            ? 'No seller products added or edited in this browser yet. Switch to All Products to edit any catalog item, or use the form above to add one.'
                            : 'No matching products found.'}
                        </p>
                      );
                    }

                    return (
                      <div className="space-y-3">
                        {visibleList.map((product) => (
                          <div
                            key={product.id}
                            className="flex flex-col gap-4 rounded-card border border-border bg-surface p-4 sm:flex-row sm:items-center sm:justify-between"
                          >
                            <div className="flex items-center gap-4">
                              <img
                                src={product.images[0]}
                                alt={product.name}
                                className="size-16 shrink-0 rounded-input border border-border object-cover"
                              />
                              <div className="space-y-0.5">
                                <div className="flex flex-wrap items-center gap-2">
                                  <p className="font-semibold text-text-primary">
                                    {product.name}
                                  </p>
                                  <Badge variant="secondary">{product.category}</Badge>
                                  <Badge variant="outline">{product.stockStatus}</Badge>
                                  {product.source === 'seller' ? (
                                    <Badge>Edited / Added</Badge>
                                  ) : null}
                                </div>
                                <p className="text-caption text-text-secondary">
                                  {product.brand} &bull; {formatINR(product.price)}
                                </p>
                                <p className="line-clamp-1 text-caption text-text-muted">
                                  {product.description}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => startEdit(product)}
                              >
                                <Pencil aria-hidden="true" />
                                Edit
                              </Button>
                              <Button
                                type="button"
                                variant="destructive"
                                size="sm"
                                onClick={() => handleDelete(product)}
                              >
                                <Trash2 aria-hidden="true" />
                                Delete
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    );
                  })()}
                </section>
              </TabsContent>

              {/* ORDERS TAB */}
              <TabsContent value="orders" className="space-y-4">
                {orders.length === 0 ? (
                  <p className="rounded-card border border-border bg-surface p-6 text-body text-text-secondary">
                    No WhatsApp orders have been placed from this browser yet.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <article
                        key={order.orderId}
                        className="space-y-4 rounded-card border border-border bg-surface p-5"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-bold text-lime">
                                {order.orderId}
                              </span>
                              <Badge variant="secondary">{order.status}</Badge>
                            </div>
                            <p className="text-sm font-semibold text-text-primary">
                              {order.customerName} &bull; {order.phone} &bull; {order.city}
                            </p>
                            <p className="text-caption text-text-secondary">
                              {order.fullAddress}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2.5">
                            <Select
                              value={order.status}
                              onValueChange={(value) => {
                                updateOrderStatus(
                                  order.orderId,
                                  value as OrderStatus,
                                );
                                showToast({
                                  title: 'Order status updated',
                                  description: `${order.orderId} marked as ${value}.`,
                                });
                              }}
                            >
                              <SelectTrigger
                                aria-label={`Order status for ${order.orderId}`}
                                className="h-10 w-36 rounded-pill border-border bg-surface-raised text-text-primary"
                              >
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent className="border-border bg-surface-raised text-text-primary">
                                {ORDER_STATUSES.map((status) => (
                                  <SelectItem key={status} value={status}>
                                    {status}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>

                            <Button
                              type="button"
                              size="sm"
                              onClick={() => {
                                const result = openOrderWhatsApp(order);
                                if (result.demoMode) {
                                  showToast({
                                    title: 'Demo Mode Active',
                                    description:
                                      'WhatsApp dispatch is disabled because no seller number is configured.',
                                    variant: 'info',
                                  });
                                }
                              }}
                            >
                              <MessageCircle aria-hidden="true" />
                              Resend on WhatsApp
                            </Button>
                          </div>
                        </div>

                        <Separator className="bg-border" />

                        <div className="flex flex-wrap items-center justify-between gap-2 text-caption">
                          <span className="text-text-secondary">
                            {order.items
                              .map((item) => `${item.name} × ${item.quantity}`)
                              .join(', ')}
                          </span>
                          <span className="text-base font-bold text-text-primary">
                            Total: {formatINR(order.total)}
                          </span>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>
        )}
      </div>
    </PageShell>
  );
}
