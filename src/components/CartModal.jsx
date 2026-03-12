import styles from './CartModal.module.css';

export default function CartModal({ cart, total, onRemove, onClose, onCheckout }) {
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>

        <div className={styles.header}>
          <div>
            <p className={styles.label}>YOUR ORDER</p>
            <h2 className={styles.title}>Cart</h2>
          </div>
          <button className={styles.closeBtn} onClick={onClose}>×</button>
        </div>

        {cart.length === 0 ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>🍽️</span>
            <p className={styles.emptyTitle}>Your cart is empty</p>
            <p className={styles.emptySub}>Start adding some delicious dishes!</p>
          </div>
        ) : (
          <>
            <div className={styles.items}>
              {cart.map(item => (
                <div key={item.name} className={styles.item}>
                  <div>
                    <p className={styles.itemName}>{item.name}</p>
                    <p className={styles.itemMeta}>x{item.qty} × ₹{item.price}</p>
                  </div>
                  <div className={styles.itemRight}>
                    <span className={styles.itemTotal}>₹{item.price * item.qty}</span>
                    <button
                      className={styles.removeBtn}
                      onClick={() => onRemove(item.name)}
                    >✕</button>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.totalRow}>
              <span className={styles.totalLabel}>Total Amount</span>
              <span className={styles.totalAmount}>₹{total}</span>
            </div>

            <button className={styles.checkoutBtn} onClick={onCheckout}>
              🎉 Place Order
            </button>
          </>
        )}
      </div>
    </div>
  );
}
