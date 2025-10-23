// 导入购物车数据和更新函数（假设 script.js 已经加载）
// cart 变量和 updateCartCount 函数在 script.js 中定义

document.addEventListener('DOMContentLoaded', function() {
    
    // 1. 获取 DOM 元素
    const cartList = document.getElementById('checkout-cart-list');
    const cartTotalElement = document.getElementById('cart-total');
    const clearCartButton = document.getElementById('clear-cart');
    const checkoutButton = document.getElementById('checkout');

    // 2. 核心函数：渲染购物车项目
    function displayCartItems() {
        // 确保清空列表
        cartList.innerHTML = ''; 
        let total = 0;

        if (cart.length === 0) {
            const emptyItem = document.createElement('li');
            emptyItem.className = 'text-center p-4 bg-gray-100 text-gray-500 rounded-lg shadow-inner';
            emptyItem.textContent = 'Your cart is empty.';
            cartList.appendChild(emptyItem);
        } else {
            cart.forEach((item) => {
                // 确保 quantity 存在，否则默认为 1
                const quantity = parseInt(item.quantity) || 1;
                const itemTotal = item.price * quantity;
                
                const listItem = document.createElement('li');
                listItem.className = 'flex justify-between items-center p-3 bg-white rounded-lg shadow-sm border-l-4 border-teal-500'; // 更改为 teal-500 保持主题一致
                
                listItem.innerHTML = `
                    <div class="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-3">
                        <span class="font-medium text-slate-800">${item.product}</span>
                        <span class="text-sm text-slate-500">($${item.price.toFixed(2)} x ${quantity})</span>
                    </div>
                    <span class="font-bold text-teal-600">$${itemTotal.toFixed(2)}</span>
                `;
                cartList.appendChild(listItem);
                // 修复：计算总价时应包含数量
                total += itemTotal;
            });
        }

        // 更新总价
        cartTotalElement.textContent = total.toFixed(2); 
    }

    // 3. 清空购物车事件
    clearCartButton.addEventListener('click', function() {
        // 确认清除（使用控制台日志代替 alert/confirm）
        console.log("Cart cleared.");
        
        // 重置全局 cart 变量
        // 注意: 假设 cart 变量在 script.js 中已正确初始化
        if (typeof window.cart !== 'undefined') {
            window.cart = [];
        }
        localStorage.setItem('cart', JSON.stringify([])); // 清除 local storage
        displayCartItems(); // 更新显示
        
        // 确保 updateCartCount 是全局可用的
        if (typeof updateCartCount === 'function') {
            updateCartCount(); // 更新导航栏计数
        }
    });

    // 4. 结算事件
    checkoutButton.addEventListener('click', function() {
        // 从 localStorage 重新检查购物车内容
        const cartData = localStorage.getItem('cart');
        let currentCart = [];
        if (cartData) {
            try {
                currentCart = JSON.parse(cartData);
            } catch (e) {
                console.error("Failed to parse cart data on checkout click:", e);
            }
        }
        
        if (currentCart.length > 0) {
            window.location.href = 'delivery.html'; // 重定向到地址页
        } else {
            // 提醒用户购物车是空的
            console.log("Cannot proceed to checkout. Your cart is empty.");
        }
    });

    // 5. 页面加载时执行
    displayCartItems();
});
