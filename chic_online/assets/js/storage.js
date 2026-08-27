// Servizio di Persistenza Locale & Gestione Catalogo per chic on-line
const StorageService = {
  KEYS: {
    PRODUCTS: 'chic_online_products_v1',
    CATEGORIES: 'chic_online_categories_v1',
    CONFIG: 'chic_online_config_v1',
    ADMIN_PIN: 'chic_online_admin_pin_v1'
  },

  init() {
    if (!localStorage.getItem(this.KEYS.PRODUCTS)) {
      this.saveProducts(INITIAL_PRODUCTS);
    }
    if (!localStorage.getItem(this.KEYS.CATEGORIES)) {
      this.saveCategories(INITIAL_CATEGORIES);
    }
    const savedConfig = this.getConfig();
    if (!savedConfig || !savedConfig.whatsapp || savedConfig.whatsapp.includes('333123')) {
      this.saveConfig(STORE_CONFIG);
    }
    if (!localStorage.getItem(this.KEYS.ADMIN_PIN) || localStorage.getItem(this.KEYS.ADMIN_PIN) === '1234') {
      localStorage.setItem(this.KEYS.ADMIN_PIN, STORE_CONFIG.defaultPin || 'ninni');
    }
  },

  getProducts() {
    try {
      const data = localStorage.getItem(this.KEYS.PRODUCTS);
      return data ? JSON.parse(data) : INITIAL_PRODUCTS;
    } catch (e) {
      console.error('Errore lettura prodotti da localStorage:', e);
      return INITIAL_PRODUCTS;
    }
  },

  saveProducts(products) {
    try {
      localStorage.setItem(this.KEYS.PRODUCTS, JSON.stringify(products));
      return true;
    } catch (e) {
      console.error('Errore salvataggio prodotti:', e);
      return false;
    }
  },

  addProduct(product) {
    const products = this.getProducts();
    product.id = 'prod_' + Date.now();
    products.unshift(product);
    this.saveProducts(products);
    return product;
  },

  updateProduct(updatedProduct) {
    const products = this.getProducts();
    const index = products.findIndex(p => p.id === updatedProduct.id);
    if (index !== -1) {
      products[index] = updatedProduct;
      this.saveProducts(products);
      return true;
    }
    return false;
  },

  deleteProduct(productId) {
    const products = this.getProducts();
    const filtered = products.filter(p => p.id !== productId);
    this.saveProducts(filtered);
    return true;
  },

  getCategories() {
    try {
      const data = localStorage.getItem(this.KEYS.CATEGORIES);
      return data ? JSON.parse(data) : INITIAL_CATEGORIES;
    } catch (e) {
      return INITIAL_CATEGORIES;
    }
  },

  saveCategories(categories) {
    try {
      localStorage.setItem(this.KEYS.CATEGORIES, JSON.stringify(categories));
      return true;
    } catch (e) {
      return false;
    }
  },

  addCategory(category) {
    const categories = this.getCategories();
    categories.push(category);
    this.saveCategories(categories);
    return category;
  },

  deleteCategory(categoryId) {
    const categories = this.getCategories();
    const filtered = categories.filter(c => c.id !== categoryId);
    this.saveCategories(filtered);
    return true;
  },

  getConfig() {
    try {
      const data = localStorage.getItem(this.KEYS.CONFIG);
      return data ? JSON.parse(data) : STORE_CONFIG;
    } catch (e) {
      return STORE_CONFIG;
    }
  },

  saveConfig(config) {
    try {
      localStorage.setItem(this.KEYS.CONFIG, JSON.stringify(config));
      return true;
    } catch (e) {
      return false;
    }
  },

  getPin() {
    const pin = localStorage.getItem(this.KEYS.ADMIN_PIN);
    if (!pin || pin === '1234') {
      localStorage.setItem(this.KEYS.ADMIN_PIN, 'ninni');
      return 'ninni';
    }
    return pin;
  },

  setPin(newPin) {
    localStorage.setItem(this.KEYS.ADMIN_PIN, newPin);
  },

  exportBackup() {
    const data = {
      version: '1.0',
      exportDate: new Date().toISOString(),
      products: this.getProducts(),
      categories: this.getCategories(),
      config: this.getConfig()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chic_online_catalogo_backup_${new Date().toISOString().slice(0,10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  },

  importBackup(jsonString) {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed.products && Array.isArray(parsed.products)) {
        this.saveProducts(parsed.products);
      }
      if (parsed.categories && Array.isArray(parsed.categories)) {
        this.saveCategories(parsed.categories);
      }
      if (parsed.config) {
        this.saveConfig(parsed.config);
      }
      return true;
    } catch (e) {
      console.error('File di backup non valido:', e);
      return false;
    }
  },

  resetToDefault() {
    this.saveProducts(INITIAL_PRODUCTS);
    this.saveCategories(INITIAL_CATEGORIES);
    this.saveConfig(STORE_CONFIG);
  }
};
