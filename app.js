// ========================================
// CONFIGURACIÓN Y CONSTANTES
// ========================================

const CONFIG = {
    ADMIN_PASSWORD_HASH: 'e99a18c428cb38d5f260853678922e03', // MD5 de "admin123"
    MAX_LOGIN_ATTEMPTS: 3,
    SESSION_DURATION: 3600000, // 1 hora
    STORAGE_KEY: 'menuData',
    AUTH_KEY: 'authToken',
    THEME_KEY: 'theme',
    LANG_KEY: 'language'
};

// ========================================
// TRADUCCIONES (i18n)
// ========================================

const translations = {
    es: {
        nav: {
            breakfast: 'Desayuno',
            lunch: 'Almuerzo',
            dinner: 'Cena',
            bar: 'Bar & Bebidas'
        },
        sections: {
            breakfast: 'Desayuno',
            lunch: 'Almuerzo',
            dinner: 'Cena',
            bar: 'Bar & Bebidas'
        },
        admin: {
            title: 'Panel de Administración',
            restaurant_info: 'Información del Restaurante',
            name: 'Nombre',
            tagline: 'Eslogan',
            menu_editor: 'Editor de Menú',
            category: 'Categoría',
            item_name: 'Nombre del Plato',
            price: 'Precio',
            description: 'Descripción',
            image: 'Imagen',
            tags: 'Etiquetas',
            current_items: 'Platos Actuales',
            export_import: 'Exportar/Importar'
        },
        actions: {
            add: 'Agregar',
            edit: 'Editar',
            delete: 'Eliminar',
            save: 'Guardar',
            cancel: 'Cancelar',
            export: '📥 Exportar Datos',
            import: '📤 Importar Datos'
        },
        messages: {
            item_added: 'Plato agregado correctamente',
            item_updated: 'Plato actualizado correctamente',
            item_deleted: 'Plato eliminado',
            info_updated: 'Información actualizada',
            confirm_delete: '¿Estás seguro de eliminar este plato?',
            fill_required: 'Por favor completa los campos requeridos',
            auth_failed: 'Contraseña incorrecta',
            session_expired: 'Sesión expirada',
            export_success: 'Datos exportados correctamente',
            import_success: 'Datos importados correctamente',
            import_error: 'Error al importar datos'
        },
        footer: {
            text: 'Los precios incluyen IVA • Alérgenos disponibles bajo petición'
        }
    },
    en: {
        nav: {
            breakfast: 'Breakfast',
            lunch: 'Lunch',
            dinner: 'Dinner',
            bar: 'Bar & Drinks'
        },
        sections: {
            breakfast: 'Breakfast',
            lunch: 'Lunch',
            dinner: 'Dinner',
            bar: 'Bar & Drinks'
        },
        admin: {
            title: 'Admin Panel',
            restaurant_info: 'Restaurant Information',
            name: 'Name',
            tagline: 'Tagline',
            menu_editor: 'Menu Editor',
            category: 'Category',
            item_name: 'Dish Name',
            price: 'Price',
            description: 'Description',
            image: 'Image',
            tags: 'Tags',
            current_items: 'Current Items',
            export_import: 'Export/Import'
        },
        actions: {
            add: 'Add',
            edit: 'Edit',
            delete: 'Delete',
            save: 'Save',
            cancel: 'Cancel',
            export: '📥 Export Data',
            import: '📤 Import Data'
        },
        messages: {
            item_added: 'Item added successfully',
            item_updated: 'Item updated successfully',
            item_deleted: 'Item deleted',
            info_updated: 'Information updated',
            confirm_delete: 'Are you sure you want to delete this item?',
            fill_required: 'Please fill in required fields',
            auth_failed: 'Incorrect password',
            session_expired: 'Session expired',
            export_success: 'Data exported successfully',
            import_success: 'Data imported successfully',
            import_error: 'Error importing data'
        },
        footer: {
            text: 'Prices include VAT • Allergens available upon request'
        }
    }
};

