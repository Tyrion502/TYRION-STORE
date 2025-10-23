/**
 * TYRION STORE 购物车和产品逻辑
 * 这是一个完整的购物车脚本，它包括：
 * 1. 模拟产品数据（包含图片链接和评分）
 * 2. 产品详情页跳转逻辑
 * 3. 将产品渲染到主页 (index.html)
 * 4. 购物车状态管理 (localStorage)
 * 5. 实时更新购物车数量 (Cart Count)
 * 6. 渲染结账页面 (checkout.html) 的购物车内容和总计
 */

// --- 1. 模拟产品数据 (包含图片链接) ---
// ***已修复：使用您上传的图片文件的 ContentFetchId，确保图片能正常显示。***
const products = [
    { 
        id: '1', 
        name: "YONEX Astrox 99 Pro", 
        price: 199.99, 
        description: "Professional offensive racket, powerful smash. Engineered for devastating power, the Astrox 99 Pro delivers explosive smashes and quick recovery.",
        // 映射到上传的图片文件 (Racket)
        imageUrl: "yonex_99pro.jpg", 
        rating: 5
    },
    { 
        id: '2', 
        name: "VICTOR Thruster K BXR", 
        price: 159.50, 
        description: "Balance of speed and power, suitable for doubles. Its responsive frame provides excellent defense and fast offensive play in tight spots.",
        // 映射到上传的图片文件 (Racket)
        imageUrl: "victor_thruster.png", 
        rating: 4
    },
    { 
        id: '3', 
        name: "LINING Tectonic 7C", 
        price: 185.00, 
        description: "High elasticity mid-shaft for precise control. A versatile choice that excels in net play and accurate drop shots.",
        // 映射到上传的图片文件 (Racket)
        imageUrl: "lining_tectonic.png", 
        rating: 5
    },
    { 
        id: '4', 
        name: "FELET Ti-99 Power", 
        price: 99.00, 
        description: "A cost-effective choice, suitable for beginners. Offers great forgiveness and easy handling for those starting out.",
        // 映射到上传的图片文件 (Racket)
        imageUrl: "felet_ti.png", 
        rating: 4
    },
    { 
        id: '5', 
        name: "RSL Shuttlecock (12 balls)", 
        price: 15.00, 
        description: "Durable goose feather ball, speed 77. Consistent flight trajectory perfect for competitive play.",
        // 映射到上传的图片文件 (Shuttlecock)
        imageUrl: "rsl_ball.png", 
        rating: 4
    },
    { 
        id: '6', 
        name: "Li-Ning Super Grip", 
        price: 5.50, 
        description: "Comfortable and non-slip, available in a variety of colors. Absorbs sweat quickly for a firm, reliable hold.",
        // 映射到上传的图片文件 (Grip)
        imageUrl: "grip.png", 
        rating: 3
    },
    { 
        id: '7', 
        name: "Badminton Bag", 
        price: 80.50, 
        description: "This badminton bag can hold a lot of things and has compartments. Features thermal lining and separate shoe pockets.",
        // 映射到上传的图片文件 (Bag)
        imageUrl: "bag.png", 
        rating: 4
    },
    { 
        id: '8', 
        name: "Badminton Sock", 
        price: 20.00, 
        description: "Non-slip and sweat-absorbent badminton socks. Padded areas provide cushioning and reduce blistering.",
        // 映射到上传的图片文件 (Sock)
        imageUrl: "sock.png", 
        rating: 5
    }
];

// --- 2. 购物车状态管理 ---

// 获取购物车数据，如果不存在则返回空数组
const getCart = () => {
    try {
        const cartData = localStorage.getItem('tyrionStoreCart');
        return cartData ? JSON.parse(cartData) : [];
    } catch (e) {
        console.error("Failed to read cart data:", e);
        return [];
    }
};

// 保存购物车数据
const saveCart = (cart) => {
    try {
        localStorage.setItem('tyrionStoreCart', JSON.stringify(cart));
        updateCartCount(); // 每次保存后更新导航栏数量
    } catch (e) {
        console.error("Failed to save cart data:", e);
    }
};

// 更新导航栏上的购物车数量
const updateCartCount = () => {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = totalItems;
        // 隐藏/显示购物车数量徽章
        cartCountElement.style.display = totalItems > 0 ? 'flex' : 'none';
    }
};

// --- 3. 核心功能：渲染和操作 ---

/**
 * 跳转到产品详情页 (Navigate to product details page)
 * @param {string} productId - 产品ID
 */
const viewProductDetails = (productId) => {
    window.location.href = `product_detail.html?id=${productId}`;
};


