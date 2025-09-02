import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

interface CartItem {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  quantity: number;
  size?: string;
  color?: string;
}

interface ShippingAddress {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

interface PaymentMethod {
  type: 'card' | 'paypal' | 'apple-pay';
  cardNumber?: string;
  expiryDate?: string;
  cvv?: string;
  cardholderName?: string;
}

@Component({
  selector: 'app-shopping-cart-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './shopping-cart-page.html',
  styleUrls: ['./shopping-cart-page.css']
})
export class ShoppingCartPageComponent implements OnInit {
  cartItems: CartItem[] = [];
  shippingAddress: ShippingAddress = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States'
  };
  paymentMethod: PaymentMethod = {
    type: 'card',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: ''
  };
  
  currentStep: 'cart' | 'shipping' | 'payment' | 'review' = 'cart';
  isLoading = false;
  showPromoInput = false;
  promoCode = '';
  appliedPromoCode = '';
  discountAmount = 0;
  
  // Mock cart data
  ngOnInit() {
    this.loadCartItems();
  }
  
  loadCartItems() {
    // Mock cart items
    this.cartItems = [
      {
        id: 1,
        name: 'Premium Wireless Headphones',
        price: 199.99,
        originalPrice: 249.99,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=150&h=150&fit=crop',
        quantity: 1,
        color: 'Black'
      },
      {
        id: 2,
        name: 'Smart Fitness Watch',
        price: 299.99,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=150&h=150&fit=crop',
        quantity: 1,
        color: 'Silver'
      },
      {
        id: 3,
        name: 'Portable Bluetooth Speaker',
        price: 89.99,
        originalPrice: 119.99,
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=150&h=150&fit=crop',
        quantity: 2,
        color: 'Blue'
      }
    ];
  }
  
  updateQuantity(item: CartItem, change: number) {
    const newQuantity = item.quantity + change;
    if (newQuantity > 0) {
      item.quantity = newQuantity;
    } else if (newQuantity === 0) {
      this.removeItem(item);
    }
  }
  
  removeItem(item: CartItem) {
    this.cartItems = this.cartItems.filter(cartItem => cartItem.id !== item.id);
  }
  
  getSubtotal(): number {
    return this.cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  }
  
  getShippingCost(): number {
    return this.getSubtotal() > 100 ? 0 : 9.99;
  }
  
  getTax(): number {
    return this.getSubtotal() * 0.08; // 8% tax
  }
  
  getTotal(): number {
    return this.getSubtotal() + this.getShippingCost() + this.getTax() - this.discountAmount;
  }
  
  getTotalSavings(): number {
    const originalTotal = this.cartItems.reduce((total, item) => {
      const originalPrice = item.originalPrice || item.price;
      return total + (originalPrice * item.quantity);
    }, 0);
    return originalTotal - this.getSubtotal();
  }
  
  applyPromoCode() {
    if (this.promoCode.toLowerCase() === 'save20') {
      this.appliedPromoCode = this.promoCode;
      this.discountAmount = this.getSubtotal() * 0.2; // 20% discount
      this.promoCode = '';
      this.showPromoInput = false;
    } else {
      alert('Invalid promo code. Try "SAVE20" for 20% off!');
    }
  }
  
  removePromoCode() {
    this.appliedPromoCode = '';
    this.discountAmount = 0;
  }
  
  nextStep() {
    if (this.currentStep === 'cart') {
      if (this.cartItems.length === 0) {
        alert('Your cart is empty!');
        return;
      }
      this.currentStep = 'shipping';
    } else if (this.currentStep === 'shipping') {
      if (this.validateShippingAddress()) {
        this.currentStep = 'payment';
      }
    } else if (this.currentStep === 'payment') {
      if (this.validatePaymentMethod()) {
        this.currentStep = 'review';
      }
    }
  }
  
  previousStep() {
    if (this.currentStep === 'shipping') {
      this.currentStep = 'cart';
    } else if (this.currentStep === 'payment') {
      this.currentStep = 'shipping';
    } else if (this.currentStep === 'review') {
      this.currentStep = 'payment';
    }
  }
  
  validateShippingAddress(): boolean {
    const required = ['firstName', 'lastName', 'email', 'address', 'city', 'state', 'zipCode'];
    for (const field of required) {
      if (!this.shippingAddress[field as keyof ShippingAddress]) {
        alert(`Please fill in ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}`);
        return false;
      }
    }
    return true;
  }
  
  validatePaymentMethod(): boolean {
    if (this.paymentMethod.type === 'card') {
      if (!this.paymentMethod.cardNumber || !this.paymentMethod.expiryDate || 
          !this.paymentMethod.cvv || !this.paymentMethod.cardholderName) {
        alert('Please fill in all card details');
        return false;
      }
    }
    return true;
  }
  
  placeOrder() {
    this.isLoading = true;
    
    // Simulate order processing
    setTimeout(() => {
      this.isLoading = false;
      alert('Order placed successfully! Order #' + Math.floor(Math.random() * 1000000));
      this.cartItems = [];
      this.currentStep = 'cart';
    }, 2000);
  }
  
  continueShopping() {
    // Navigate to product catalog
    window.history.back();
  }
  
    getStepStatus(step: string): 'completed' | 'current' | 'pending' {
    const stepOrder = ['cart', 'shipping', 'payment', 'review'];
    const currentIndex = stepOrder.indexOf(this.currentStep);
    const stepIndex = stepOrder.indexOf(step);

    if (stepIndex < currentIndex) return 'completed';
    if (stepIndex === currentIndex) return 'current';
    return 'pending';
  }

  isNotCartStep(): boolean {
    return this.currentStep !== 'cart';
  }

  isReviewStep(): boolean {
    return this.currentStep === 'review';
  }

  isNotReviewStep(): boolean {
    return this.currentStep !== 'review';
  }
}
