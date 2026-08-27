// Pannello di Amministrazione per il Proprietario di chic on-line
const AdminModule = {
  isLoggedIn: false,
  editingProductId: null,

  init() {
    this.bindEvents();
  },

  bindEvents() {
    // Tasto Login Admin in Navbar / Footer
    document.querySelectorAll('.btn-open-admin').forEach(btn => {
      btn.addEventListener('click', () => this.openAdminPrompt());
    });

    // Form Login PIN
    const pinForm = document.getElementById('adminPinForm');
    if (pinForm) {
      pinForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handlePinSubmit();
      });
    }

    // Tasto Aggiungi Nuovo Capo
    const btnNewProduct = document.getElementById('btnAdminNewProduct');
    if (btnNewProduct) {
      btnNewProduct.addEventListener('click', () => this.openProductFormModal());
    }

    // Tasto Gestisci Categorie
    const btnManageCats = document.getElementById('btnAdminManageCategories');
    if (btnManageCats) {
      btnManageCats.addEventListener('click', () => this.openCategoryManagerModal());
    }

    // Form Salva Prodotto
    const productForm = document.getElementById('adminProductForm');
    if (productForm) {
      productForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleProductFormSubmit();
      });
    }

    // Upload Foto da File (FileReader -> Base64)
    const fileInput = document.getElementById('productImageFile');
    if (fileInput) {
      fileInput.addEventListener('change', (e) => this.handleImageFileUpload(e));
    }

    // Export Backup JSON
    const btnExport = document.getElementById('btnAdminExportBackup');
    if (btnExport) {
      btnExport.addEventListener('click', () => {
        StorageService.exportBackup();
        App.showToast('📦 File di backup scaricato con successo!');
      });
    }

    // Import Backup JSON
    const fileImport = document.getElementById('adminBackupFileInput');
    if (fileImport) {
      fileImport.addEventListener('change', (e) => this.handleBackupFileImport(e));
    }

    // Logout
    const btnLogout = document.getElementById('btnAdminLogout');
    if (btnLogout) {
      btnLogout.addEventListener('click', () => this.logout());
    }

    // Form Nuova Categoria
    const catForm = document.getElementById('adminCategoryForm');
    if (catForm) {
      catForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleAddCategorySubmit();
      });
    }
  },

  openAdminPrompt() {
    if (this.isLoggedIn) {
      this.openDashboardModal();
    } else {
      document.getElementById('adminPinInput').value = '';
      document.getElementById('adminPinError').classList.add('hidden');
      document.getElementById('adminLoginModal').classList.remove('hidden');
      setTimeout(() => document.getElementById('adminPinInput').focus(), 100);
    }
  },

  handlePinSubmit() {
    const inputPin = document.getElementById('adminPinInput').value.trim();
    const currentPin = StorageService.getPin();

    if (inputPin === currentPin) {
      this.isLoggedIn = true;
      document.getElementById('adminLoginModal').classList.add('hidden');
      this.openDashboardModal();
      App.showToast('✨ Benvenuto nel Pannello Gestione di chic on-line!');
    } else {
      const errEl = document.getElementById('adminPinError');
      errEl.textContent = 'PIN non corretto. Riprova.';
      errEl.classList.remove('hidden');
    }
  },

  logout() {
    this.isLoggedIn = false;
    document.getElementById('adminDashboardModal').classList.add('hidden');
    App.showToast('🔒 Sessione proprietario chiusa.');
  },

  openDashboardModal() {
    this.renderAdminProductsTable();
    this.updateAdminStats();
    document.getElementById('adminDashboardModal').classList.remove('hidden');
  },

  updateAdminStats() {
    const products = StorageService.getProducts();
    const categories = StorageService.getCategories();
    document.getElementById('adminStatTotalProducts').textContent = products.length;
    document.getElementById('adminStatTotalCategories').textContent = categories.length;
    document.getElementById('adminStatFeatured').textContent = products.filter(p => p.featured).length;
  },

  renderAdminProductsTable() {
    const tbody = document.getElementById('adminProductsTableBody');
    if (!tbody) return;

    const products = StorageService.getProducts();
    const categories = StorageService.getCategories();

    if (products.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="6" class="text-center py-8 text-stone-400">
            Nessun capo presente nel catalogo. Clicca su "+ Inserisci Nuovo Capo".
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = products.map(product => {
      const cat = categories.find(c => c.id === product.category) || { name: product.category };
      return `
        <tr class="border-b border-stone-100 hover:bg-stone-50 transition">
          <td class="py-3 px-3">
            <img src="${product.imagePrimary}" alt="${product.title}" class="w-12 h-16 object-cover rounded-lg shadow-sm border border-stone-200" onerror="this.src='assets/images/logo.png'">
          </td>
          <td class="py-3 px-3 font-medium text-stone-900">
            <div>${product.title}</div>
            <div class="text-xs text-stone-400 font-normal">Taglie: ${product.sizes.join(', ')}</div>
          </td>
          <td class="py-3 px-3">
            <span class="inline-block px-2.5 py-1 text-xs font-semibold rounded-full bg-stone-100 text-stone-700">
              ${cat.name}
            </span>
          </td>
          <td class="py-3 px-3 font-semibold text-stone-900">
            ${Number(product.price).toFixed(2)} €
            ${product.originalPrice ? `<span class="block text-xs line-through text-stone-400">${Number(product.originalPrice).toFixed(2)} €</span>` : ''}
          </td>
          <td class="py-3 px-3">
            ${product.featured ? '<span class="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full font-medium">In Vetrina</span>' : '<span class="text-xs text-stone-400">Standard</span>'}
          </td>
          <td class="py-3 px-3 text-right space-x-2">
            <button onclick="AdminModule.openEditProduct('${product.id}')" class="px-3 py-1.5 text-xs font-semibold rounded-lg bg-stone-800 text-white hover:bg-black transition">
              Modifica
            </button>
            <button onclick="AdminModule.confirmDeleteProduct('${product.id}')" class="px-3 py-1.5 text-xs font-semibold rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition">
              Elimina
            </button>
          </td>
        </tr>
      `;
    }).join('');
  },

  openProductFormModal(productId = null) {
    this.editingProductId = productId;
    const modal = document.getElementById('adminProductFormModal');
    const titleEl = document.getElementById('adminProductFormTitle');
    const categories = StorageService.getCategories().filter(c => c.id !== 'tutti');

    // Popola select categorie
    const selectCat = document.getElementById('formProductCategory');
    selectCat.innerHTML = categories.map(c => `<option value="${c.id}">${c.name}</option>`).join('');

    // Reset o Popolamento campi
    if (productId) {
      const product = StorageService.getProducts().find(p => p.id === productId);
      if (!product) return;

      titleEl.textContent = '✏️ Modifica Capo / Foto Modella';
      document.getElementById('formProductTitle').value = product.title;
      document.getElementById('formProductCategory').value = product.category;
      document.getElementById('formProductPrice').value = product.price;
      document.getElementById('formProductOriginalPrice').value = product.originalPrice || '';
      document.getElementById('formProductBadge').value = product.badge || '';
      document.getElementById('formProductFeatured').checked = !!product.featured;
      document.getElementById('formProductDescription').value = product.description || '';
      document.getElementById('formProductFabric').value = product.fabric || '';
      document.getElementById('formProductSizes').value = product.sizes ? product.sizes.join(', ') : 'M';
      document.getElementById('formProductColors').value = product.colors ? product.colors.join(', ') : '';
      document.getElementById('formProductFit').value = product.fit || '';
      document.getElementById('formProductImageUrl').value = product.imagePrimary || '';
      
      this.updateImagePreview(product.imagePrimary);
    } else {
      titleEl.textContent = '➕ Inserisci Nuovo Capo con Foto Modella';
      document.getElementById('adminProductForm').reset();
      document.getElementById('formProductSizes').value = 'S, M, L';
      document.getElementById('formProductImageUrl').value = '';
      this.updateImagePreview(null);
    }

    modal.classList.remove('hidden');
  },

  openEditProduct(id) {
    this.openProductFormModal(id);
  },

  confirmDeleteProduct(id) {
    const product = StorageService.getProducts().find(p => p.id === id);
    if (!product) return;

    if (confirm(`Sei sicura/o di voler eliminare dal catalogo "${product.title}"?`)) {
      StorageService.deleteProduct(id);
      this.renderAdminProductsTable();
      this.updateAdminStats();
      App.refreshCatalog();
      App.showToast('🗑️ Capo rimosso dal catalogo con successo');
    }
  },

  handleImageFileUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 8 * 1024 * 1024) {
      alert('L\'immagine è troppo grande (max 8MB). Scegli una foto più leggera.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64Url = event.target.result;
      document.getElementById('formProductImageUrl').value = base64Url;
      this.updateImagePreview(base64Url);
    };
    reader.readAsDataURL(file);
  },

  updateImagePreview(url) {
    const previewContainer = document.getElementById('productImagePreviewBox');
    const previewImg = document.getElementById('productImagePreviewImg');
    
    if (url) {
      previewImg.src = url;
      previewContainer.classList.remove('hidden');
    } else {
      previewContainer.classList.add('hidden');
    }
  },

  handleProductFormSubmit() {
    const title = document.getElementById('formProductTitle').value.trim();
    const category = document.getElementById('formProductCategory').value;
    const price = parseFloat(document.getElementById('formProductPrice').value);
    const origPriceVal = document.getElementById('formProductOriginalPrice').value.trim();
    const originalPrice = origPriceVal ? parseFloat(origPriceVal) : null;
    const badge = document.getElementById('formProductBadge').value.trim() || null;
    const featured = document.getElementById('formProductFeatured').checked;
    const description = document.getElementById('formProductDescription').value.trim();
    const fabric = document.getElementById('formProductFabric').value.trim();
    const sizesStr = document.getElementById('formProductSizes').value.trim();
    const colorsStr = document.getElementById('formProductColors').value.trim();
    const fit = document.getElementById('formProductFit').value.trim();
    let imageUrl = document.getElementById('formProductImageUrl').value.trim();

    if (!title || isNaN(price)) {
      alert('Compila il titolo e inserisci un prezzo valido.');
      return;
    }

    if (!imageUrl) {
      imageUrl = 'assets/images/logo.png';
    }

    const sizes = sizesStr ? sizesStr.split(',').map(s => s.trim()).filter(Boolean) : ['M'];
    const colors = colorsStr ? colorsStr.split(',').map(c => c.trim()).filter(Boolean) : [];

    const productData = {
      title,
      category,
      price,
      originalPrice,
      badge,
      featured,
      description,
      fabric,
      sizes,
      colors,
      fit,
      imagePrimary: imageUrl,
      imageSecondary: imageUrl
    };

    if (this.editingProductId) {
      productData.id = this.editingProductId;
      StorageService.updateProduct(productData);
      App.showToast('✅ Capo modificato e aggiornato nella vetrina!');
    } else {
      StorageService.addProduct(productData);
      App.showToast('🎉 Nuovo capo inserito nella vetrina con successo!');
    }

    document.getElementById('adminProductFormModal').classList.add('hidden');
    this.renderAdminProductsTable();
    this.updateAdminStats();
    App.refreshCatalog();
  },

  openCategoryManagerModal() {
    this.renderCategoryList();
    document.getElementById('adminCategoryModal').classList.remove('hidden');
  },

  renderCategoryList() {
    const listEl = document.getElementById('adminCategoryList');
    if (!listEl) return;

    const categories = StorageService.getCategories();

    listEl.innerHTML = categories.map(cat => {
      const isDefault = cat.id === 'tutti';
      return `
        <div class="flex items-center justify-between p-3 bg-stone-50 rounded-xl border border-stone-200">
          <div class="flex items-center space-x-3">
            <span class="text-xl">${cat.icon || '🏷️'}</span>
            <div>
              <div class="font-semibold text-stone-900">${cat.name}</div>
              <div class="text-xs text-stone-400">ID: ${cat.id}</div>
            </div>
          </div>
          ${!isDefault ? `
            <button onclick="AdminModule.confirmDeleteCategory('${cat.id}')" class="text-red-500 hover:text-red-700 p-1.5 text-xs font-semibold">
              Rimuovi
            </button>
          ` : '<span class="text-xs text-stone-400 italic">Principale</span>'}
        </div>
      `;
    }).join('');
  },

  handleAddCategorySubmit() {
    const name = document.getElementById('newCategoryName').value.trim();
    const icon = document.getElementById('newCategoryIcon').value.trim() || '👗';

    if (!name) return;

    const id = name.toLowerCase().replace(/[^a-z0-9]/g, '_');
    const existing = StorageService.getCategories().find(c => c.id === id);

    if (existing) {
      alert('Una categoria con questo nome esiste già.');
      return;
    }

    StorageService.addCategory({ id, name, icon });
    document.getElementById('newCategoryName').value = '';
    this.renderCategoryList();
    this.updateAdminStats();
    App.renderCategories();
    App.showToast(`✨ Nuova categoria "${name}" creata!`);
  },

  confirmDeleteCategory(catId) {
    const cat = StorageService.getCategories().find(c => c.id === catId);
    if (!cat) return;

    if (confirm(`Rimuovere la categoria "${cat.name}"? I capi esistenti rimarranno comunque nel catalogo.`)) {
      StorageService.deleteCategory(catId);
      this.renderCategoryList();
      this.updateAdminStats();
      App.renderCategories();
      App.showToast('Categoria rimossa');
    }
  },

  handleBackupFileImport(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target.result;
      if (StorageService.importBackup(content)) {
        this.renderAdminProductsTable();
        this.updateAdminStats();
        App.refreshCatalog();
        App.showToast('✅ Catalogo e foto ripristinati dal backup con successo!');
      } else {
        alert('File di backup non valido.');
      }
    };
    reader.readAsText(file);
  }
};