// 渲染产品卡片到 index.html
const renderProducts = () => {
    const grid = document.getElementById('product-grid');
    if (!grid) return; // 仅在 index.html 运行时执行

    // 修复内容重复：确保在重新渲染前彻底清空容器
    grid.innerHTML = ''; 

    products.forEach(product => {
        const productCard = document.createElement('div');
        // 将整个卡片设置为可点击
        productCard.className = 'bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 flex flex-col justify-between cursor-pointer transform hover:scale-[1.01]';
        
        // 绑定点击跳转事件
        productCard.addEventListener('click', () => {
            viewProductDetails(product.id);
        });
        
        // 生成星级评分的 HTML
        const rating = product.rating || 4;
        const ratingStars = Array(5).fill(0).map((_, i) => {
            const color = i < rating ? 'text-yellow-400' : 'text-gray-300';
            return `<i class="fas fa-star ${color} text-sm"></i>`;
        }).join('');


        productCard.innerHTML = `
            <div class="mb-4">
                <img 
                    src="${product.imageUrl}" 
                    alt="${product.name}" 
                    class="w-full h-40 object-contain rounded-lg mb-4 border border-gray-100 transform hover:scale-105 transition duration-300"
                    onerror="this.onerror=null; this.src='https://placehold.co/400x300/ccc/000?text=Image+Missing';"
                >
                <h3 class="text-xl font-semibold text-gray-800">${product.name}</h3>
                <div class="flex items-center mb-2">${ratingStars}</div>
                <p class="text-gray-500 text-sm mt-1 mb-2 line-clamp-2">${product.description}</p>
            </div>
            <div class="mt-auto">
                <p class="text-2xl font-bold text-indigo-600 mb-4">$${product.price.toFixed(2)}</p>
                <!-- **关键修改：addToCart 需要阻止事件冒泡，否则会触发两次点击** -->
                <button 
                    onclick="event.stopPropagation(); addToCart('${product.id}')"
                    class="w-full bg-indigo-600 text-white font-medium py-2 rounded-lg shadow-md hover:bg-indigo-700 transition duration-200 flex items-center justify-center space-x-2"
                >
                    <i class="fas fa-cart-plus"></i>
                    <span>Add to Cart</span>
                </button>
            </div>
        `;
        grid.appendChild(productCard);
    });
};

// 弹出一个自定义的消息框 (代替 alert())
const alertMessage = (message, type = 'info') => {
    const existingAlert = document.getElementById('custom-alert');
    if (existingAlert) existingAlert.remove();

    let color = 'bg-indigo-600'; 
    let iconClass = 'fas fa-info-circle';

    switch (type) {
        case 'success':
            color = 'bg-green-600';
            iconClass = 'fas fa-check-circle';
            break;
        case 'error':
            color = 'bg-red-600';
            iconClass = 'fas fa-times-circle';
            break;
        case 'warning':
            color = 'bg-yellow-600';
            iconClass = 'fas fa-exclamation-triangle';
            break;
    }


    const alertBox = document.createElement('div');
    alertBox.id = 'custom-alert';
    // 使用 Tailwind 样式让它从右侧滑入
    alertBox.className = `fixed top-4 right-4 z-50 transition-transform duration-300 ease-out transform translate-x-full`;

    alertBox.innerHTML = `
        <div id="alert-content" class="px-6 py-3 rounded-lg shadow-xl text-white font-semibold flex items-center space-x-2 ${color}">
            <i class="${iconClass}"></i>
            <span>${message}</span>
        </div>
    `;

    document.body.appendChild(alertBox);

    // 触发滑入动画
    setTimeout(() => {
        alertBox.classList.remove('translate-x-full');
        alertBox.classList.add('translate-x-0');
    }, 10); // 小延迟确保动画触发

    // 触发滑出动画并移除
    setTimeout(() => {
        alertBox.classList.remove('translate-x-0');
        alertBox.classList.add('translate-x-full');
        // 动画结束后移除元素
        setTimeout(() => alertBox.remove(), 300);
    }, 3000);
};

// 将商品添加到购物车
const addToCart = (productId) => {
    const cart = getCart();
    // 使用 toString() 确保与数组中的 ID 类型匹配
    const product = products.find(p => p.id.toString() === productId.toString());

    if (product) {
        const existingItem = cart.find(item => item.id.toString() === productId.toString());

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            // 确保购物车中存储的 ID 也是字符串
            cart.push({ 
                id: product.id.toString(), 
                name: product.name, 
                price: product.price, 
                imageUrl: product.imageUrl, 
                quantity: 1 
            });
        }
        
        saveCart(cart);
        alertMessage(`Added ${product.name} to cart successfully!`, 'success');
    } else {
        alertMessage("Error: Product not found.", 'error');
    }
};

