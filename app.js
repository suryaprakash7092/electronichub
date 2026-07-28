// ELECTRO-SPEC Core Application Logic

class ElectroSpecApp {
    constructor() {
        this.currentView = 'home';
        this.activeCategory = 'ALL';
        this.activeBrand = 'ALL';
        this.searchQuery = '';
        this.selectedProductId = null;
        this.cart = JSON.parse(localStorage.getItem('electrospec_cart') || '[]');
        this.compareList = [];
        this.wishlist = JSON.parse(localStorage.getItem('electrospec_wishlist') || '[]');

        this.init();
    }

    init() {
        this.bindEvents();
        this.updateCartBadge();
        this.updateCompareBadge();
        this.renderCurrentView();
        
        // Handle hash navigation if present
        window.addEventListener('hashchange', () => this.handleHashChange());
        if (window.location.hash) {
            this.handleHashChange();
        }
    }

    bindEvents() {
        // Global Navigation links
        document.querySelectorAll('[data-nav]').forEach(el => {
            el.addEventListener('click', (e) => {
                e.preventDefault();
                const view = el.getAttribute('data-nav');
                this.navigateTo(view);
            });
        });

        // Search inputs (Header & Shop)
        document.querySelectorAll('.global-search-input').forEach(input => {
            input.addEventListener('input', (e) => {
                this.searchQuery = e.target.value.toLowerCase().trim();
                if (this.currentView !== 'shop') {
                    this.navigateTo('shop');
                } else {
                    this.renderShopView();
                }
            });
        });

        // Cart Drawer Toggles
        document.querySelectorAll('.toggle-cart-btn').forEach(btn => {
            btn.addEventListener('click', () => this.toggleCartDrawer(true));
        });
        document.getElementById('closeCartBtn')?.addEventListener('click', () => this.toggleCartDrawer(false));
        document.getElementById('cartBackdrop')?.addEventListener('click', () => this.toggleCartDrawer(false));

        // Comparison Modal Toggles
        document.getElementById('openCompareBtn')?.addEventListener('click', () => this.openCompareModal());
        document.getElementById('closeCompareBtn')?.addEventListener('click', () => this.closeCompareModal());

        // RFQ Modal Toggles
        document.getElementById('openRfqBtn')?.addEventListener('click', () => this.openRfqModal());
        document.getElementById('closeRfqBtn')?.addEventListener('click', () => this.closeRfqModal());
        document.getElementById('rfqForm')?.addEventListener('submit', (e) => this.handleRfqSubmit(e));

        // Checkout Button
        document.getElementById('checkoutBtn')?.addEventListener('click', () => this.openCheckoutModal());
        document.getElementById('closeCheckoutBtn')?.addEventListener('click', () => this.closeCheckoutModal());
        document.getElementById('checkoutForm')?.addEventListener('submit', (e) => this.handleCheckoutSubmit(e));

        // Datasheet Modal Close
        document.getElementById('closeDatasheetBtn')?.addEventListener('click', () => this.closeDatasheetModal());
    }

    handleHashChange() {
        const hash = window.location.hash.replace('#', '');
        if (hash.startsWith('product/')) {
            const prodId = hash.replace('product/', '');
            this.showProductDetail(prodId);
        } else if (['home', 'shop', 'projects', 'account', 'adminDashboard', 'adminAddProduct'].includes(hash)) {
            this.navigateTo(hash);
        }
    }

