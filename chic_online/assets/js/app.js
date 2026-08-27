// Applicazione Principale per "chic on-line"
const App = {
  currentCategory: 'tutti',
  searchQuery: '',
  selectedProduct: null,
  selectedSize: null,

  init() {
    StorageService.init();
    this.renderCategories();
    this.renderProducts();
    this.bindEvents();
    AdminModule.init();
  },

  bindEvents() {
    // Ricerca in tempo reale
    const searchInput = document.getElementById('catalogSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.toLowerCase().trim();
        this.renderProducts();
      });
    }

    // Chiusura Modali con click sfondo o tasto X
    document.querySelectorAll('.modal-backdrop').forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          modal.classList.add('hidden');
        }
      });
    });

    document.querySelectorAll('.btn-close-modal').forEach(btn => {
      btn.addEventListener('click', () => {
        const modal = btn.closest('.modal-backdrop');
        if (modal) modal.classList.add('hidden');
      });
    });

    // Tasto WhatsApp Generale
    const btnGeneralWa = document.getElementById('btnGeneralWhatsApp');
    if (btnGeneralWa) {
      btnGeneralWa.addEventListener('click', () => {
        const config = StorageService.getConfig();
        const text = encodeURIComponent('Ciao chic on-line! Vorrei maggiori informazioni sui vostri capi del catalogo.');
        window.open(`https://wa.me/${config.whatsapp.replace(/\+/g, '').replace(/\s/g, '')}?text=${text}`, '_blank');
      });
    }
  },

  renderCategories() {
    const container = document.getElementById('categoryTabsContainer');
    if (!container) return;

    const categories = StorageService.getCategories();

    container.innerHTML = categories.map(cat => {
      const isActive = cat.id === this.currentCategory;
      return `
        <button 
          onclick="App.setCategory('${cat.id}')"
          class="category-tab whitespace-nowrap px-4 py-2.5 rounded-full text-xs md:text-sm font-medium transition flex items-center space-x-2 border ${
            isActive 
              ? 'bg-stone-900 text-white border-stone-900 shadow-sm' 
              : 'bg-white text-stone-700 border-stone-200 hover:border-stone-400 hover:bg-stone-50'
          }"
        >
          <span>${cat.icon || '✨'}</span>
          <span>${cat.name}</span>
        </button>
      `;
    }).join('');
  },

  setCategory(categoryId) {
    this.currentCategory = categoryId;
    this.renderCategories();
    this.renderProducts();
  },

  renderProducts() {
    const grid = document.getElementById('productsGrid');
    const emptyState = document.getElementById('productsEmptyState');
    if (!grid) return;

    const allProducts = StorageService.getProducts();
    const categories = StorageService.getCategories();

    // Filtra per categoria e ricerca
    const filtered = allProducts.filter(product => {
      const matchesCategory = this.currentCategory === 'tutti' || product.category === this.currentCategory;
      const matchesSearch = !this.searchQuery || 
        product.title.toLowerCase().includes(this.searchQuery) ||
        product.description.toLowerCase().includes(this.searchQuery) ||
        (product.fabric && product.fabric.toLowerCase().includes(this.searchQuery));
      return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
      grid.innerHTML = '';
      if (emptyState) emptyState.classList.remove('hidden');
      return;
    }

    if (emptyState) emptyState.classList.add('hidden');

    grid.innerHTML = filtered.map(product => {
      const cat = categories.find(c => c.id === product.category) || { name: 'Capo' };
      const hasDiscount = product.originalPrice && product.originalPrice > product.price;

      return `
        <div class="look-card group bg-white rounded-2xl p-3 border border-stone-100/80 shadow-sm flex flex-col justify-between cursor-pointer" onclick="App.openProductModal('${product.id}')">
          <div>
            <!-- Immagine Modella con Badge -->
            <div class="look-image-wrapper aspect-[3/4] w-full relative mb-3 bg-stone-100">
              <img 
                src="${product.imagePrimary}" 
                alt="${product.title}" 
                class="w-full h-full object-cover object-top"
                loading="lazy"
                onerror="this.src='assets/images/logo.png'"
              />
              
              <!-- Badges -->
              <div class="absolute top-2.5 left-2.5 flex flex-col gap-1.5 z-10">
                ${product.badge ? `
                  <span class="badge-luxury text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                    ${product.badge}
                  </span>
                ` : ''}
                ${hasDiscount ? `
                  <span class="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
                    OFFERTA
                  </span>
                ` : ''}
              </div>

              <!-- Quick Action Overlay -->
              <div class="absolute inset-0 bg-stone-950/20 opacity-0 group-hover:opacity-100 transition duration-300 flex items-end p-3">
                <button class="w-full py-2.5 bg-white/95 backdrop-blur-md text-stone-900 text-xs font-bold rounded-xl shadow-lg hover:bg-stone-900 hover:text-white transition flex items-center justify-center space-x-1.5">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                  <span>Guarda Dettagli & Modella</span>
                </button>
              </div>
            </div>

            <!-- Categoria & Titolo -->
            <div class="px-1">
              <span class="text-[11px] font-semibold text-[#A88656] uppercase tracking-wider block mb-1">
                ${cat.name}
              </span>
              <h3 class="font-medium text-stone-900 text-sm md:text-base leading-snug line-clamp-2 mb-2 group-hover:text-[#A88656] transition">
                ${product.title}
              </h3>
            </div>
          </div>

          <!-- Prezzo e Taglie -->
          <div class="px-1 pt-2 border-t border-stone-100 flex items-center justify-between mt-auto">
            <div>
              <div class="text-base md:text-lg font-bold text-stone-900">
                ${Number(product.price).toFixed(2)} €
              </div>
              ${hasDiscount ? `
                <div class="text-xs line-through text-stone-400">
                  ${Number(product.originalPrice).toFixed(2)} €
                </div>
              ` : ''}
            </div>

            <div class="flex gap-1 text-[10px] text-stone-500 font-medium">
              ${product.sizes ? product.sizes.slice(0, 3).map(s => `
                <span class="px-1.5 py-0.5 bg-stone-100 rounded text-stone-700">${s}</span>
              `).join('') : ''}
              ${product.sizes && product.sizes.length > 3 ? `<span class="px-1 py-0.5 text-stone-400">+${product.sizes.length - 3}</span>` : ''}
            </div>
          </div>
        </div>
      `;
    }).join('');
  },

  openProductModal(productId) {
    const product = StorageService.getProducts().find(p => p.id === productId);
    if (!product) return;

    this.selectedProduct = product;
    this.selectedSize = product.sizes && product.sizes.length > 0 ? product.sizes[0] : 'Unica';

    const modal = document.getElementById('productDetailModal');
    const categories = StorageService.getCategories();
    const cat = categories.find(c => c.id === product.category) || { name: 'Moda' };

    document.getElementById('modalProductImage').src = product.imagePrimary;
    document.getElementById('modalProductCategory').textContent = cat.name;
    document.getElementById('modalProductTitle').textContent = product.title;
    document.getElementById('modalProductPrice').textContent = `${Number(product.price).toFixed(2)} €`;
    
    const origPriceEl = document.getElementById('modalProductOriginalPrice');
    if (product.originalPrice && product.originalPrice > product.price) {
      origPriceEl.textContent = `${Number(product.originalPrice).toFixed(2)} €`;
      origPriceEl.classList.remove('hidden');
    } else {
      origPriceEl.classList.add('hidden');
    }

    document.getElementById('modalProductDescription').textContent = product.description || 'Nessuna descrizione specificata.';
    document.getElementById('modalProductFabric').textContent = product.fabric || 'Tessuto di alta qualità';
    document.getElementById('modalProductFit').textContent = product.fit || 'Vestibilità standard';

    // Render Taglie
    const sizesContainer = document.getElementById('modalProductSizesContainer');
    if (sizesContainer) {
      if (product.sizes && product.sizes.length > 0) {
        sizesContainer.innerHTML = product.sizes.map(size => `
          <button 
            type="button"
            onclick="App.selectModalSize('${size}')"
            class="size-chip px-3 py-1.5 rounded-lg border text-xs font-semibold ${
              size === this.selectedSize 
                ? 'bg-stone-900 text-white border-stone-900' 
                : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-stone-400'
            }"
          >
            ${size}
          </button>
        `).join('');
      } else {
        sizesContainer.innerHTML = '<span class="text-xs text-stone-500">Taglia Unica</span>';
      }
    }

    // Configura tasto WhatsApp
    this.updateWhatsAppButton();

    modal.classList.remove('hidden');
  },

  selectModalSize(size) {
    this.selectedSize = size;
    document.querySelectorAll('.size-chip').forEach(btn => {
      if (btn.textContent.trim() === size) {
        btn.classList.add('bg-stone-900', 'text-white', 'border-stone-900');
        btn.classList.remove('bg-stone-50', 'text-stone-700', 'border-stone-200');
      } else {
        btn.classList.remove('bg-stone-900', 'text-white', 'border-stone-900');
        btn.classList.add('bg-stone-50', 'text-stone-700', 'border-stone-200');
      }
    });
    this.updateWhatsAppButton();
  },

  updateWhatsAppButton() {
    const btn = document.getElementById('btnModalWhatsAppOrder');
    if (!btn || !this.selectedProduct) return;

    const config = StorageService.getConfig();
    const product = this.selectedProduct;
    const sizeStr = this.selectedSize ? ` in taglia ${this.selectedSize}` : '';

    const text = encodeURIComponent(
      `Ciao *${config.name}*! ✨\nVorrei maggiori informazioni o prenotare il capo visto sul catalogo online:\n\n` +
      `👗 *${product.title}*\n` +
      `💰 Prezzo: *${Number(product.price).toFixed(2)} €*\n` +
      `🏷️ Taglia richiesta: *${this.selectedSize || 'Standard'}*\n\n` +
      `È ancora disponibile? Grazie!`
    );

    const waUrl = `https://wa.me/${config.whatsapp.replace(/\+/g, '').replace(/\s/g, '')}?text=${text}`;
    btn.onclick = () => window.open(waUrl, '_blank');
  },

  refreshCatalog() {
    this.renderCategories();
    this.renderProducts();
  },

  showToast(message) {
    const toast = document.getElementById('toastNotification');
    const msgEl = document.getElementById('toastMessage');
    if (!toast || !msgEl) return;

    msgEl.textContent = message;
    toast.classList.remove('translate-y-24', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');

    setTimeout(() => {
      toast.classList.remove('translate-y-0', 'opacity-100');
      toast.classList.add('translate-y-24', 'opacity-0');
    }, 3200);
  }
};

// Avvio automatico al caricamento del DOM
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