// 更新购物车中商品的数量 (用于 checkout.html)
const updateQuantity = (productId, newQuantity) => {
    let cart = getCart();
    const item = cart.find(i => i.id.toString() === productId.toString());

    if (item) {
        const quantity = parseInt(newQuantity);
        if (quantity > 0) {
            item.quantity = quantity;
        } else {
            // 数量为 0 时移除商品
            cart = cart.filter(i => i.id.toString() !== productId.toString());
        }
        saveCart(cart);
        renderCartItems(); // 重新渲染购物车页面
    }
};

// 移除购物车中的商品 (用于 checkout.html)
const removeItem = (productId) => {
    let cart = getCart();
    cart = cart.filter(i => i.id.toString() !== productId.toString());
    saveCart(cart);
    renderCartItems(); // 重新渲染购物车页面
    alertMessage("Item removed from cart.", 'warning');
};

// 渲染结账页面的购物车内容和总计 (checkout.html)
const renderCartItems = () => {
    const container = document.getElementById('cart-items-container');
    if (!container) return; // 仅在 checkout.html 运行时执行

    const cart = getCart();
    container.innerHTML = '';
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="text-center py-10">
                <i class="fas fa-shopping-cart text-6xl text-gray-300 mb-4"></i>
                <p class="text-xl text-gray-500">Your cart is empty.</p>
                <a href="index.html" class="mt-4 inline-block text-indigo-600 hover:text-indigo-500 font-medium border border-indigo-600 py-2 px-4 rounded-lg">
                    Start Shopping
                </a>
            </div>
        `;
        // 更新总计为 0
        updateCartSummary(0, 0);
        return;
    }

    let subtotal = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        const itemElement = document.createElement('div');
        itemElement.className = 'flex flex-col sm:flex-row items-center justify-between p-4 border border-gray-100 rounded-lg bg-gray-50 mb-4';
        itemElement.innerHTML = `
            <div class="flex items-center space-x-4 w-full sm:w-1/2">
                <!-- 产品图片 -->
                <img 
                    src="${item.imageUrl || 'https://placehold.co/80x80/f3f4f6/000?text=Product'}" 
                    alt="${item.name}" 
                    class="w-16 h-16 object-cover rounded-lg"
                >
                <div>
                    <p class="font-semibold text-gray-800">${item.name}</p>
                    <p class="text-sm text-gray-500">Unit Price: $${item.price.toFixed(2)}</p>
                </div>
            </div>
            
            <div class="flex items-center space-x-6 mt-3 sm:mt-0 w-full sm:w-auto justify-between">
                <!-- 数量控制 -->
                <div class="flex items-center border border-gray-300 rounded-lg">
                    <input 
                        type="number" 
                        value="${item.quantity}" 
                        min="1" 
                        onchange="updateQuantity('${item.id}', this.value)"
                        class="w-16 text-center py-1 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 border-none"
                    >
                </div>
                
                <!-- 小计 -->
                <span class="font-bold text-lg text-indigo-600 w-24 text-right">$${itemTotal.toFixed(2)}</span>
                
                <!-- 移除按钮 -->
                <button 
                    onclick="removeItem('${item.id}')"
                    class="text-red-500 hover:text-red-700 transition duration-150 p-2 rounded-full hover:bg-red-50"
                    title="Remove"
                >
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
        `;
        container.appendChild(itemElement);
    });

    const shipping = subtotal >= 100 ? 0.00 : 10.00; // 满 $100 包邮
    updateCartSummary(subtotal, shipping);
};

// 更新订单总结区域
const updateCartSummary = (subtotal, shipping) => {
    const total = subtotal + shipping;

    const subtotalElement = document.getElementById('cart-subtotal');
    const shippingElement = document.getElementById('cart-shipping');
    const totalElement = document.getElementById('cart-total');

    if (subtotalElement) subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
    if (shippingElement) shippingElement.textContent = `$${shipping.toFixed(2)}`;
    if (totalElement) totalElement.textContent = `$${total.toFixed(2)}`;
};


// --- 4. 初始化 ---

document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();

    // 检查当前页面并执行相应的渲染函数
    if (document.getElementById('product-grid')) {
        renderProducts(); // 在 index.html 上渲染产品
    } else if (document.getElementById('cart-items-container')) {
        renderCartItems(); // 在 checkout.html 上渲染购物车
    }
});

// 将公共函数和数据暴露给 HTML 元素使用
window.addToCart = addToCart;
window.updateQuantity = updateQuantity;
window.removeItem = removeItem;
window.alertMessage = alertMessage;
window.viewProductDetails = viewProductDetails; // 导出跳转函数
window.products = products; // 导出产品数据供 product_detail.html 使用
