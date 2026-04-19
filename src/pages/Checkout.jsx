import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { toast } from 'react-toastify';
import { useCart } from '../context/CartContext';
import { formatPrice, calculateTax } from '../utils/helpers';
import styles from './Checkout.module.css';

// Form validation schema using yup
const schema = yup.object({
  name: yup.string().required('Full name is required'),
  email: yup.string().email('Invalid email address').required('Email is required'),
  phone: yup.string().required('Phone number is required').matches(/^[0-9+\-\s()]+$/, 'Invalid phone number'),
  address: yup.string().required('Address is required'),
  city: yup.string().required('City is required'),
  zip: yup.string().required('ZIP code is required'),
});

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, totalPrice, totalItems, clearCart } = useCart();

  const tax = calculateTax(totalPrice);
  const grandTotal = totalPrice + tax;

  // react-hook-form setup
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  // On valid form submit
  const onSubmit = () => {
    clearCart();
    toast.success('Order placed successfully! 🎉', {
      position: 'bottom-right',
      autoClose: 3000,
    });
    navigate('/');
  };

  if (cartItems.length === 0) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <p className={styles.empty}>Your cart is empty. <a href="/products">Shop Now</a></p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>Checkout</h1>

        <div className={styles.layout}>
          {/* Shipping Form */}
          <form onSubmit={handleSubmit(onSubmit)} className={styles.form} noValidate>
            <h2 className={styles.sectionTitle}>Shipping Details</h2>

            <div className={styles.field}>
              <label className={styles.label}>Full Name</label>
              <input
                {...register('name')}
                className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                placeholder="Parth Gupta"
              />
              {errors.name && <span className={styles.error}>{errors.name.message}</span>}
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Email Address</label>
              <input
                {...register('email')}
                type="email"
                className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                placeholder="parth@example.com"
              />
              {errors.email && <span className={styles.error}>{errors.email.message}</span>}
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Phone Number</label>
              <input
                {...register('phone')}
                type="tel"
                className={`${styles.input} ${errors.phone ? styles.inputError : ''}`}
                placeholder="+91 98765 43210"
              />
              {errors.phone && <span className={styles.error}>{errors.phone.message}</span>}
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Street Address</label>
              <input
                {...register('address')}
                className={`${styles.input} ${errors.address ? styles.inputError : ''}`}
                placeholder="123 Main Street"
              />
              {errors.address && <span className={styles.error}>{errors.address.message}</span>}
            </div>

            <div className={styles.row}>
              <div className={styles.field}>
                <label className={styles.label}>City</label>
                <input
                  {...register('city')}
                  className={`${styles.input} ${errors.city ? styles.inputError : ''}`}
                  placeholder="Mumbai"
                />
                {errors.city && <span className={styles.error}>{errors.city.message}</span>}
              </div>

              <div className={styles.field}>
                <label className={styles.label}>ZIP Code</label>
                <input
                  {...register('zip')}
                  className={`${styles.input} ${errors.zip ? styles.inputError : ''}`}
                  placeholder="400001"
                />
                {errors.zip && <span className={styles.error}>{errors.zip.message}</span>}
              </div>
            </div>

            <button type="submit" className={styles.submitBtn}>
              Place Order
            </button>
          </form>

          {/* Order Summary */}
          <div className={styles.summary}>
            <h2 className={styles.sectionTitle}>Order Summary</h2>

            <div className={styles.items}>
              {cartItems.map((item) => (
                <div key={item.id} className={styles.item}>
                  <img src={item.image} alt={item.title} className={styles.itemImg} />
                  <div className={styles.itemInfo}>
                    <p className={styles.itemTitle}>{item.title}</p>
                    <span className={styles.itemQty}>Qty: {item.quantity}</span>
                  </div>
                  <span className={styles.itemPrice}>
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className={styles.totals}>
              <div className={styles.totalRow}>
                <span>Subtotal ({totalItems} items)</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              <div className={styles.totalRow}>
                <span>Tax (10%)</span>
                <span>{formatPrice(tax)}</span>
              </div>
              <div className={styles.totalRow}>
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className={`${styles.totalRow} ${styles.grand}`}>
                <span>Total</span>
                <span>{formatPrice(grandTotal)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