// ========================================
// DATOS INICIALES DEL MENÚ
// ========================================

const defaultMenuData = {
    restaurantName: "Menú Digital",
    restaurantTagline: "Restaurante Profesional",
    desayuno: {
        "Desayunos Continentales": [
            {
                id: generateId(),
                name: "Desayuno Continental Clásico",
                price: "€12",
                description: "Croissant recién horneado, pan variado, mantequilla, mermeladas artesanales, café o té",
                image: "",
                tags: []
            },
            {
                id: generateId(),
                name: "Desayuno Saludable",
                price: "€14",
                description: "Bowl de yogur griego, granola casera, frutas de temporada, miel, zumo natural",
                image: "",
                tags: ["Vegetariano"]
            }
        ],
        "Desayunos Calientes": [
            {
                id: generateId(),
                name: "Huevos Benedict",
                price: "€15",
                description: "Huevos escalfados sobre English muffin, jamón serrano, salsa holandesa, papas rostizadas",
                image: "",
                tags: []
            }
        ]
    },
    almuerzo: {
        "Entrantes": [
            {
                id: generateId(),
                name: "Carpaccio de Res",
                price: "€16",
                description: "Láminas finas de res, rúcula, parmesano, alcaparras, aceite de trufa",
                image: "",
                tags: []
            }
        ],
        "Platos Principales": [
            {
                id: generateId(),
                name: "Salmón a la Parrilla",
                price: "€24",
                description: "Filete de salmón noruego, puré de coliflor, espárragos verdes, salsa de limón y eneldo",
                image: "",
                tags: []
            }
        ]
    },
    cena: {
        "Entrantes": [
            {
                id: generateId(),
                name: "Tartar de Atún",
                price: "€18",
                description: "Atún rojo, aguacate, mango, sésamo, vinagreta de soja y jengibre",
                image: "",
                tags: []
            }
        ],
        "Platos Principales": [
            {
                id: generateId(),
                name: "Filete de Res Angus",
                price: "€32",
                description: "250g corte premium, papas gratinadas, verduras asadas, salsa de pimienta verde",
                image: "",
                tags: []
            }
        ],
        "Postres": [
            {
                id: generateId(),
                name: "Tarta de Chocolate Fondant",
                price: "€10",
                description: "Centro líquido de chocolate, helado de vainilla, frutos rojos",
                image: "",
                tags: []
            }
        ]
    },
    bar: {
        "Cócteles de Autor": [
            {
                id: generateId(),
                name: "Signature Martini",
                price: "€14",
                description: "Gin premium, vermut seco, twist de limón, aceituna verde",
                image: "",
                tags: []
            }
        ],
        "Vinos Tintos": [
            {
                id: generateId(),
                name: "Rioja Reserva",
                price: "€7 / €28",
                description: "",
                image: "",
                tags: []
            }
        ]
    }
};

// ========================================
// ESTADO GLOBAL
// ========================================

let menuData = {};
let currentEditingItem = null;
let currentAdminSection = 'desayuno';
let isAuthenticated = false;
let loginAttempts = 0;

// ========================================
// UTILIDADES
// ========================================