    navigateTo(view, productId = null) {
        this.currentView = view;
        if (productId) this.selectedProductId = productId;
        window.location.hash = productId ? `product/${productId}` : view;
        this.renderCurrentView();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    renderCurrentView() {
        // Update Bottom Nav Active States
        document.querySelectorAll('nav.bottom-nav a').forEach(a => {
            const target = a.getAttribute('data-nav');
            if (target === this.currentView) {
                a.classList.add('text-primary', 'border-t-2', 'border-primary');
                a.classList.remove('text-secondary');
            } else {
                a.classList.remove('text-primary', 'border-t-2', 'border-primary');
                a.classList.add('text-secondary');
            }
        });

        // Hide all views
        document.querySelectorAll('.view-section').forEach(sec => sec.classList.add('hidden'));

        // Show target view
        if (this.currentView === 'home') {
            document.getElementById('homeView').classList.remove('hidden');
            this.renderHomeView();
        } else if (this.currentView === 'shop') {
            document.getElementById('shopView').classList.remove('hidden');
            this.renderShopView();
        } else if (this.currentView === 'product') {
            document.getElementById('productDetailView').classList.remove('hidden');
            this.renderProductDetailView();
        } else if (this.currentView === 'projects') {
            document.getElementById('projectsView').classList.remove('hidden');
            this.renderProjectsView();
        } else if (this.currentView === 'account') {
            document.getElementById('accountView').classList.remove('hidden');
            this.renderAccountView();
        } else if (this.currentView === 'adminDashboard') {
            document.getElementById('adminDashboardView').classList.remove('hidden');
            this.renderAdminDashboardView();
        } else if (this.currentView === 'adminAddProduct') {
            document.getElementById('adminAddProductView').classList.remove('hidden');
            this.renderAdminAddProductView();
        }
    }

    // --- HOME VIEW RENDERER ---
    renderHomeView() {
        // Render Best Sellers Grid
        const bestSellersContainer = document.getElementById('homeBestSellers');
        if (!bestSellersContainer) return;

        const bestSellers = PRODUCTS_DATA.slice(0, 4);
        bestSellersContainer.innerHTML = bestSellers.map(p => this.createProductCardHtml(p, 'grid')).join('');

        // Render Recently Viewed
        const recentlyViewedContainer = document.getElementById('homeRecentlyViewed');
        if (recentlyViewedContainer) {
            const recent = PRODUCTS_DATA.slice(4, 8);
            recentlyViewedContainer.innerHTML = recent.map(p => `
                <div class="flex-shrink-0 w-32 bg-white border border-outline-variant p-2 flex flex-col gap-1 cursor-pointer hover:border-primary transition-colors" onclick="app.showProductDetail('${p.id}')">
                    <div class="aspect-square bg-surface-container mb-1 overflow-hidden">
                        <img class="w-full h-full object-contain mix-blend-multiply" src="${p.image}" alt="${p.name}">
                    </div>
                    <span class="font-label-caps text-[10px] leading-tight text-on-surface truncate">${p.name.toUpperCase()}</span>
                    <span class="font-mono-data text-[11px] text-primary font-bold">₹${p.price}</span>
                </div>
            `).join('');
        }
    }

    // --- SHOP VIEW RENDERER ---
    renderShopView() {
        const productListContainer = document.getElementById('shopProductList');
        if (!productListContainer) return;

        let filtered = PRODUCTS_DATA.filter(p => {
            const matchCategory = this.activeCategory === 'ALL' || p.category === this.activeCategory;
            const matchBrand = this.activeBrand === 'ALL' || p.brand === this.activeBrand;
            const matchSearch = !this.searchQuery || 
                p.name.toLowerCase().includes(this.searchQuery) ||
                p.sku.toLowerCase().includes(this.searchQuery) ||
                p.shortDesc.toLowerCase().includes(this.searchQuery);
            return matchCategory && matchBrand && matchSearch;
        });

        const sortSelect = document.getElementById('shopSortSelect');
        if (sortSelect) {
            const sortVal = sortSelect.value;
            if (sortVal === 'price-asc') filtered.sort((a, b) => a.price - b.price);
            if (sortVal === 'price-desc') filtered.sort((a, b) => b.price - a.price);
            if (sortVal === 'rating') filtered.sort((a, b) => b.rating - a.rating);
        }

        if (filtered.length === 0) {
            productListContainer.innerHTML = `
                <div class="p-8 text-center bg-white border border-outline-variant rounded-DEFAULT my-4">
                    <span class="material-symbols-outlined text-4xl text-outline mb-2">search_off</span>
                    <p class="font-headline-md text-headline-md text-on-surface mb-1">No components found</p>
                    <p class="font-body-md text-secondary">Try searching with a different term or clear filters.</p>
                    <button class="mt-4 px-4 py-2 bg-primary text-white font-label-caps text-label-caps" onclick="app.clearFilters()">CLEAR FILTERS</button>
                </div>
            `;
            return;
        }

        productListContainer.innerHTML = filtered.map(p => this.createProductCardHtml(p, 'list')).join('');
    }

    clearFilters() {
        this.activeCategory = 'ALL';
        this.activeBrand = 'ALL';
        this.searchQuery = '';
        document.querySelectorAll('.global-search-input').forEach(i => i.value = '');
        this.renderShopView();
    }

    filterCategory(cat) {
        this.activeCategory = cat;
        // Update category pills styling
        document.querySelectorAll('.cat-pill').forEach(btn => {
            if (btn.getAttribute('data-cat') === cat) {
                btn.classList.add('bg-primary', 'text-on-primary');
                btn.classList.remove('border', 'border-outline', 'text-on-surface-variant');
            } else {
                btn.classList.remove('bg-primary', 'text-on-primary');
                btn.classList.add('border', 'border-outline', 'text-on-surface-variant');
            }
        });
        this.renderShopView();
    }

    filterBrand(brand) {
        this.activeBrand = brand;
        this.renderShopView();
    }

    // --- PRODUCT DETAIL VIEW RENDERER ---
    showProductDetail(productId) {
        this.selectedProductId = productId;
        this.navigateTo('product', productId);
    }

    renderProductDetailView() {
        const p = PRODUCTS_DATA.find(item => item.id === this.selectedProductId) || PRODUCTS_DATA[0];
        const container = document.getElementById('productDetailContainer');
        if (!container) return;

        const isCompared = this.compareList.some(item => item.id === p.id);

        container.innerHTML = `
            <!-- Top Action Header -->
            <div class="mb-stack-md flex justify-between items-center border-b border-outline-variant pb-3">
                <button onclick="app.navigateTo('shop')" class="flex items-center gap-1 font-label-caps text-label-caps text-primary">
                    <span class="material-symbols-outlined text-[18px]">arrow_back</span> BACK TO CATALOG
                </button>
                <div class="flex items-center gap-2">
                    <button onclick="app.toggleCompare('${p.id}')" class="px-2 py-1 border ${isCompared ? 'bg-primary text-white' : 'border-outline text-on-surface-variant'} font-label-caps text-[11px] flex items-center gap-1">
                        <span class="material-symbols-outlined text-[14px]">compare_arrows</span>
                        ${isCompared ? 'COMPARING' : '+ COMPARE'}
                    </button>
                    <button onclick="app.openDatasheetModal('${p.id}')" class="px-2 py-1 bg-surface-container-high border border-outline-variant font-label-caps text-[11px] flex items-center gap-1 text-primary">
                        <span class="material-symbols-outlined text-[14px]">description</span>
                        DATASHEET
                    </button>
                </div>
            </div>

            <!-- Product Header Info -->
            <div class="mb-stack-md">
                <div class="flex items-center gap-2 mb-1">
                    <span class="font-label-caps text-label-caps text-secondary">${p.category} / ${p.brand}</span>
                    <span class="font-mono-data text-mono-data ${p.stockStatus === 'IN STOCK' ? 'text-on-primary-fixed-variant bg-primary-fixed' : 'text-error bg-error-container'} px-1.5 py-0.5">
                        ${p.stockStatus} (${p.stockCount} AVAILABLE)
                    </span>
                </div>
                <h2 class="font-headline-lg-mobile text-headline-lg-mobile text-on-surface font-bold mb-1">${p.name}</h2>
                <div class="flex items-center gap-3">
                    <span class="font-mono-data text-mono-data text-on-surface-variant">SKU: ${p.sku}</span>
                    <span class="flex items-center gap-1 text-amber-600 font-mono-data text-mono-data">
                        <span class="material-symbols-outlined text-[16px] filled">star</span>
                        ${p.rating} (${p.reviewsCount} reviews)
                    </span>
                </div>
            </div>

            <!-- Gallery Section -->
            <section class="bg-surface-container-lowest border border-outline mb-stack-lg p-stack-md technical-card-shadow">
                <div class="aspect-square w-full overflow-hidden flex items-center justify-center p-stack-md relative mb-3">
                    <div class="absolute inset-0 technical-grid opacity-30"></div>
                    <img id="mainProductImg" class="relative z-10 w-full h-full object-contain mix-blend-multiply" src="${p.image}" alt="${p.name}">
                </div>
                <!-- Thumbnails -->
                <div class="flex gap-stack-sm overflow-x-auto custom-scrollbar pb-1">
                    ${(p.thumbnails || [p.image]).map((t, idx) => `
                        <div class="w-16 h-16 border ${idx === 0 ? 'border-primary' : 'border-outline-variant'} flex-shrink-0 bg-white cursor-pointer hover:border-primary" onclick="document.getElementById('mainProductImg').src='${t}'">
                            <img class="w-full h-full object-contain mix-blend-multiply" src="${t}" alt="Thumb">
                        </div>
                    `).join('')}
                </div>
            </section>

            <!-- Price & Purchase Action Box -->
            <section class="bg-surface-container-low border border-outline-variant p-stack-md mb-stack-lg flex flex-col gap-stack-md">
                <div class="flex items-baseline justify-between">
                    <div>
                        <span class="font-headline-lg text-headline-lg font-bold text-primary">₹${p.price}</span>
                        ${p.oldPrice ? `<span class="font-body-md text-secondary line-through ml-2">₹${p.oldPrice}</span>` : ''}
                        <span class="text-[12px] font-mono-data text-on-surface-variant block mt-0.5">+ GST & Express Shipping calculated at checkout</span>
                    </div>
                </div>

                <div class="flex items-center gap-3">
                    <div class="flex items-center border border-outline bg-white">
                        <button onclick="app.adjustQtyInput(-1)" class="w-10 h-10 flex items-center justify-center text-on-surface hover:bg-surface-container-high">-</button>
                        <input id="detailQtyInput" type="number" value="1" min="1" max="${p.stockCount}" class="w-12 h-10 text-center font-mono-data border-none focus:ring-0">
                        <button onclick="app.adjustQtyInput(1)" class="w-10 h-10 flex items-center justify-center text-on-surface hover:bg-surface-container-high">+</button>
                    </div>

                    <button onclick="app.addToCartFromDetail('${p.id}')" class="flex-grow py-3 bg-primary text-white font-label-caps text-label-caps flex items-center justify-center gap-2 hover:bg-primary-container transition-colors active:scale-95">
                        <span class="material-symbols-outlined text-[18px]">shopping_cart</span> ADD TO CART
                    </button>
                </div>
            </section>

            <!-- Specifications Table -->
            <section class="mb-stack-lg">
                <h3 class="font-headline-md text-headline-md text-on-surface mb-stack-sm border-b border-outline-variant pb-1">TECHNICAL SPECIFICATIONS</h3>
                <div class="bg-white border border-outline overflow-hidden">
                    <table class="w-full text-left border-collapse">
                        <tbody>
                            ${Object.entries(p.specs).map(([key, val], idx) => `
                                <tr class="${idx % 2 === 0 ? 'bg-surface-bright' : 'bg-surface-container-lowest'} border-b border-outline-variant">
                                    <td class="py-2.5 px-3 font-mono-data text-mono-data font-semibold text-on-surface-variant w-1/3 border-r border-outline-variant">${key}</td>
                                    <td class="py-2.5 px-3 font-mono-data text-mono-data text-on-surface">${val}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </section>

            <!-- Pinout Inspector Section -->
            ${p.pinout && p.pinout.length > 0 ? `
            <section class="mb-stack-lg">
                <h3 class="font-headline-md text-headline-md text-on-surface mb-stack-sm border-b border-outline-variant pb-1">PINOUT & CONNECTIONS</h3>
                <div class="bg-white border border-outline p-stack-md space-y-2">
                    ${p.pinout.map(item => `
                        <div class="flex items-start gap-3 p-2 bg-surface-container-low border border-outline-variant">
                            <span class="font-mono-data text-mono-data bg-primary text-white px-2 py-0.5 font-bold">${item.pin}</span>
                            <span class="font-body-md text-body-md text-on-surface flex-grow">${item.function}</span>
                        </div>
                    `).join('')}
                </div>
            </section>
            ` : ''}
        `;
    }

    adjustQtyInput(delta) {
        const input = document.getElementById('detailQtyInput');
        if (!input) return;
        let val = parseInt(input.value) + delta;
        if (val < 1) val = 1;
        input.value = val;
    }

    addToCartFromDetail(productId) {
        const input = document.getElementById('detailQtyInput');
        const qty = input ? parseInt(input.value) : 1;
        this.addToCart(productId, qty);
    }

    // --- PROJECTS VIEW RENDERER ---
    renderProjectsView() {
        const container = document.getElementById('projectsContainer');
        if (!container) return;

        container.innerHTML = PROJECTS_DATA.map(prj => `
            <article class="bg-white border border-outline p-stack-md mb-stack-lg technical-card-shadow">
                <div class="aspect-[16/9] w-full overflow-hidden bg-surface-container mb-stack-md border border-outline-variant relative">
                    <img class="w-full h-full object-cover" src="${prj.image}" alt="${prj.title}">
                    <span class="absolute top-2 left-2 bg-primary text-white font-label-caps text-label-caps px-2 py-1">${prj.difficulty}</span>
                    <span class="absolute bottom-2 right-2 bg-black/70 text-white font-mono-data text-[11px] px-2 py-0.5 flex items-center gap-1">
                        <span class="material-symbols-outlined text-[14px]">schedule</span> ${prj.timeEstimate}
                    </span>
                </div>
                
                <h3 class="font-headline-md text-headline-md text-on-surface font-bold mb-1">${prj.title}</h3>
                <p class="font-body-md text-secondary mb-stack-md">${prj.description}</p>

                <!-- Bill of Materials (BOM) -->
                <div class="bg-surface-container-low border border-outline-variant p-stack-sm mb-stack-md">
                    <div class="flex justify-between items-center mb-2 pb-1 border-b border-outline-variant">
                        <span class="font-label-caps text-label-caps text-primary uppercase">BILL OF MATERIALS (BOM)</span>
                        <button onclick="app.addAllBomToCart('${prj.id}')" class="px-3 py-1 bg-primary text-white font-label-caps text-[11px] flex items-center gap-1 active:scale-95 transition-transform">
                            <span class="material-symbols-outlined text-[14px]">add_shopping_cart</span> ADD ALL TO CART
                        </button>
                    </div>
                    <ul class="space-y-1">
                        ${prj.bom.map(b => `
                            <li class="flex justify-between items-center font-mono-data text-mono-data py-1 border-b border-dashed border-outline-variant">
                                <span>${b.qty}x ${b.name}</span>
                                <span class="text-primary font-semibold">₹${b.price * b.qty}</span>
                            </li>
                        `).join('')}
                    </ul>
                </div>

                <!-- Code Snippet Accordion -->
                <details class="group bg-surface-container-highest p-stack-sm border border-outline-variant">
                    <summary class="font-label-caps text-label-caps text-on-surface cursor-pointer flex justify-between items-center select-none">
                        <span>VIEW SAMPLE SOURCE CODE</span>
                        <span class="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                    </summary>
                    <pre class="mt-2 p-3 bg-black text-green-400 font-mono-data text-[12px] overflow-x-auto rounded-DEFAULT"><code>${prj.codeSnippet}</code></pre>
                </details>
            </article>
        `).join('');
    }

    addAllBomToCart(projectId) {
        const prj = PROJECTS_DATA.find(p => p.id === projectId);
        if (!prj) return;

        prj.bom.forEach(item => {
            this.addToCart(item.productId, item.qty, false);
        });
        this.showToast(`Added all BOM components for "${prj.title}" to cart!`);
        this.toggleCartDrawer(true);
    }

    // --- ACCOUNT VIEW RENDERER ---
    renderAccountView() {
        const container = document.getElementById('accountContainer');
        if (!container) return;

        container.innerHTML = `
            <div class="bg-white border border-outline p-stack-md mb-stack-lg technical-card-shadow">
                <div class="flex items-center gap-4 border-b border-outline-variant pb-stack-md mb-stack-md">
                    <div class="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center font-headline-lg font-bold">
                        ES
                    </div>
                    <div>
                        <h3 class="font-headline-md text-headline-md text-on-surface font-bold">Industrial Lab Account</h3>
                        <p class="font-mono-data text-mono-data text-secondary">ID: ENG-99482 • Corporate Tier</p>
                    </div>
                </div>

                <div class="grid grid-cols-2 gap-stack-md mb-stack-lg">
                    <button onclick="app.openRfqModal()" class="p-stack-md bg-surface-container-low border border-outline-variant flex flex-col items-center gap-2 hover:border-primary transition-colors text-center">
                        <span class="material-symbols-outlined text-primary text-3xl">request_quote</span>
                        <span class="font-label-caps text-label-caps text-on-surface">REQUEST FOR QUOTE (RFQ)</span>
                    </button>
                    <button onclick="app.showToast('Saved designs loaded!')" class="p-stack-md bg-surface-container-low border border-outline-variant flex flex-col items-center gap-2 hover:border-primary transition-colors text-center">
                        <span class="material-symbols-outlined text-primary text-3xl">folder_special</span>
                        <span class="font-label-caps text-label-caps text-on-surface">SAVED BOM SCHEMATICS</span>
                    </button>
                </div>

                <h4 class="font-headline-md text-[16px] text-on-surface mb-stack-sm border-b border-outline-variant pb-1">RECENT ORDER HISTORY</h4>
                <div class="space-y-stack-sm">
                    <div class="p-stack-sm border border-outline-variant flex justify-between items-center font-mono-data text-mono-data">
                        <div>
                            <span class="font-bold text-primary">#ORD-2026-8821</span>
                            <span class="block text-secondary text-[11px]">Placed on 24 Jul 2026</span>
                        </div>
                        <div class="text-right">
                            <span class="text-green-700 font-bold bg-green-100 px-1.5 py-0.5 text-[11px]">DELIVERED</span>
                            <span class="block font-bold text-on-surface">₹4,890</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // --- PRODUCT CARD HTML GENERATOR ---
    createProductCardHtml(p, layout = 'grid') {
        const isCompared = this.compareList.some(item => item.id === p.id);

        if (layout === 'grid') {
            return `
                <div class="bg-white border border-outline-variant p-stack-sm flex flex-col gap-2 relative technical-card-shadow">
                    <div class="absolute top-0 left-0 w-full h-[2px] bg-primary"></div>
                    <div class="aspect-square bg-surface-container w-full overflow-hidden cursor-pointer relative" onclick="app.showProductDetail('${p.id}')">
                        <img class="w-full h-full object-contain mix-blend-multiply" src="${p.image}" alt="${p.name}">
                        <button onclick="event.stopPropagation(); app.toggleCompare('${p.id}')" class="absolute top-1 right-1 p-1 bg-white/90 border border-outline text-[11px] font-label-caps flex items-center gap-0.5 ${isCompared ? 'bg-primary text-white' : 'text-on-surface'}">
                            <span class="material-symbols-outlined text-[14px]">compare_arrows</span>
                        </button>
                    </div>
                    <div class="flex flex-col gap-1 cursor-pointer" onclick="app.showProductDetail('${p.id}')">
                        <span class="font-mono-data text-mono-data text-on-surface-variant">${p.sku}</span>
                        <h4 class="font-body-md text-body-md font-semibold truncate text-on-surface">${p.name}</h4>
                        <p class="font-label-caps text-label-caps text-primary font-bold">₹${p.price}</p>
                    </div>
                    <button onclick="app.addToCart('${p.id}', 1)" class="mt-2 w-full py-2 border border-on-surface font-label-caps text-label-caps hover:bg-on-surface hover:text-white transition-all active:scale-95">
                        ADD TO CART
                    </button>
                </div>
            `;
        }

        // List layout
        return `
            <article class="bg-surface-container-lowest border border-outline p-stack-sm flex gap-stack-md technical-card-shadow relative overflow-hidden">
                <div class="absolute top-0 left-0 w-full h-[3px] bg-primary"></div>
                <div class="w-24 h-24 bg-surface-container-high flex-shrink-0 border border-outline-variant overflow-hidden cursor-pointer" onclick="app.showProductDetail('${p.id}')">
                    <img class="w-full h-full object-contain mix-blend-multiply" src="${p.image}" alt="${p.name}">
                </div>
                <div class="flex flex-col justify-between flex-grow py-unit">
                    <div>
                        <div class="flex justify-between items-start">
                            <h3 class="font-headline-md text-[16px] leading-tight text-on-surface uppercase tracking-tight font-bold cursor-pointer hover:text-primary" onclick="app.showProductDetail('${p.id}')">${p.name}</h3>
                            <span class="font-mono-data text-[11px] ${p.stockStatus === 'IN STOCK' ? 'text-on-primary-fixed-variant bg-primary-fixed' : 'text-error bg-error-container'} px-1.5 py-0.5">
                                ${p.stockStatus}
                            </span>
                        </div>
                        <p class="font-mono-data text-mono-data text-secondary mt-1 line-clamp-1">${p.shortDesc}</p>
                    </div>
                    <div class="flex items-end justify-between mt-stack-sm">
                        <span class="font-headline-md text-headline-md text-primary font-bold">₹${p.price}</span>
                        <div class="flex items-center gap-2">
                            <button onclick="app.toggleCompare('${p.id}')" class="px-2 py-1 border border-outline font-label-caps text-[11px] text-on-surface ${isCompared ? 'bg-primary text-white' : ''}">
                                ${isCompared ? 'COMPARING' : '+ COMPARE'}
                            </button>
                            <button onclick="app.addToCart('${p.id}', 1)" class="bg-secondary-container text-on-secondary-container px-3 py-1.5 font-label-caps text-label-caps active:translate-y-0.5 duration-100 border border-outline-variant hover:bg-primary hover:text-white transition-colors">
                                QUICK ADD
                            </button>
                        </div>
                    </div>
                </div>
            </article>
        `;
    }

    // --- CART STATE MANAGEMENT ---
    addToCart(productId, quantity = 1, showNotice = true) {
        const prod = PRODUCTS_DATA.find(p => p.id === productId);
        if (!prod) return;

        const existing = this.cart.find(item => item.id === productId);
        if (existing) {
            existing.qty += quantity;
        } else {
            this.cart.push({ id: productId, qty: quantity });
        }

        this.saveCart();
        this.updateCartBadge();
        if (showNotice) {
            this.showToast(`Added ${quantity}x ${prod.name} to cart`);
        }
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.saveCart();
        this.updateCartBadge();
        this.renderCartDrawer();
    }

    updateCartQty(productId, qty) {
        const item = this.cart.find(i => i.id === productId);
        if (item) {
            item.qty = Math.max(1, qty);
            this.saveCart();
            this.updateCartBadge();
            this.renderCartDrawer();
        }
    }

    saveCart() {
        localStorage.setItem('electrospec_cart', JSON.stringify(this.cart));
    }

    updateCartBadge() {
        const totalItems = this.cart.reduce((sum, i) => sum + i.qty, 0);
        document.querySelectorAll('.cart-badge-count').forEach(badge => {
            badge.textContent = totalItems;
            badge.style.display = totalItems > 0 ? 'block' : 'none';
        });
    }

    toggleCartDrawer(open) {
        const drawer = document.getElementById('cartDrawer');
        const backdrop = document.getElementById('cartBackdrop');
        if (!drawer || !backdrop) return;

        if (open) {
            this.renderCartDrawer();
            drawer.classList.remove('translate-x-full');
            backdrop.classList.remove('hidden');
        } else {
            drawer.classList.add('translate-x-full');
            backdrop.classList.add('hidden');
        }
    }

    renderCartDrawer() {
        const itemsContainer = document.getElementById('cartItemsContainer');
        const subtotalEl = document.getElementById('cartSubtotal');
        const taxEl = document.getElementById('cartTax');
        const totalEl = document.getElementById('cartTotal');

        if (!itemsContainer) return;

        if (this.cart.length === 0) {
            itemsContainer.innerHTML = `
                <div class="p-8 text-center text-secondary">
                    <span class="material-symbols-outlined text-4xl mb-2">shopping_bag</span>
                    <p class="font-body-md">Your industrial cart is empty.</p>
                </div>
            `;
            if (subtotalEl) subtotalEl.textContent = '₹0';
            if (taxEl) taxEl.textContent = '₹0';
            if (totalEl) totalEl.textContent = '₹0';
            return;
        }

        let subtotal = 0;
        itemsContainer.innerHTML = this.cart.map(item => {
            const prod = PRODUCTS_DATA.find(p => p.id === item.id);
            if (!prod) return '';
            const itemTotal = prod.price * item.qty;
            subtotal += itemTotal;

            return `
                <div class="flex items-center justify-between p-stack-sm bg-white border border-outline-variant">
                    <div class="w-12 h-12 bg-surface-container flex-shrink-0 border border-outline-variant p-1">
                        <img class="w-full h-full object-contain mix-blend-multiply" src="${prod.image}" alt="${prod.name}">
                    </div>
                    <div class="flex-grow px-3">
                        <h4 class="font-body-md font-semibold text-[13px] text-on-surface truncate">${prod.name}</h4>
                        <span class="font-mono-data text-[12px] text-primary">₹${prod.price} x ${item.qty} = ₹${itemTotal}</span>
                    </div>
                    <div class="flex items-center gap-1">
                        <button onclick="app.updateCartQty('${item.id}', ${item.qty - 1})" class="w-6 h-6 border border-outline flex items-center justify-center font-bold">-</button>
                        <span class="font-mono-data text-[12px] px-1">${item.qty}</span>
                        <button onclick="app.updateCartQty('${item.id}', ${item.qty + 1})" class="w-6 h-6 border border-outline flex items-center justify-center font-bold">+</button>
                        <button onclick="app.removeFromCart('${item.id}')" class="ml-2 text-error hover:text-red-700">
                            <span class="material-symbols-outlined text-[18px]">delete</span>
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        const tax = Math.round(subtotal * 0.18); // 18% GST for electronics
        const shipping = subtotal > 1500 ? 0 : 150;
        const total = subtotal + tax + shipping;

        if (subtotalEl) subtotalEl.textContent = `₹${subtotal.toLocaleString()}`;
        if (taxEl) taxEl.textContent = `₹${tax.toLocaleString()}`;
        if (totalEl) totalEl.textContent = `₹${total.toLocaleString()} ${shipping === 0 ? '(Free Shipping)' : '(+₹150 Freight)'}`;
    }

    // --- COMPONENT COMPARISON ENGINE ---
    toggleCompare(productId) {
        const index = this.compareList.findIndex(i => i.id === productId);
        if (index >= 0) {
            this.compareList.splice(index, 1);
            this.showToast('Removed from comparison list');
        } else {
            if (this.compareList.length >= 3) {
                this.showToast('You can compare a maximum of 3 components at once');
                return;
            }
            const prod = PRODUCTS_DATA.find(p => p.id === productId);
            if (prod) {
                this.compareList.push(prod);
                this.showToast(`Added ${prod.name} to comparison matrix`);
            }
        }
        this.updateCompareBadge();
        this.renderCurrentView();
    }

    updateCompareBadge() {
        const badge = document.getElementById('compareBadgeCount');
        if (badge) {
            badge.textContent = this.compareList.length;
            badge.style.display = this.compareList.length > 0 ? 'inline-block' : 'none';
        }
    }

    openCompareModal() {
        if (this.compareList.length === 0) {
            this.showToast('Select components using "+ COMPARE" button to start comparison');
            return;
        }

        const modal = document.getElementById('compareModal');
        const container = document.getElementById('compareTableContainer');
        if (!modal || !container) return;

        // Extract spec keys across selected items
        const allSpecKeys = Array.from(new Set(
            this.compareList.flatMap(p => Object.keys(p.specs))
        ));

        container.innerHTML = `
            <table class="w-full text-left border-collapse font-mono-data text-mono-data">
                <thead>
                    <tr class="bg-surface-container-high border-b border-outline">
                        <th class="p-3 text-on-surface-variant w-1/4">SPECIFICATION</th>
                        ${this.compareList.map(p => `
                            <th class="p-3 text-on-surface border-l border-outline-variant text-center">
                                <img class="w-16 h-16 object-contain mix-blend-multiply mx-auto mb-1" src="${p.image}" alt="${p.name}">
                                <div class="font-bold text-[13px]">${p.name}</div>
                                <div class="text-primary font-bold text-[14px]">₹${p.price}</div>
                                <button onclick="app.toggleCompare('${p.id}'); app.openCompareModal();" class="text-error text-[11px] font-label-caps mt-1 underline">REMOVE</button>
                            </th>
                        `).join('')}
                    </tr>
                </thead>
                <tbody>
                    ${allSpecKeys.map((key, idx) => `
                        <tr class="${idx % 2 === 0 ? 'bg-surface-bright' : 'bg-white'} border-b border-outline-variant">
                            <td class="p-3 font-semibold text-on-surface-variant border-r border-outline-variant">${key}</td>
                            ${this.compareList.map(p => `
                                <td class="p-3 text-center border-r border-outline-variant text-on-surface">
                                    ${p.specs[key] || '-'}
                                </td>
                            `).join('')}
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;

        modal.classList.remove('hidden');
    }

    closeCompareModal() {
        document.getElementById('compareModal')?.classList.add('hidden');
    }

    // --- DATASHEET MODAL ---
    openDatasheetModal(productId) {
        const p = PRODUCTS_DATA.find(item => item.id === productId);
        if (!p) return;

        const modal = document.getElementById('datasheetModal');
        const content = document.getElementById('datasheetContent');
        if (!modal || !content) return;

        content.innerHTML = `
            <div class="border-b-2 border-primary pb-4 mb-4 flex justify-between items-start">
                <div>
                    <h2 class="font-headline-lg text-headline-lg font-bold text-primary">ELECTRO-SPEC TECHNICAL DATASHEET</h2>
                    <p class="font-mono-data text-mono-data text-secondary">DOCUMENT REF: DS-${p.sku}-2026 • REVISION 3.2</p>
                </div>
                <div class="text-right">
                    <span class="font-mono-data text-[12px] bg-primary text-white px-2 py-1">VERIFIED SPEC</span>
                </div>
            </div>

            <div class="grid grid-cols-2 gap-4 mb-6">
                <div>
                    <span class="font-label-caps text-label-caps text-secondary block">COMPONENT</span>
                    <h3 class="font-headline-md text-headline-md font-bold text-on-surface">${p.name}</h3>
                    <p class="font-mono-data text-mono-data text-on-surface-variant mt-1">${p.fullDesc}</p>
                </div>
                <div class="bg-surface-container-low p-3 border border-outline-variant">
                    <span class="font-label-caps text-label-caps text-secondary block mb-1">ELECTRICAL PARAMETERS</span>
                    <ul class="font-mono-data text-[12px] space-y-1">
                        <li>• Operating Voltage: ${p.specs['Operating Voltage'] || 'Standard'}</li>
                        <li>• Clock Frequency: ${p.specs['Clock Speed'] || 'N/A'}</li>
                        <li>• Microcontroller: ${p.specs['Microcontroller'] || 'Standard IC'}</li>
                    </ul>
                </div>
            </div>

            <h4 class="font-headline-md text-[16px] text-on-surface mb-2 font-bold">FULL SPECIFICATION METRICS</h4>
            <table class="w-full text-left border-collapse border border-outline mb-6 font-mono-data text-[12px]">
                <tbody>
                    ${Object.entries(p.specs).map(([k, v]) => `
                        <tr class="border-b border-outline-variant">
                            <td class="p-2 font-bold bg-surface-container-high border-r border-outline-variant w-1/3">${k}</td>
                            <td class="p-2">${v}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>

            <div class="text-center pt-4 border-t border-outline-variant">
                <button onclick="window.print()" class="px-4 py-2 bg-primary text-white font-label-caps text-label-caps flex items-center gap-2 mx-auto">
                    <span class="material-symbols-outlined text-[16px]">print</span> PRINT TECHNICAL DATASHEET
                </button>
            </div>
        `;

        modal.classList.remove('hidden');
    }

    closeDatasheetModal() {
        document.getElementById('datasheetModal')?.classList.add('hidden');
    }

    // --- REQUEST FOR QUOTE (RFQ) & CHECKOUT ---
    openRfqModal() {
        document.getElementById('rfqModal')?.classList.remove('hidden');
    }
    closeRfqModal() {
        document.getElementById('rfqModal')?.classList.add('hidden');
    }
    handleRfqSubmit(e) {
        e.preventDefault();
        this.closeRfqModal();
        this.showToast('RFQ submitted! Our sales engineering team will send a custom quote within 2 hours.');
    }

    openCheckoutModal() {
        if (this.cart.length === 0) {
            this.showToast('Your cart is empty');
            return;
        }
        this.toggleCartDrawer(false);
        document.getElementById('checkoutModal')?.classList.remove('hidden');
    }
    closeCheckoutModal() {
        document.getElementById('checkoutModal')?.classList.add('hidden');
    }
    handleCheckoutSubmit(e) {
        e.preventDefault();
        this.cart = [];
        this.saveCart();
        this.updateCartBadge();
        this.closeCheckoutModal();
        this.showToast('Order confirmed! Order #ORD-2026-9041 has been dispatched for express freight delivery.');
        this.navigateTo('account');
    }

    // --- ADMIN PORTAL LOGIC ---
    renderAdminDashboardView() {
        const totalCount = PRODUCTS_DATA.length;
        const lowStockCount = PRODUCTS_DATA.filter(p => p.stockCount > 0 && p.stockCount <= 150).length;
        const outOfStockCount = PRODUCTS_DATA.filter(p => p.stockCount === 0).length;
        const totalValue = PRODUCTS_DATA.reduce((sum, p) => sum + (p.price * (p.stockCount || 1)), 0);

        const statTotalEl = document.getElementById('adminStatTotal');
        const statLowStockEl = document.getElementById('adminStatLowStock');
        const statOutOfStockEl = document.getElementById('adminStatOutOfStock');
        const statValueEl = document.getElementById('adminStatValue');

        if (statTotalEl) statTotalEl.textContent = totalCount;
        if (statLowStockEl) statLowStockEl.textContent = lowStockCount < 10 ? `0${lowStockCount}` : lowStockCount;
        if (statOutOfStockEl) statOutOfStockEl.textContent = outOfStockCount < 10 ? `0${outOfStockCount}` : outOfStockCount;
        if (statValueEl) statValueEl.textContent = `₹${(totalValue / 100000).toFixed(1)}L`;

        this.renderAdminInventoryTable(PRODUCTS_DATA);
    }

    renderAdminInventoryTable(items) {
        const tbody = document.getElementById('adminInventoryTableBody');
        if (!tbody) return;

        tbody.innerHTML = items.map(p => {
            let stockDotClass = 'bg-green-600';
            let stockTextClass = 'text-green-700';
            if (p.stockCount === 0) {
                stockDotClass = 'bg-error';
                stockTextClass = 'text-error';
            } else if (p.stockCount <= 150) {
                stockDotClass = 'bg-amber-500';
                stockTextClass = 'text-amber-700';
            }

            return `
                <tr class="hover:bg-surface-bright transition-colors group border-b border-outline-variant/30">
                    <td class="p-3">
                        <div class="w-10 h-10 bg-surface-container-high border border-outline-variant overflow-hidden p-0.5">
                            <img class="w-full h-full object-contain mix-blend-multiply" src="${p.image}" alt="${p.name}">
                        </div>
                    </td>
                    <td class="p-3">
                        <div class="font-bold text-on-surface hover:text-primary cursor-pointer" onclick="app.showProductDetail('${p.id}')">${p.name}</div>
                        <div class="text-[10px] text-on-surface-variant font-mono-data">${p.brand}</div>
                    </td>
                    <td class="p-3">
                        <span class="bg-secondary-container/50 px-2 py-0.5 rounded text-[11px]">${p.sku}</span>
                    </td>
                    <td class="p-3">
                        <span class="text-secondary font-label-caps text-[11px]">${p.category}</span>
                    </td>
                    <td class="p-3">
                        <div class="flex items-center gap-1.5">
                            <div class="w-2 h-2 rounded-full ${stockDotClass}"></div>
                            <span>${p.stockCount.toLocaleString()}</span>
                            <span class="text-[10px] uppercase font-bold ${stockTextClass} ml-1">${p.stockStatus}</span>
                        </div>
                    </td>
                    <td class="p-3 font-bold text-primary">
                        ₹${p.price}
                    </td>
                    <td class="p-3 text-right">
                        <div class="flex justify-end gap-1">
                            <button onclick="app.openAddProductForm('${p.id}')" title="Edit Component" class="p-1 hover:bg-surface-container-high rounded text-on-surface-variant hover:text-primary">
                                <span class="material-symbols-outlined text-[18px]">edit</span>
                            </button>
                            <button onclick="app.deleteAdminProduct('${p.id}')" title="Delete Component" class="p-1 hover:bg-error-container rounded text-on-surface-variant hover:text-error">
                                <span class="material-symbols-outlined text-[18px]">delete</span>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    }

    filterAdminInventory() {
        const query = document.getElementById('adminTableSearch')?.value.toLowerCase().trim() || '';
        const filtered = PRODUCTS_DATA.filter(p => 
            p.name.toLowerCase().includes(query) ||
            p.sku.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query) ||
            p.brand.toLowerCase().includes(query)
        );
        this.renderAdminInventoryTable(filtered);
    }

    openAddProductForm(productId = null) {
        this.selectedProductId = productId;
        this.navigateTo('adminAddProduct');
    }

    renderAdminAddProductView() {
        const editingId = this.selectedProductId;
        const prod = editingId ? PRODUCTS_DATA.find(p => p.id === editingId) : null;

        const titleEl = document.getElementById('adminFormTitle');
        if (titleEl) titleEl.textContent = prod ? `EDIT: ${prod.name.toUpperCase()}` : 'ADD NEW PRODUCT';

        document.getElementById('adminEditingProdId').value = prod ? prod.id : '';
        document.getElementById('adminInputName').value = prod ? prod.name : '';
        document.getElementById('adminInputSku').value = prod ? prod.sku : '';
        document.getElementById('adminInputCategory').value = prod ? prod.category : 'BOARDS';
        document.getElementById('adminInputShortDesc').value = prod ? prod.shortDesc : '';
        document.getElementById('adminInputFullDesc').value = prod ? prod.fullDesc : '';
        document.getElementById('adminInputPrice').value = prod ? prod.price : '';
        document.getElementById('adminInputStockCount').value = prod ? prod.stockCount : 50;

        const statusBadge = document.getElementById('adminStatusBadge');
        if (statusBadge) statusBadge.textContent = prod ? 'PUBLISHED' : 'DRAFT';

        // Render technical specs rows
        const specsTbody = document.getElementById('adminSpecsTableBody');
        if (specsTbody) {
            specsTbody.innerHTML = '';
            const specsObj = prod && prod.specs ? prod.specs : {
                "Operating Voltage": "3.3V - 5.0V DC",
                "I/O Pin Count": "38-pin Header",
                "Connectivity": "Wi-Fi 802.11 b/g/n, Bluetooth 4.2",
                "Processor": "Xtensa® Single-Core 32-bit LX7"
            };

            Object.entries(specsObj).forEach(([k, v]) => {
                this.addAdminSpecRow(k, v);
            });
        }

        // Render Media preview
        const previewContainer = document.getElementById('adminImgPreviewContainer');
        if (previewContainer) {
            const imgUrl = prod ? prod.image : 'https://lh3.googleusercontent.com/aida-public/AB6AXuCO3h-8fV4WhiV02YjOu9g5dPc3309awnW6estOsKsd4U8ywxOCGR6qSySsF7vArfbQJR_NqjC7ZHKpbjqvFGKndbroLBduj-P4jxeqZWm7-YAnLfpsKVVI_v0VEeLCLndI_3dxt0gfdT51GFJurn7paulMBiqJQMA1vqvZBvRpKpCvMZOvwwL1aNeea-B8T7jum-l-NNBts1zCUrE3X66Py91AeUob5XUOKGWvsGCNz0n91GDG2qKsYYZRkuU1fpQJCE4li8Wy9dif';
            previewContainer.innerHTML = `
                <div class="aspect-square bg-surface-variant border border-outline-variant relative group overflow-hidden">
                    <img class="w-full h-full object-contain mix-blend-multiply" src="${imgUrl}" alt="Media">
                    <div class="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span class="material-symbols-outlined text-white text-sm cursor-pointer" onclick="this.parentElement.parentElement.remove()">delete</span>
                    </div>
                </div>
            `;
        }
    }

    addAdminSpecRow(key = '', val = '') {
        const specsTbody = document.getElementById('adminSpecsTableBody');
        if (!specsTbody) return;

        const tr = document.createElement('tr');
        tr.className = 'border-b border-outline-variant/30';
        tr.innerHTML = `
            <td class="p-2 font-mono-data text-mono-data text-on-surface-variant">
                <input type="text" value="${key}" placeholder="Parameter Name" class="w-full bg-transparent border-b border-dashed border-outline-variant focus:border-primary outline-none text-[13px]">
            </td>
            <td class="p-2">
                <input type="text" value="${val}" placeholder="Rating / Value" class="w-full bg-transparent border-b border-dashed border-outline-variant focus:border-primary outline-none text-[13px]">
            </td>
            <td class="p-2 text-center">
                <span onclick="this.closest('tr').remove()" class="material-symbols-outlined text-sm text-outline cursor-pointer hover:text-error">close</span>
            </td>
        `;
        specsTbody.appendChild(tr);
    }

    handleAdminImgUpload(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            const previewContainer = document.getElementById('adminImgPreviewContainer');
            if (previewContainer) {
                const div = document.createElement('div');
                div.className = 'aspect-square bg-surface-variant border border-outline-variant relative group overflow-hidden';
                div.innerHTML = `
                    <img class="w-full h-full object-contain" src="${e.target.result}" alt="Upload">
                    <div class="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span class="material-symbols-outlined text-white text-sm cursor-pointer" onclick="this.parentElement.parentElement.remove()">delete</span>
                    </div>
                `;
                previewContainer.appendChild(div);
            }
        };
        reader.readAsDataURL(file);
    }

    saveAdminProductDraft() {
        this.showToast('Product specifications saved as Draft');
        this.navigateTo('adminDashboard');
    }

    publishAdminProduct() {
        const editingId = document.getElementById('adminEditingProdId').value;
        const name = document.getElementById('adminInputName').value.trim() || 'New Component';
        const sku = document.getElementById('adminInputSku').value.trim() || `ES-PWR-${Math.floor(Math.random()*1000)}`;
        const category = document.getElementById('adminInputCategory').value;
        const shortDesc = document.getElementById('adminInputShortDesc').value.trim() || 'High-performance component module';
        const fullDesc = document.getElementById('adminInputFullDesc').value.trim() || name;
        const price = parseFloat(document.getElementById('adminInputPrice').value) || 299;
        const stockCount = parseInt(document.getElementById('adminInputStockCount').value) || 100;

        // Collect specs table
        const specs = {};
        const specRows = document.querySelectorAll('#adminSpecsTableBody tr');
        specRows.forEach(tr => {
            const inputs = tr.querySelectorAll('input');
            if (inputs.length >= 2 && inputs[0].value.trim()) {
                specs[inputs[0].value.trim()] = inputs[1].value.trim();
            }
        });

        // Collect image
        const imgEl = document.querySelector('#adminImgPreviewContainer img');
        const image = imgEl ? imgEl.src : 'https://lh3.googleusercontent.com/aida-public/AB6AXuCO3h-8fV4WhiV02YjOu9g5dPc3309awnW6estOsKsd4U8ywxOCGR6qSySsF7vArfbQJR_NqjC7ZHKpbjqvFGKndbroLBduj-P4jxeqZWm7-YAnLfpsKVVI_v0VEeLCLndI_3dxt0gfdT51GFJurn7paulMBiqJQMA1vqvZBvRpKpCvMZOvwwL1aNeea-B8T7jum-l-NNBts1zCUrE3X66Py91AeUob5XUOKGWvsGCNz0n91GDG2qKsYYZRkuU1fpQJCE4li8Wy9dif';

        if (editingId) {
            const existing = PRODUCTS_DATA.find(p => p.id === editingId);
            if (existing) {
                existing.name = name;
                existing.sku = sku;
                existing.category = category;
                existing.shortDesc = shortDesc;
                existing.fullDesc = fullDesc;
                existing.price = price;
                existing.stockCount = stockCount;
                existing.stockStatus = stockCount > 0 ? (stockCount <= 150 ? 'LOW STOCK' : 'IN STOCK') : 'OUT OF STOCK';
                existing.specs = specs;
                existing.image = image;
            }
            this.showToast(`Updated component "${name}" in catalog!`);
        } else {
            const newProd = {
                id: `PROD-${Date.now()}`,
                name: name,
                sku: sku,
                category: category,
                brand: sku.split('-')[0] || 'GENERIC',
                price: price,
                oldPrice: Math.round(price * 1.15),
                stockStatus: stockCount > 0 ? (stockCount <= 150 ? 'LOW STOCK' : 'IN STOCK') : 'OUT OF STOCK',
                stockCount: stockCount,
                rating: 5.0,
                reviewsCount: 1,
                image: image,
                thumbnails: [image],
                shortDesc: shortDesc,
                fullDesc: fullDesc,
                specs: Object.keys(specs).length > 0 ? specs : { "Operating Voltage": "5V DC" },
                pinout: [],
                datasheetUrl: "#"
            };
            PRODUCTS_DATA.unshift(newProd);
            this.showToast(`Published new component "${name}" to catalog!`);
        }

        this.selectedProductId = null;
        this.navigateTo('adminDashboard');
    }

    deleteAdminProduct(productId) {
        const index = PRODUCTS_DATA.findIndex(p => p.id === productId);
        if (index >= 0) {
            const removed = PRODUCTS_DATA.splice(index, 1)[0];
            this.showToast(`Deleted "${removed.name}" from inventory`);
            this.renderAdminDashboardView();
        }
    }

    // --- TOAST NOTIFICATIONS ---
    showToast(message) {
        const toast = document.getElementById('toastNotification');
        const msgEl = document.getElementById('toastMessage');
        if (!toast || !msgEl) return;

        msgEl.textContent = message;
        toast.classList.remove('translate-y-20', 'opacity-0');
        toast.classList.add('translate-y-0', 'opacity-100');

        setTimeout(() => {
            toast.classList.remove('translate-y-0', 'opacity-100');
            toast.classList.add('translate-y-20', 'opacity-0');
        }, 3500);
    }
}

// Global instance
const app = new ElectroSpecApp();

