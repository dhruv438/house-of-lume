'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, X, ChevronRight, ShoppingBag, ArrowLeft, MapPin, CreditCard, CheckCircle } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { useState, useEffect } from 'react';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { createClient } from '@/lib/supabase/client';

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana',
  'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
];

type Step = 'cart' | 'shipping' | 'review' | 'payment';
const STEP_ORDER: Step[] = ['cart', 'shipping', 'review', 'payment'];

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotalPrice, clearCart } = useCart();
  const [coupon, setCoupon] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [mounted, setMounted] = useState(false);

  const [currentStep, setCurrentStep] = useState<Step>('cart');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [loading, setLoading] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const [savedOrderId, setSavedOrderId] = useState('');
  const [address, setAddress] = useState({ full_name: '', phone: '', email: '', flat_no: '', address_line1: '', address_line2: '', landmark: '', city: '', state: '', pincode: '' });
  const [savedAddresses, setSavedAddresses] = useState<any[]>([]);
  const [useNewAddress, setUseNewAddress] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [shippingSettings, setShippingSettings] = useState({ standard: 99, threshold: 999 });
  const [paymentError, setPaymentError] = useState('');

  // Dynamic pincode shipping rate states
  const [calculatedShipping, setCalculatedShipping] = useState<number | null>(null);
  const [shippingInfo, setShippingInfo] = useState<{ courierName: string; estimatedDays: string; isFreeShipping: boolean } | null>(null);
  const [calculatingShipping, setCalculatingShipping] = useState(false);

  useEffect(() => { 
    setMounted(true); 
    import('@/lib/supabase/client').then(({ createClient }) => {
      const supabase = createClient();
      supabase.auth.getUser().then(({ data: { user } }) => {
        setUser(user);
        if (user) {
          supabase.from('addresses').select('*').eq('user_id', user.id).order('is_default', { ascending: false }).then(({ data }) => {
            if (data && data.length > 0) {
              setSavedAddresses(data);
              const defaultAddr = data.find(a => a.is_default) || data[0];
              setAddress({
                full_name: defaultAddr.name,
                phone: defaultAddr.phone,
                email: user.email || '',
                flat_no: defaultAddr.flat_no || '',
                address_line1: defaultAddr.street,
                address_line2: '',
                landmark: defaultAddr.landmark || '',
                city: defaultAddr.city,
                state: defaultAddr.state,
                pincode: defaultAddr.zip
              });
            } else {
              setAddress(prev => ({ ...prev, email: user.email || '' }));
              setUseNewAddress(true);
            }
          });
        } else {
          setUseNewAddress(true);
        }
      });

      // Fetch dynamic shipping settings
      supabase.from('site_settings').select('key, value').in('key', ['shipping_standard_rate', 'shipping_free_threshold']).then(({ data }) => {
        if (data && data.length > 0) {
          const standard = data.find(d => d.key === 'shipping_standard_rate')?.value;
          const threshold = data.find(d => d.key === 'shipping_free_threshold')?.value;
          setShippingSettings({
            standard: standard ? parseInt(standard, 10) : 99,
            threshold: threshold ? parseInt(threshold, 10) : 999
          });
        }
      });
    });
  }, []);

  const cartItems = mounted ? items : [];
  const subtotal = mounted ? getTotalPrice() : 0;
  const discount = couponApplied ? Math.round(subtotal * 0.1) : 0;

  // Recalculate shipping rate dynamically when PIN Code or address changes
  useEffect(() => {
    if (address.pincode && /^\d{6}$/.test(address.pincode.trim()) && currentStep !== 'cart') {
      setCalculatingShipping(true);
      fetch('/api/shipping/calculate-rate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pincode: address.pincode,
          state: address.state,
          subtotal: subtotal - discount,
        }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.success) {
            setCalculatedShipping(data.shippingFee);
            setShippingInfo({
              courierName: data.courierName,
              estimatedDays: data.estimatedDays,
              isFreeShipping: data.isFreeShipping,
            });
          }
        })
        .catch((e) => console.error('Rate calculation error:', e))
        .finally(() => setCalculatingShipping(false));
    } else {
      setCalculatedShipping(null);
      setShippingInfo(null);
    }
  }, [address.pincode, address.state, subtotal, discount, currentStep]);

  const defaultShipping = (currentStep !== 'cart' && (subtotal - discount) < shippingSettings.threshold) ? shippingSettings.standard : 0;
  const shipping = currentStep !== 'cart' ? (calculatedShipping !== null ? calculatedShipping : defaultShipping) : 0;
  const total = Math.max(0, subtotal - discount + shipping);

  const isValidPhone = /^[6-9]\d{9}$/.test(address.phone);
  const isAddressValid = address.full_name && isValidPhone && address.flat_no && address.address_line1 && address.city && address.state && address.pincode;


  const handlePlaceOrder = async () => {
    setLoading(true);
    
    // Generate order number
    const generatedOrderNum = `HOL-2026-${Math.floor(Math.random() * 900) + 100}`;
    setOrderNumber(generatedOrderNum);

    const saveMockOrder = () => {
      console.warn('DB not connected or failed, saving order to local mock state');
      const mockOrder = {
        id: 'mock_' + Math.random().toString(36).substring(2),
        order_number: generatedOrderNum,
        user_id: null,
        amount: total * 100, // mock expects cents
        status: 'pending',
        order_status: 'pending',
        payment_status: 'paid',
        shipping_address: address,
        created_at: new Date().toISOString(),
        items: items.map(item => ({
          product_id: item.product.id,
          quantity: item.quantity,
          price: item.product.price,
          selectedScent: item.selectedScent,
          selectedColor: item.selectedColor
        }))
      };

      const localOrders = JSON.parse(localStorage.getItem('hol_mock_orders') || '[]');
      localOrders.unshift(mockOrder);
      localStorage.setItem('hol_mock_orders', JSON.stringify(localOrders));

      setLoading(false);
      setOrderPlaced(true);
      clearCart();
    };

    try {
      const supabase = createClient();

      // Auto-save new address if user is logged in
      if (user && useNewAddress && isAddressValid) {
        try {
          await supabase.from('addresses').insert({
            user_id: user.id,
            name: address.full_name,
            phone: address.phone,
            street: address.address_line1 + (address.address_line2 ? `, ${address.address_line2}` : ''),
            city: address.city,
            state: address.state,
            zip: address.pincode,
            country: 'India',
            is_default: savedAddresses.length === 0
          });
        } catch(e) {
          console.error("Failed to save new address", e);
        }
      }

      const orderPayload = {
        order_number: generatedOrderNum,
        total_amount: total,
        status: 'pending',
        payment_status: 'paid',
        payment_id: 'pay_proto_' + Math.random().toString(36).substring(2),
        shipping_address: address,
      };

      const orderItemsPayload = items.map(item => ({
        product_id: item.product.id,
        quantity: item.quantity,
        price_at_time: item.product.price,
        selected_scent: item.selectedScent || null,
        selected_color: item.selectedColor || null,
      }));

      const response = await fetch('/api/checkout/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id || null,
          orderPayload,
          orderItemsPayload
        })
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Failed to save order');
      }

      setSavedOrderId(result.orderId);

      setLoading(false);
      setOrderPlaced(true);
      clearCart();
    } catch (e) {
      saveMockOrder();
    }
  };

  const handleWhatsAppCheckout = async () => {
    setLoading(true);
    setPaymentError('');

    const generatedOrderNum = `HOL-2026-${Math.floor(Math.random() * 900) + 100}`;
    setOrderNumber(generatedOrderNum);

    // Step 1: Save order draft to Supabase DB for admin visibility
    try {
      const supabase = createClient();
      if (user && useNewAddress && isAddressValid) {
        try {
          await supabase.from('addresses').insert({
            user_id: user.id,
            name: address.full_name,
            phone: address.phone,
            street: address.address_line1 + (address.address_line2 ? `, ${address.address_line2}` : ''),
            city: address.city,
            state: address.state,
            zip: address.pincode,
            country: 'India',
            is_default: savedAddresses.length === 0
          });
        } catch(e) { console.error('Failed to save address', e); }
      }

      const orderPayload = {
        order_number: generatedOrderNum,
        total_amount: total,
        status: 'pending',
        payment_status: 'pending_whatsapp',
        payment_id: 'wa_' + Date.now().toString().slice(-6),
        shipping_address: address,
      };

      const orderItemsPayload = items.map(item => ({
        product_id: item.product.id,
        quantity: item.quantity,
        price_at_time: item.product.price,
        selected_scent: item.selectedScent || null,
        selected_color: item.selectedColor || null,
      }));

      const response = await fetch('/api/checkout/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id || null,
          orderPayload,
          orderItemsPayload
        })
      });

      const result = await response.json();
      if (result.success && result.orderId) {
        setSavedOrderId(result.orderId);
      }
    } catch (e) {
      console.warn('DB save warning during WhatsApp checkout:', e);
    }

    // Step 2: Build formatted WhatsApp order message
    let message = `🛍️ *NEW ORDER — HOUSE OF LUME*\n`;
    message += `*Order No:* ${generatedOrderNum}\n`;
    message += `*Date:* ${new Date().toLocaleDateString('en-IN')}\n\n`;

    message += `👤 *CUSTOMER DETAILS*\n`;
    message += `• Name: ${address.full_name}\n`;
    message += `• Phone: ${address.phone}\n`;
    message += `• Address: ${address.flat_no}, ${address.address_line1}${address.landmark ? ', ' + address.landmark : ''}, ${address.city}, ${address.state} - ${address.pincode}\n\n`;

    message += `🕯️ *ORDER ITEMS*\n`;
    items.forEach((item, index) => {
      const variantInfo = [item.selectedScent, item.selectedColor].filter(Boolean).join(' • ');
      const variantText = variantInfo ? ` (${variantInfo})` : '';
      message += `${index + 1}. ${item.product.name}${variantText} × ${item.quantity} = ₹${(item.product.price * item.quantity).toFixed(2)}\n`;
    });

    message += `\n💳 *BILLING SUMMARY*\n`;
    message += `• Subtotal: ₹${subtotal.toFixed(2)}\n`;
    if (discount > 0) message += `• Discount (LUME10): -₹${discount.toFixed(2)}\n`;
    message += `• Delivery Charge: ${shipping === 0 ? 'FREE' : '₹' + shipping.toFixed(2)}${shippingInfo ? ' (' + shippingInfo.courierName + ')' : ''}\n`;
    message += `• *TOTAL AMOUNT:* ₹${total.toFixed(2)}\n\n`;
    message += `Please confirm my order and share payment/delivery details. Thank you!`;

    // Step 3: Launch WhatsApp with pre-filled message
    const whatsappUrl = `https://wa.me/918371003484?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');

    // Step 4: Show confirmation screen
    setLoading(false);
    setOrderPlaced(true);
    clearCart();
  };

  const handleRazorpayPayment = async () => {
    setLoading(true);
    setPaymentError('');

    try {
      // Auto-save new address if user is logged in
      const supabase = createClient();
      if (user && useNewAddress && isAddressValid) {
        try {
          await supabase.from('addresses').insert({
            user_id: user.id,
            name: address.full_name,
            phone: address.phone,
            street: address.address_line1 + (address.address_line2 ? `, ${address.address_line2}` : ''),
            city: address.city,
            state: address.state,
            zip: address.pincode,
            country: 'India',
            is_default: savedAddresses.length === 0
          });
        } catch(e) { console.error('Failed to save address', e); }
      }

      // Step 1: Create Razorpay Order on server
      const orderRes = await fetch('/api/checkout/razorpay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: total }),
      });
      const orderData = await orderRes.json();
      if (!orderRes.ok) throw new Error(orderData.error || 'Failed to initiate payment');

      const generatedOrderNum = `HOL-${Date.now().toString().slice(-6)}`;

      // Step 2: Open Razorpay Popup
      const rzpOptions = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'House of Lume',
        description: 'Your curated order',
        order_id: orderData.orderId,
        prefill: {
          name: address.full_name,
          contact: address.phone,
          email: user?.email || '',
        },
        theme: { color: '#8B4513' },
        handler: async (response: any) => {
          // Step 3: Verify payment & save order
          const verifyRes = await fetch('/api/checkout/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              userId: user?.id || null,
              orderPayload: {
                order_number: generatedOrderNum,
                total_amount: total,
                payment_status: 'paid',
                shipping_address: address,
              },
              orderItemsPayload: items.map(item => ({
                product_id: item.product.id,
                quantity: item.quantity,
                price_at_time: item.product.price,
                selected_scent: item.selectedScent || null,
                selected_color: item.selectedColor || null,
              })),
            }),
          });

          const verifyData = await verifyRes.json();

          if (!verifyRes.ok || !verifyData.success) {
            setPaymentError('Payment verification failed. Please contact support.');
            setLoading(false);
            return;
          }

          setOrderNumber(verifyData.orderNumber || generatedOrderNum);
          setLoading(false);
          setOrderPlaced(true);
          clearCart();
        },
        modal: {
          ondismiss: () => {
            setPaymentError('Payment was cancelled. Please try again.');
            setLoading(false);
          },
        },
      };

      // Load Razorpay script dynamically
      const loadRazorpay = () => new Promise<boolean>((resolve) => {
        if ((window as any).Razorpay) { resolve(true); return; }
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
      });

      const loaded = await loadRazorpay();
      if (!loaded) throw new Error('Could not load payment gateway. Check your internet connection.');

      const rzp = new (window as any).Razorpay(rzpOptions);
      rzp.on('payment.failed', (response: any) => {
        setPaymentError(`Payment failed: ${response.error.description}`);
        setLoading(false);
      });
      rzp.open();

    } catch (error: any) {
      setPaymentError(error.message || 'Something went wrong. Please try again.');
      setLoading(false);
    }
  };

  if (orderPlaced) {
    return (
      <div style={{ background: 'var(--cream)', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
        <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '64px 40px', textAlign: 'center', maxWidth: '480px', width: '100%', borderRadius: '16px' }}>
          <div style={{ width: '80px', height: '80px', background: 'var(--cream-high)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 32px' }}>
            <CheckCircle size={40} color="var(--gold-dark)" strokeWidth={1.5} />
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--ember)', marginBottom: '16px' }}>Order Placed</h1>
          <p style={{ color: 'var(--muted)', fontSize: '15px', lineHeight: 1.6, marginBottom: '24px' }}>
            Thank you for your order. You'll receive a confirmation email shortly.
          </p>
          <p className="label-caps" style={{ color: 'var(--ember)', marginBottom: '40px', fontWeight: 600 }}>
            Order {orderNumber}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <Button variant="gold" fullWidth onClick={() => window.location.href = savedOrderId ? (user ? `/account/orders/${savedOrderId}` : `/orders/${savedOrderId}`) : (user ? '/account/orders' : '/')}>
              View Order Details
            </Button>
            <Button variant="outline" fullWidth onClick={() => window.location.href = '/'}>
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const StepperItem = ({ label, stepId }: { label: string, stepId: Step }) => {
    const isPast = STEP_ORDER.indexOf(stepId) < STEP_ORDER.indexOf(currentStep);
    const isCurrent = stepId === currentStep;
    const isClickable = isPast;
    
    return (
      <div 
        onClick={() => { if (isClickable) setCurrentStep(stepId); }}
        style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '8px', 
          color: isCurrent || isPast ? 'var(--ember)' : 'var(--muted)', 
          fontWeight: isCurrent ? 600 : 500, 
          fontSize: '14px', 
          fontFamily: 'var(--font-display)',
          cursor: isClickable ? 'pointer' : 'default',
          transition: 'color 0.2s'
        }}
      >
        <div style={{ 
          width: '16px', 
          height: '16px', 
          borderRadius: '50%', 
          border: `2px solid ${isCurrent || isPast ? 'var(--ember)' : 'var(--border-color)'}`,
          background: isCurrent ? 'var(--ember)' : isPast ? 'var(--ember)' : 'transparent',
          transition: 'all 0.2s'
        }}></div>
        {label}
      </div>
    );
  };

  const Stepper = () => (
    <div className="stepper-container" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '16px', padding: '32px 16px', borderBottom: '1px solid var(--border-color)' }}>
      <StepperItem label="Cart" stepId="cart" />
      <ChevronRight size={16} color="var(--muted)" />
      <StepperItem label="Shipping" stepId="shipping" />
      <ChevronRight size={16} color="var(--muted)" />
      <StepperItem label="Review" stepId="review" />
      <ChevronRight size={16} color="var(--muted)" />
      <StepperItem label="Payment" stepId="payment" />
    </div>
  );

  return (
    <div style={{ background: 'var(--cream)', minHeight: '100vh', fontFamily: 'var(--font-inter), sans-serif', overflowX: 'hidden' }}>
      
      {/* Top Header / Back Button */}
      <div className="container-wide" style={{ paddingTop: '24px' }}>
        {currentStep === 'cart' ? (
          <Link href="/products" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--ember)', textDecoration: 'none', fontSize: '14px', fontWeight: 500 }}>
            <ArrowLeft size={16} /> Back to Shop
          </Link>
        ) : (
          <button 
            onClick={() => {
              const prevIdx = STEP_ORDER.indexOf(currentStep) - 1;
              if (prevIdx >= 0) setCurrentStep(STEP_ORDER[prevIdx]);
            }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--ember)', fontSize: '14px', fontWeight: 500, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
          >
            <ArrowLeft size={16} /> Back
          </button>
        )}
      </div>

      <Stepper />

      <main className="container-wide" style={{ paddingTop: '48px', paddingBottom: '80px' }}>
        {cartItems.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '80px', height: '80px', background: 'var(--cream-high)', borderRadius: '50%', marginBottom: '24px' }}>
              <ShoppingBag size={32} color="var(--muted)" strokeWidth={1.5} />
            </div>
            <h2 style={{ fontSize: '2rem', color: 'var(--ember)', marginBottom: '16px', fontWeight: 400, fontFamily: 'var(--font-display)' }}>
              Your cart is empty
            </h2>
            <p style={{ color: 'var(--muted)', marginBottom: '40px' }}>Looks like you haven't added anything yet.</p>
            <Link href="/products" style={{ display: 'inline-block', background: 'var(--ember)', color: 'var(--cream)', padding: '16px 32px', borderRadius: '8px', textDecoration: 'none', fontWeight: 500 }}>
              Start Shopping
            </Link>
          </div>
        ) : (
          <div
            className="cart-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 380px',
              gap: '32px',
              alignItems: 'start',
            }}
          >
            {/* Left: Dynamic Content Based on Step */}
            <div style={{ border: '1px solid var(--border-color)', borderRadius: '16px', padding: '32px', background: 'var(--cream-high)' }} className="cart-left-box">
              
              {/* STEP: CART */}
              {currentStep === 'cart' && (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
                      <h1 style={{ fontSize: '28px', fontWeight: 400, color: 'var(--ember)', margin: 0, fontFamily: 'var(--font-display)' }}>Cart</h1>
                      <span style={{ fontSize: '14px', color: 'var(--muted)' }}>({cartItems.length} products)</span>
                    </div>
                    <button
                      onClick={clearCart}
                      style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#EF4444', background: 'none', border: 'none', fontSize: '13px', fontWeight: 500, cursor: 'pointer' }}
                    >
                      <X size={14} /> Clear cart
                    </button>
                  </div>

                  <div className="cart-headers" style={{ display: 'grid', gridTemplateColumns: '3fr 1fr 1fr 24px', gap: '24px', marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid var(--border-color)' }}>
                    <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--ember)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Product</div>
                    <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--ember)', textAlign: 'center', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Count</div>
                    <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--ember)', textAlign: 'right', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Price</div>
                    <div></div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    {cartItems.map(({ product, selectedScent, selectedColor, quantity }, index) => (
                      <div key={`${product.id}-${index}`} style={{ display: 'flex', flexDirection: 'column' }}>
                        <div className="cart-row" style={{ display: 'grid', gridTemplateColumns: '3fr 1fr 1fr 24px', gap: '24px', alignItems: 'center' }}>
                          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                            <div style={{ width: '80px', height: '80px', background: 'var(--cream)', border: '1px solid var(--border-color)', borderRadius: '12px', position: 'relative', flexShrink: 0, overflow: 'hidden' }}>
                              {product.image ? (
                                <Image src={product.image || ''} alt={product.name} fill style={{ objectFit: 'cover' }} />
                              ) : (
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', fontSize: '1.5rem' }}>🕯️</div>
                              )}
                            </div>
                            <div>
                              <Link href={`/product/${product.slug}`} style={{ fontSize: '16px', fontWeight: 400, color: 'var(--ember)', textDecoration: 'none', display: 'block', marginBottom: '4px', fontFamily: 'var(--font-display)' }}>
                                {product.name}
                              </Link>
                              {(selectedScent || selectedColor) && (
                                <div style={{ fontSize: '12px', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                  {selectedScent} {selectedScent && selectedColor && '•'} {selectedColor}
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="cart-qty-wrapper" style={{ display: 'flex', justifyContent: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border-color)', borderRadius: '999px', padding: '4px 8px', background: 'var(--cream)' }}>
                              <button onClick={() => updateQuantity(product.id, quantity - 1, selectedScent, selectedColor)} style={{ background: 'none', border: 'none', padding: '4px', cursor: 'pointer', color: 'var(--ember)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Minus size={14} /></button>
                              <span style={{ fontSize: '13px', fontWeight: 500, width: '24px', textAlign: 'center', color: 'var(--ember)' }}>{quantity}</span>
                              <button onClick={() => updateQuantity(product.id, quantity + 1, selectedScent, selectedColor)} style={{ background: 'none', border: 'none', padding: '4px', cursor: 'pointer', color: 'var(--ember)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Plus size={14} /></button>
                            </div>
                          </div>

                          <div className="cart-price" style={{ fontSize: '16px', fontWeight: 400, color: 'var(--ember)', textAlign: 'right', fontFamily: 'var(--font-display)' }}>
                            ₹{(product.price * quantity).toFixed(2)}
                          </div>

                          <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
                            <button onClick={() => removeItem(product.id, selectedScent, selectedColor)} style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <X size={16} />
                            </button>
                          </div>
                        </div>
                        
                        {index < cartItems.length - 1 && (
                          <div style={{ height: '1px', background: 'var(--border-color)', width: '100%', marginTop: '24px' }}></div>
                        )}
                      </div>
                    ))}
                  </div>
                </>
              )}

              {/* STEP: SHIPPING */}
              {currentStep === 'shipping' && (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px', paddingBottom: '24px', borderBottom: '1px solid var(--border-color)' }}>
                    <MapPin size={24} color="var(--gold-dark)" strokeWidth={1.5} />
                    <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', color: 'var(--ember)', margin: 0 }}>Shipping Address</h2>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    {savedAddresses.length > 0 && !useNewAddress ? (
                      <>
                        <div style={{ display: 'grid', gap: '16px' }}>
                          {savedAddresses.map((addr) => (
                            <div 
                              key={addr.id}
                              onClick={() => {
                                setAddress({
                                  full_name: addr.name,
                                  phone: addr.phone,
                                  email: user?.email || '',
                                  flat_no: addr.flat_no || '',
                                  address_line1: addr.street,
                                  address_line2: '',
                                  landmark: addr.landmark || '',
                                  city: addr.city,
                                  state: addr.state,
                                  pincode: addr.zip
                                });
                              }}
                              style={{ 
                                padding: '16px', 
                                border: address.full_name === addr.name && address.address_line1 === addr.street ? '2px solid var(--gold)' : '1px solid var(--border-color)',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                background: address.full_name === addr.name && address.address_line1 === addr.street ? 'var(--cream)' : 'transparent'
                              }}
                            >
                              <p style={{ fontWeight: 600, color: 'var(--ember)', marginBottom: '4px' }}>{addr.name} {addr.is_default && <span style={{fontSize: '10px', background: 'var(--gold)', padding: '2px 6px', marginLeft: '8px', borderRadius: '4px', color: 'var(--ember)'}}>Default</span>}</p>
                              <p style={{ fontSize: '13px', color: 'var(--muted)', margin: 0 }}>{addr.street}, {addr.city}, {addr.state} {addr.zip}</p>
                            </div>
                          ))}
                        </div>
                        <button 
                          onClick={() => {
                            setUseNewAddress(true);
                            setAddress({ full_name: '', phone: '', email: user?.email || '', flat_no: '', address_line1: '', address_line2: '', landmark: '', city: '', state: '', pincode: '' });
                          }}
                          style={{ background: 'none', border: '1px dashed var(--border-color)', padding: '16px', borderRadius: '8px', color: 'var(--ember)', cursor: 'pointer', fontWeight: 500 }}
                        >
                          + Add New Address
                        </button>
                      </>
                    ) : (
                      <>
                        {savedAddresses.length > 0 && (
                          <button 
                            onClick={() => {
                              setUseNewAddress(false);
                              const defaultAddr = savedAddresses.find(a => a.is_default) || savedAddresses[0];
                              setAddress({
                                full_name: defaultAddr.name,
                                phone: defaultAddr.phone,
                                email: user?.email || '',
                                flat_no: defaultAddr.flat_no || '',
                                address_line1: defaultAddr.street,
                                address_line2: '',
                                landmark: defaultAddr.landmark || '',
                                city: defaultAddr.city,
                                state: defaultAddr.state,
                                pincode: defaultAddr.zip
                              });
                            }}
                            style={{ alignSelf: 'flex-start', background: 'none', border: 'none', color: 'var(--gold-dark)', textDecoration: 'underline', cursor: 'pointer', fontSize: '14px', marginBottom: '-8px' }}
                          >
                            ← Back to Saved Addresses
                          </button>
                        )}
                        <Input id="full_name" label="Full Name" value={address.full_name} onChange={(e) => setAddress({...address, full_name: e.target.value})} />
                        
                        <div>
                          <Input 
                            id="phone" 
                            label="Phone Number (10-digit Indian)" 
                            type="tel" 
                            maxLength={10}
                            value={address.phone} 
                            onChange={(e) => {
                              const val = e.target.value.replace(/\D/g, '');
                              if (val.length <= 10) setAddress({...address, phone: val});
                            }} 
                          />
                          {address.phone && !/^[6-9]\d{9}$/.test(address.phone) && (
                            <p style={{ fontSize: '11px', color: '#EF4444', marginTop: '4px' }}>Please enter a valid 10-digit Indian mobile number.</p>
                          )}
                        </div>

                        <Input id="flat_no" label="Flat/House/Building No. *" value={address.flat_no} onChange={(e) => setAddress({...address, flat_no: e.target.value})} />
                        <Input id="address_line1" label="Street/Area *" value={address.address_line1} onChange={(e) => setAddress({...address, address_line1: e.target.value})} />
                        <Input id="landmark" label="Landmark (Optional)" value={address.landmark} onChange={(e) => setAddress({...address, landmark: e.target.value})} />
                        
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }} className="responsive-2col">
                          <Input id="city" label="City" value={address.city} onChange={(e) => setAddress({...address, city: e.target.value})} />
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <label className="label-caps" style={{ fontSize: '11px', color: 'var(--muted)' }}>State</label>
                            <select
                              value={address.state}
                              onChange={(e) => setAddress({...address, state: e.target.value})}
                              className="input-box"
                              style={{ paddingRight: '16px', background: 'transparent' }}
                            >
                              <option value="">Select State</option>
                              {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                          </div>
                        </div>
                        
                        <Input id="pincode" label="PIN Code" type="text" maxLength={6} value={address.pincode} onChange={(e) => setAddress({...address, pincode: e.target.value})} />
                      </>
                    )}
                  </div>
                </>
              )}

              {/* STEP: REVIEW */}
              {currentStep === 'review' && (
                <>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', color: 'var(--ember)', marginBottom: '32px', paddingBottom: '24px', borderBottom: '1px solid var(--border-color)', margin: 0 }}>
                    Review Your Order
                  </h2>
                  
                  <div style={{ marginBottom: '40px' }}>
                    {items.map(({ product, selectedScent, selectedColor, quantity }, index) => (
                      <div key={`review-${product.id}-${index}`} style={{ display: 'flex', gap: '24px', paddingBottom: '24px', marginBottom: '24px', borderBottom: '1px solid var(--border-color)' }}>
                        <div style={{ position: 'relative', width: '80px', aspectRatio: '1', background: 'var(--cream)', border: '1px solid var(--border-color)', borderRadius: '12px', overflow: 'hidden' }}>
                          {product.image ? (
                            <Image src={product.image || ''} alt={product.name} fill style={{ objectFit: 'cover' }} />
                          ) : (
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', fontSize: '1.5rem' }}>🕯️</div>
                          )}
                        </div>
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                          <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: 'var(--ember)', margin: '0 0 4px' }}>{product.name}</p>
                          {(selectedScent || selectedColor) && (
                            <div style={{ marginTop: '2px', marginBottom: '8px', fontSize: '10px', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                              {selectedScent} {selectedScent && selectedColor && '•'} {selectedColor}
                            </div>
                          )}
                          <p className="label-caps" style={{ color: 'var(--muted)', fontSize: '10px', margin: 0 }}>Qty: {quantity}</p>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                          <p style={{ fontSize: '1.1rem', color: 'var(--ember)', margin: 0 }}>₹{(product.price * quantity).toFixed(2)}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div style={{ background: 'var(--cream)', padding: '24px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                      <p className="label-caps" style={{ color: 'var(--gold-dark)', fontSize: '10px', margin: 0 }}>Shipping to</p>
                      <button onClick={() => setCurrentStep('shipping')} style={{ fontSize: '12px', color: 'var(--ember)', textDecoration: 'underline', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>Edit</button>
                    </div>
                    <p style={{ fontSize: '15px', color: 'var(--ember)', fontWeight: 500, margin: '0 0 4px' }}>{address.full_name}</p>
                    <p style={{ fontSize: '14px', color: 'var(--muted)', margin: 0 }}>{address.address_line1}{address.address_line2 ? ', ' + address.address_line2 : ''}</p>
                    <p style={{ fontSize: '14px', color: 'var(--muted)', margin: 0 }}>{address.city}, {address.state} — {address.pincode}</p>
                    <p style={{ fontSize: '14px', color: 'var(--muted)', marginTop: '8px', marginBottom: 0 }}>Phone: {address.phone}</p>
                  </div>
                </>
              )}

              {/* STEP: PAYMENT / FINAL CONFIRMATION */}
              {currentStep === 'payment' && (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px', paddingBottom: '24px', borderBottom: '1px solid var(--border-color)' }}>
                    <span style={{ fontSize: '24px' }}>💬</span>
                    <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', color: 'var(--ember)', margin: 0 }}>Order via WhatsApp</h2>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '24px', background: 'rgba(37, 211, 102, 0.08)', border: '1px solid rgba(37, 211, 102, 0.3)', borderRadius: '12px', marginBottom: '32px' }}>
                    <div style={{ width: '56px', height: '56px', background: '#25D366', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <span style={{ color: '#fff', fontSize: '24px' }}>📱</span>
                    </div>
                    <div>
                      <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: 'var(--ember)', margin: '0 0 4px', fontWeight: 600 }}>Direct WhatsApp Ordering</p>
                      <p style={{ fontSize: '13px', color: 'var(--muted)', margin: 0 }}>Clicking below will save your order and open WhatsApp with your itemized invoice pre-filled.</p>
                    </div>
                  </div>

                  <div style={{ padding: '20px', background: 'var(--cream)', borderRadius: '12px', border: '1px solid var(--border-color)', textAlign: 'center', fontSize: '13px', color: 'var(--muted)' }}>
                    ✅ Instant order confirmation &amp; direct communication with our studio.
                  </div>

                  {paymentError && (
                    <div style={{ marginTop: '16px', padding: '16px', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', fontSize: '13px', color: '#dc2626', textAlign: 'center' }}>
                      {paymentError}
                    </div>
                  )}
                </>
              )}

            </div>

            {/* Right: Order Summary */}
            <div
              className="order-summary-box"
              style={{
                background: 'var(--cream-high)',
                padding: '32px',
                borderRadius: '16px',
                border: '1px solid var(--border-color)',
                position: 'sticky',
                top: '100px',
              }}
            >
              <h2 style={{ fontSize: '18px', fontWeight: 400, color: 'var(--ember)', marginBottom: '16px', fontFamily: 'var(--font-display)', marginTop: 0 }}>
                {currentStep === 'cart' ? 'Promo code' : 'Order Summary'}
              </h2>

              {/* Promo Code Input */}
              {currentStep === 'cart' && (
                <div style={{ display: 'flex', background: 'var(--cream)', border: '1px solid var(--border-color)', borderRadius: '999px', padding: '4px', paddingLeft: '16px', marginBottom: '32px', alignItems: 'center' }}>
                  <input
                    type="text"
                    placeholder="Type here..."
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value.toUpperCase())}
                    style={{
                      flex: 1,
                      border: 'none',
                      background: 'transparent',
                      outline: 'none',
                      fontSize: '13px',
                      color: 'var(--ember)',
                      minWidth: 0,
                      width: '100%'
                    }}
                  />
                  <button
                    onClick={() => { if (coupon === 'LUME10') setCouponApplied(true); }}
                    style={{
                      background: 'var(--ember)',
                      color: 'var(--cream)',
                      border: 'none',
                      borderRadius: '999px',
                      padding: '8px 24px',
                      fontSize: '12px',
                      fontWeight: 500,
                      cursor: 'pointer'
                    }}
                  >
                    Apply
                  </button>
                </div>
              )}
              {currentStep === 'cart' && couponApplied && <p style={{ fontSize: '12px', color: 'var(--gold-dark)', marginTop: '-24px', marginBottom: '24px', fontWeight: 500 }}>✓ LUME10 applied — 10% off!</p>}

              {/* List items if we are in shipping or payment (compact view) */}
              {currentStep !== 'cart' && currentStep !== 'review' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', paddingBottom: '24px', marginBottom: '24px', borderBottom: '1px solid var(--border-color)' }}>
                  {items.map(({ product, quantity }, index) => (
                    <div key={`summary-${product.id}-${index}`} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                      <span style={{ color: 'var(--muted)', flex: 1, paddingRight: '16px' }} className="line-clamp-1">{product.name} × {quantity}</span>
                      <span style={{ color: 'var(--ember)' }}>₹{(product.price * quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Totals */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                  <span style={{ color: 'var(--muted)' }}>Subtotal</span>
                  <span style={{ color: 'var(--ember)' }}>₹{subtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                    <span style={{ color: 'var(--gold-dark)' }}>Discount</span>
                    <span style={{ color: 'var(--gold-dark)' }}>-₹{discount.toFixed(2)}</span>
                  </div>
                )}
                {currentStep !== 'cart' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span style={{ color: 'var(--muted)' }}>
                        Delivery Charge
                        {calculatingShipping && <span style={{ marginLeft: '6px', fontSize: '11px', color: 'var(--gold-dark)' }}>(calculating...)</span>}
                      </span>
                      <span style={{ color: shipping === 0 ? 'var(--gold-dark)' : 'var(--ember)', fontWeight: shipping === 0 ? 600 : 500 }}>
                        {calculatingShipping ? '...' : shipping === 0 ? 'Free' : `₹${shipping.toFixed(2)}`}
                      </span>
                    </div>
                    {shippingInfo && !calculatingShipping && (
                      <div style={{ fontSize: '11px', color: 'var(--muted)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span>{shippingInfo.courierName}</span>
                        <span>Est: {shippingInfo.estimatedDays}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '24px', marginBottom: '32px' }}>
                <span style={{ fontWeight: 400, color: 'var(--ember)', fontSize: '18px', fontFamily: 'var(--font-display)' }}>Total</span>
                <span style={{ fontSize: '24px', fontWeight: 400, color: 'var(--ember)', fontFamily: 'var(--font-display)' }}>
                  ₹{total.toFixed(2)}
                </span>
              </div>

              {currentStep === 'cart' && (
                <button 
                  onClick={() => setCurrentStep('shipping')}
                  style={{ width: '100%', background: 'var(--ember)', color: 'var(--cream)', border: 'none', borderRadius: '8px', padding: '16px', fontSize: '13px', fontWeight: 500, cursor: 'pointer', textTransform: 'uppercase', letterSpacing: '0.05em' }}
                >
                  Continue to Shipping
                </button>
              )}

              {currentStep === 'shipping' && (
                <button 
                  onClick={() => setCurrentStep('review')}
                  disabled={!isAddressValid}
                  style={{ width: '100%', background: 'var(--ember)', color: 'var(--cream)', border: 'none', borderRadius: '8px', padding: '16px', fontSize: '13px', fontWeight: 500, cursor: isAddressValid ? 'pointer' : 'not-allowed', opacity: isAddressValid ? 1 : 0.5, textTransform: 'uppercase', letterSpacing: '0.05em' }}
                >
                  Continue to Review
                </button>
              )}

              {currentStep === 'review' && (
                <button 
                  onClick={() => setCurrentStep('payment')}
                  style={{ width: '100%', background: 'var(--ember)', color: 'var(--cream)', border: 'none', borderRadius: '8px', padding: '16px', fontSize: '13px', fontWeight: 500, cursor: 'pointer', textTransform: 'uppercase', letterSpacing: '0.05em' }}
                >
                  Continue to Final Confirmation
                </button>
              )}

              {currentStep === 'payment' && (
                <button 
                  onClick={handleWhatsAppCheckout}
                  disabled={loading}
                  style={{ width: '100%', background: '#25D366', color: '#fff', border: 'none', borderRadius: '8px', padding: '16px', fontSize: '14px', fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1, letterSpacing: '0.03em', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                >
                  <span style={{ fontSize: '18px' }}>💬</span>
                  {loading ? 'Processing Order...' : 'Place Order on WhatsApp'}
                </button>
              )}
            </div>
          </div>
        )}
      </main>

      <style>{`
        @media (max-width: 1024px) {
          .cart-grid {
            grid-template-columns: 1fr !important;
          }
          .order-summary-box {
            position: static !important;
          }
        }
        @media (max-width: 640px) {
          .stepper-container {
            gap: 8px !important;
            padding: 24px 16px !important;
          }
          .stepper-container > div {
            font-size: 12px !important;
          }
          .stepper-container svg {
            width: 12px !important;
            height: 12px !important;
          }
          .cart-headers {
            display: none !important;
          }
          .cart-left-box {
            padding: 20px !important;
          }
          .order-summary-box {
            padding: 20px !important;
          }
          .cart-row {
            grid-template-columns: 1fr auto !important;
            grid-template-rows: auto auto !important;
            row-gap: 16px !important;
            column-gap: 16px !important;
          }
          .cart-row > div:nth-child(1) {
            grid-column: 1 / 2;
            grid-row: 1 / 2;
          }
          .cart-row > div:nth-child(2) {
            grid-column: 1 / 2;
            grid-row: 2 / 3;
            justify-content: flex-start !important;
          }
          .cart-row > div:nth-child(3) {
            grid-column: 2 / 3;
            grid-row: 2 / 3;
            text-align: right !important;
          }
          .cart-row > div:nth-child(4) {
            grid-column: 2 / 3;
            grid-row: 1 / 2;
            align-items: flex-start !important;
            justify-content: flex-end !important;
          }
          .responsive-2col {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