function generateId() {
    return 'item_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

function simpleHash(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    return Math.abs(hash).toString(16);
}

// ========================================
// CLASE: Toast (Notificaciones)
// ========================================

class Toast {
    static show(message, type = 'success') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        const icon = {
            success: '✓',
            error: '✕',
            warning: '⚠',
            info: 'ℹ'
        }[type] || 'ℹ';
        
        toast.innerHTML = `
            <span class="toast-icon">${icon}</span>
            <span class="toast-message">${message}</span>
        `;
        
        container.appendChild(toast);
        
        setTimeout(() => toast.classList.add('show'), 10);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
}

// ========================================
// CLASE: Modal (Diálogos)
// ========================================

class Modal {
    static confirm(message, onConfirm) {
        const container = document.getElementById('modal-container');
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-card">
                <h3>Confirmar acción</h3>
                <p>${message}</p>
                <div class="modal-actions">
                    <button class="btn btn-secondary cancel-btn">Cancelar</button>
                    <button class="btn btn-danger confirm-btn">Confirmar</button>
                </div>
            </div>
        `;
        
        container.appendChild(modal);
        
        modal.querySelector('.cancel-btn').onclick = () => modal.remove();
        modal.querySelector('.confirm-btn').onclick = () => {
            onConfirm();
            modal.remove();
        };
        
        modal.onclick = (e) => {
            if (e.target === modal) modal.remove();
        };
    }
}

// ========================================
// CLASE: I18n (Internacionalización)
// ========================================

class I18n {
    static currentLang = localStorage.getItem(CONFIG.LANG_KEY) || 'es';
    
    static t(key) {
        const keys = key.split('.');
        let value = translations[this.currentLang];
        
        for (const k of keys) {
            value = value?.[k];
            if (!value) return key;
        }
        
        return value;
    }
    
    static setLanguage(lang) {
        this.currentLang = lang;
        localStorage.setItem(CONFIG.LANG_KEY, lang);
        this.updateDOM();
        Toast.show(`Language changed to ${lang.toUpperCase()}`, 'info');
    }
    
    static toggleLanguage() {
        const newLang = this.currentLang === 'es' ? 'en' : 'es';
        this.setLanguage(newLang);
        document.getElementById('lang-icon').textContent = newLang === 'es' ? '🇪🇸' : '🇬🇧';
    }
    
    static updateDOM() {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            el.textContent = this.t(key);
        });
        
        // Re-render menu
        MenuRenderer.renderAll();
    }
}

// ========================================
// CLASE: ThemeManager (Temas)
// ========================================

class ThemeManager {
    static init() {
        const saved = localStorage.getItem(CONFIG.THEME_KEY) || 'light';
        document.documentElement.setAttribute('data-theme', saved);
        this.updateIcon();
    }
    
    static toggle() {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        
        document.documentElement.style.transition = 'background-color 0.3s, color 0.3s';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem(CONFIG.THEME_KEY, next);
        
        this.updateIcon();
        Toast.show(`Tema ${next === 'dark' ? 'oscuro' : 'claro'} activado`, 'info');
    }
    
    static updateIcon() {
        const theme = document.documentElement.getAttribute('data-theme');
        document.querySelector('.theme-icon').textContent = theme === 'dark' ? '☀️' : '🌙';
    }
}

// ========================================
// CLASE: StorageManager (Almacenamiento)
// ========================================

class StorageManager {
    static load() {
        const saved = localStorage.getItem(CONFIG.STORAGE_KEY);
        return saved ? JSON.parse(saved) : defaultMenuData;
    }
    
    static save(data) {
        localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(data));
    }
    
    static clear() {
        localStorage.removeItem(CONFIG.STORAGE_KEY);
    }
}

// ========================================
// CLASE: AuthManager (Autenticación)
// ========================================

class AuthManager {
    static authenticate() {
        if (loginAttempts >= CONFIG.MAX_LOGIN_ATTEMPTS) {
            Toast.show('Demasiados intentos fallidos. Espera 5 minutos.', 'error');
            return false;
        }
        
        const password = prompt('Ingresa la contraseña de administrador:');
        
        if (password === null) return false;
        
        const hash = simpleHash(password);
        
        if (hash === CONFIG.ADMIN_PASSWORD_HASH) {
            isAuthenticated = true;
            loginAttempts = 0;
            
            localStorage.setItem(CONFIG.AUTH_KEY, Date.now());
            
            setTimeout(() => {
                isAuthenticated = false;
                Toast.show(I18n.t('messages.session_expired'), 'warning');
            }, CONFIG.SESSION_DURATION);
            
            return true;
        } else {
            loginAttempts++;
            Toast.show(I18n.t('messages.auth_failed'), 'error');
            return false;
        }
    }
    
    static checkSession() {
        const authTime = localStorage.getItem(CONFIG.AUTH_KEY);
        if (!authTime) return false;
        
        const elapsed = Date.now() - parseInt(authTime);
        if (elapsed < CONFIG.SESSION_DURATION) {
            isAuthenticated = true;
            return true;
        }
        
        return false;
    }
}

// ========================================
// CLASE: MenuRenderer (Renderizado)
// ========================================

class MenuRenderer {
    static renderAll() {
        ['desayuno', 'almuerzo', 'cena', 'bar'].forEach(section => {
            this.renderSection(section);
        });
        FilterManager.updateChips();
    }
    
    static renderSection(section) {
        const container = document.getElementById(`${section}-content`);
        if (!container) return;
        
        container.innerHTML = '';
        
        const categories = menuData[section];
        if (!categories) return;
        
        for (const [categoryName, items] of Object.entries(categories)) {
            const categoryDiv = document.createElement('div');
            categoryDiv.className = 'category';
            
            const categoryTitle = document.createElement('h3');
            categoryTitle.className = 'category-title';
            categoryTitle.textContent = categoryName;
            categoryDiv.appendChild(categoryTitle);
            
            items.forEach(item => {
                const itemDiv = this.createItemElement(item);
                categoryDiv.appendChild(itemDiv);
            });
            
            container.appendChild(categoryDiv);
        }
    }
    
    static createItemElement(item) {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'menu-item';
        itemDiv.dataset.id = item.id;
        itemDiv.dataset.tags = (item.tags || []).join(',').toLowerCase();
        
        let html = '';
        
        if (item.image) {
            html += `<img src="${item.image}" alt="${item.name}" class="menu-item__image" loading="lazy">`;
        }
        
        html += `
            <div class="menu-item__content">
                <div class="item-header">
                    <span class="item-name">${item.name}</span>
                    <span class="item-price">${item.price}</span>
                </div>
                ${item.description ? `<p class="item-description">${item.description}</p>` : ''}
                ${item.tags && item.tags.length > 0 ? `
                    <div class="item-tags">
                        ${item.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                ` : ''}
            </div>
        `;
        
        itemDiv.innerHTML = html;
        return itemDiv;
    }
}

// ========================================
// CLASE: NavigationManager (Navegación)
// ========================================

class NavigationManager {
    static init() {
        const navButtons = document.querySelectorAll('.nav-btn');
        const sections = document.querySelectorAll('.section');
        
        navButtons.forEach(button => {
            button.addEventListener('click', () => {
                const targetSection = button.getAttribute('data-section');
                
                navButtons.forEach(btn => btn.classList.remove('active'));
                sections.forEach(section => section.classList.remove('active'));
                
                button.classList.add('active');
                document.getElementById(targetSection).classList.add('active');
                
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        });
    }
}

// ========================================
// CLASE: SearchManager (Búsqueda)
// ========================================

class SearchManager {
    static search(query) {
        const searchTerm = query.toLowerCase().trim();
        const items = document.querySelectorAll('.menu-item');
        
        items.forEach(item => {
            const name = item.querySelector('.item-name').textContent.toLowerCase();
            const desc = item.querySelector('.item-description')?.textContent.toLowerCase() || '';
            
            if (name.includes(searchTerm) || desc.includes(searchTerm)) {
                item.classList.remove('hidden');
            } else {
                item.classList.add('hidden');
            }
        });
    }
}

// ========================================
// CLASE: FilterManager (Filtros)
// ========================================

class FilterManager {
    static activeFilters = new Set();
    
    static updateChips() {
        const container = document.getElementById('filter-chips');
        const allTags = new Set();
        
        // Recolectar todas las etiquetas únicas
        Object.values(menuData).forEach(categories => {
            Object.values(categories).forEach(items => {
                items.forEach(item => {
                    if (item.tags) {
                        item.tags.forEach(tag => allTags.add(tag));
                    }
                });
            });
        });
        
        container.innerHTML = '';
        
        allTags.forEach(tag => {
            const chip = document.createElement('button');
            chip.className = 'filter-chip';
            chip.textContent = tag;
            chip.onclick = () => this.toggle(tag);
            
            if (this.activeFilters.has(tag)) {
                chip.classList.add('active');
            }
            
            container.appendChild(chip);
        });
    }
    
    static toggle(filter) {
        if (this.activeFilters.has(filter)) {
            this.activeFilters.delete(filter);
        } else {
            this.activeFilters.add(filter);
        }
        
        this.apply();
        this.updateChips();
    }
    
    static apply() {
        const items = document.querySelectorAll('.menu-item');
        
        items.forEach(item => {
            const itemTags = (item.dataset.tags || '').split(',').filter(t => t);
            
            if (this.activeFilters.size === 0) {
                item.classList.remove('hidden');
                return;
            }
            
            const matches = Array.from(this.activeFilters)
                .every(filter => itemTags.includes(filter.toLowerCase()));
            
            if (matches) {
                item.classList.remove('hidden');
            } else {
                item.classList.add('hidden');
            }
        });
    }
}

// ========================================
// CLASE: ImageUploader (Subida de Imágenes)
// ========================================

class ImageUploader {
    static async preview(input) {
        const file = input.files[0];
        if (!file) return;
        
        const preview = document.getElementById('image-preview');
        
        try {
            const dataUrl = await this.resize(file);
            preview.innerHTML = `<img src="${dataUrl}" alt="Preview">`;
        } catch (error) {
            Toast.show('Error al procesar la imagen', 'error');
        }
    }
    
    static resize(file, maxWidth = 800) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            
            reader.onload = (e) => {
                const img = new Image();
                
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');
                    
                    const scale = maxWidth / img.width;
                    canvas.width = maxWidth;
                    canvas.height = img.height * scale;
                    
                    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                    resolve(canvas.toDataURL('image/jpeg', 0.8));
                };
                
                img.onerror = reject;
                img.src = e.target.result;
            };
            
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }
}

// ========================================
// CLASE: AdminPanel (Panel de Administración)
// ========================================

class AdminPanel {
    static toggle() {
        const panel = document.getElementById('adminPanel');
        
        if (!panel.classList.contains('open')) {
            if (!isAuthenticated && !AuthManager.checkSession()) {
                if (!AuthManager.authenticate()) {
                    return;
                }
            }
        }
        
        panel.classList.toggle('open');
        
        if (panel.classList.contains('open')) {
            this.loadForm();
        }
    }
    
    static loadForm() {
        document.getElementById('edit-restaurant-name').value = menuData.restaurantName;
        document.getElementById('edit-restaurant-tagline').value = menuData.restaurantTagline;
        this.updateCurrentItems();
    }
    
    static updateRestaurantInfo() {
        menuData.restaurantName = document.getElementById('edit-restaurant-name').value;
        menuData.restaurantTagline = document.getElementById('edit-restaurant-tagline').value;
        
        document.getElementById('restaurant-name').textContent = menuData.restaurantName;
        document.getElementById('restaurant-tagline').textContent = menuData.restaurantTagline;
        
        StorageManager.save(menuData);
        Toast.show(I18n.t('messages.info_updated'), 'success');
    }
    
    static selectSection(section) {
        currentAdminSection = section;
        
        document.querySelectorAll('[data-admin-section]').forEach(btn => {
            btn.classList.remove('active');
        });
        
        document.querySelector(`[data-admin-section="${section}"]`).classList.add('active');
        
        this.updateCurrentItems();
    }
    
    static updateCurrentItems() {
        const container = document.getElementById('current-items');
        container.innerHTML = '';
        
        const categories = menuData[currentAdminSection];
        
        for (const [categoryName, items] of Object.entries(categories)) {
            const categoryHeader = document.createElement('div');
            categoryHeader.style.cssText = 'margin-top: 1rem; margin-bottom: 0.5rem; font-weight: 600; font-size: 0.9rem;';
            categoryHeader.textContent = categoryName;
            container.appendChild(categoryHeader);
            
            items.forEach((item, index) => {
                const itemDiv = document.createElement('div');
                itemDiv.className = 'admin-item';
                itemDiv.innerHTML = `
                    <div class="admin-item-header">
                        <span>${item.name}</span>
                        <span style="color: var(--accent-color); font-family: var(--font-display);">${item.price}</span>
                    </div>
                    <div class="admin-item-actions">
                        <button class="btn btn-secondary btn-sm" onclick="AdminPanel.editItem('${categoryName}', ${index})">
                            Editar
                        </button>
                        <button class="btn btn-danger btn-sm" onclick="AdminPanel.deleteItem('${categoryName}', ${index})">
                            Eliminar
                        </button>
                    </div>
                `;
                container.appendChild(itemDiv);
            });
        }
    }
    
    static saveItem() {
        const category = document.getElementById('edit-category').value.trim();
        const name = document.getElementById('edit-item-name').value.trim();
        const price = document.getElementById('edit-item-price').value.trim();
        const description = document.getElementById('edit-item-description').value.trim();
        const tagsInput = document.getElementById('edit-item-tags').value.trim();
        const tags = tagsInput ? tagsInput.split(',').map(t => t.trim()).filter(t => t) : [];
        
        const imageInput = document.getElementById('edit-item-image');
        const imagePreview = document.querySelector('#image-preview img');
        const image = imagePreview ? imagePreview.src : '';
        
        if (!category || !name || !price) {
            Toast.show(I18n.t('messages.fill_required'), 'warning');
            return;
        }
        
        const item = {
            id: currentEditingItem ? currentEditingItem.id : generateId(),
            name,
            price,
            description,
            image,
            tags
        };
        
        if (!menuData[currentAdminSection][category]) {
            menuData[currentAdminSection][category] = [];
        }
        
        if (currentEditingItem) {
            // Update existing item
            const categoryItems = menuData[currentAdminSection][currentEditingItem.category];
            const index = categoryItems.findIndex(i => i.id === currentEditingItem.id);
            categoryItems[index] = item;
            Toast.show(I18n.t('messages.item_updated'), 'success');
        } else {
            // Add new item
            menuData[currentAdminSection][category].push(item);
            Toast.show(I18n.t('messages.item_added'), 'success');
        }
        
        StorageManager.save(menuData);
        MenuRenderer.renderSection(currentAdminSection);
        this.updateCurrentItems();
        this.resetForm();
    }
    
    static editItem(category, index) {
        const item = menuData[currentAdminSection][category][index];
        currentEditingItem = { ...item, category };
        
        document.getElementById('edit-category').value = category;
        document.getElementById('edit-item-name').value = item.name;
        document.getElementById('edit-item-price').value = item.price;
        document.getElementById('edit-item-description').value = item.description || '';
        document.getElementById('edit-item-tags').value = (item.tags || []).join(', ');
        
        if (item.image) {
            document.getElementById('image-preview').innerHTML = `<img src="${item.image}" alt="Preview">`;
        }
        
        const btn = document.getElementById('save-item-btn');
        btn.querySelector('span').textContent = 'Actualizar';
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    static deleteItem(category, index) {
        Modal.confirm(I18n.t('messages.confirm_delete'), () => {
            menuData[currentAdminSection][category].splice(index, 1);
            
            if (menuData[currentAdminSection][category].length === 0) {
                delete menuData[currentAdminSection][category];
            }
            
            StorageManager.save(menuData);
            MenuRenderer.renderSection(currentAdminSection);
            this.updateCurrentItems();
            Toast.show(I18n.t('messages.item_deleted'), 'success');
        });
    }
    
    static resetForm() {
        currentEditingItem = null;
        
        document.getElementById('edit-category').value = '';
        document.getElementById('edit-item-name').value = '';
        document.getElementById('edit-item-price').value = '';
        document.getElementById('edit-item-description').value = '';
        document.getElementById('edit-item-tags').value = '';
        document.getElementById('edit-item-image').value = '';
        document.getElementById('image-preview').innerHTML = '';
        
        const btn = document.getElementById('save-item-btn');
        btn.querySelector('span').textContent = I18n.t('actions.add');
    }
}

// ========================================
// CLASE: DataManager (Importar/Exportar)
// ========================================

class DataManager {
    static export() {
        const dataStr = JSON.stringify(menuData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `menu-data-${Date.now()}.json`;
        link.click();
        
        URL.revokeObjectURL(url);
        Toast.show(I18n.t('messages.export_success'), 'success');
    }
    
    static import() {
        const fileInput = document.getElementById('import-file');
        const file = fileInput.files[0];
        
        if (!file) {
            Toast.show('Selecciona un archivo', 'warning');
            return;
        }
        
        const reader = new FileReader();
        
        reader.onload = (e) => {
            try {
                menuData = JSON.parse(e.target.result);
                StorageManager.save(menuData);
                MenuRenderer.renderAll();
                AdminPanel.loadForm();
                Toast.show(I18n.t('messages.import_success'), 'success');
            } catch (error) {
                Toast.show(I18n.t('messages.import_error'), 'error');
            }
        };
        
        reader.readAsText(file);
    }
}

// ========================================
// CLASE: PrintManager (Impresión)
// ========================================

class PrintManager {
    static print() {
        // Mostrar todas las secciones temporalmente
        document.querySelectorAll('.section').forEach(section => {
            section.style.display = 'block';
        });
        
        window.print();
        
        // Restaurar vista
        setTimeout(() => {
            document.querySelectorAll('.section').forEach(section => {
                section.style.display = '';
            });
            document.querySelector('.section.active').style.display = 'block';
        }, 100);
    }
}

// ========================================
// CLASE: QRGenerator (Código QR)
// ========================================

class QRGenerator {
    static generate() {
        const container = document.getElementById('qr-code-container');
        container.innerHTML = '';
        
        new QRCode(container, {
            text: window.location.href,
            width: 256,
            height: 256,
            colorDark: "#000000",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H
        });
        
        this.show();
    }
    
    static show() {
        const modal = document.getElementById('qr-modal');
        modal.style.display = 'flex';
        
        if (!document.querySelector('#qr-code-container canvas')) {
            this.generate();
        }
    }
    
    static hide() {
        document.getElementById('qr-modal').style.display = 'none';
    }
    
    static download() {
        const canvas = document.querySelector('#qr-code-container canvas');
        if (!canvas) return;
        
        const link = document.createElement('a');
        link.download = 'menu-qr-code.png';
        link.href = canvas.toDataURL();
        link.click();
        
        Toast.show('QR descargado', 'success');
    }
}

// ========================================
// INICIALIZACIÓN
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Cargar datos
    menuData = StorageManager.load();
    
    // Inicializar temas e idioma
    ThemeManager.init();
    I18n.updateDOM();
    
    // Renderizar menú
    MenuRenderer.renderAll();
    
    // Inicializar navegación
    NavigationManager.init();
    
    // Actualizar información del restaurante
    document.getElementById('restaurant-name').textContent = menuData.restaurantName;
    document.getElementById('restaurant-tagline').textContent = menuData.restaurantTagline;
    
    console.log('✅ Menú Digital cargado correctamente');
});
