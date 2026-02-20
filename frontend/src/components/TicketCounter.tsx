// @ts-expect-error | It works during runtime and the file pathing is correct
import '../styles/TicketCounter.css';
import { useState } from 'react';

interface TicketCounterProps {
  eventId: number;
  eventTitle: string;
  maxTickets: number;
  price: number;
  onPurchase?: (quantity: number) => void;
}

interface ProblemDetails {
  type: string;
  title: string;
  detail: string;
  status: number;
  instance?: string;
}

export function TicketCounter({ eventId, eventTitle, maxTickets, price, onPurchase }: TicketCounterProps) {
  const [quantity, setQuantity] = useState(0);
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [error, setError] = useState<ProblemDetails | null>(null);

  const increment = () => {
    if (quantity < maxTickets) {
      setQuantity(q => q + 1);
      setError(null);
    }
  };

  const decrement = () => {
    if (quantity > 0) {
      setQuantity(q => q - 1);
      setError(null);
    }
  };

  const purchase = async () => {
    if (quantity === 0) return;

    setIsPurchasing(true);
    setError(null);

    try {
      const response = await fetch(`/api/events/${eventId}/purchase`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity }),
      });

      if (!response.ok) {
        const problem: ProblemDetails = await response.json();
        setError(problem);
        return;
      }

      // Success
      setQuantity(0);
      onPurchase?.(quantity);
    } catch {     //Uses RFC 9457 Standards, I had to remove (err) as it was casuing an error
      setError({
        type: 'https://tools.ietf.org/html/rfc9457',
        title: 'Network Error',
        detail: 'Failed to connect to the server',
        status: 0,
      });
    } finally {
      setIsPurchasing(false);
    }
  };

  const total = quantity * price;

  return (
    <div className="ticket-counter">
      <div className="counter-controls">
        <button onClick={decrement} disabled={quantity === 0}>-</button>
        <span>{quantity}</span>
        <button onClick={increment} disabled={quantity === maxTickets}>+</button>
      </div>
      {quantity > 0 && (
        <p className="selection-message">
          {quantity} ticket{quantity > 1 ? 's' : ''} selected for {eventTitle}.
        </p>
      )}
      <div className="purchase-info">
        <p>Total: ${total.toFixed(2)}</p>
        <button onClick={purchase} disabled={quantity === 0 || isPurchasing}>
          {isPurchasing ? 'Purchasing...' : 'Buy Tickets'}
        </button>
      </div>
      {error && (
        <div className="error" role="alert">
          <h4>{error.title}</h4>
          <p>{error.detail}</p>
        </div>
      )}
    </div>
  );
}
