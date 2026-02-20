// @ts-expect-error | It works during runtime and the file pathing is correct
import '../styles/EventCard.css';

// @ts-expect-error | It works during runtime and the file pathing is correct
import '../styles/TicketCounter.css';
import { TicketCounter } from './TicketCounter';

interface Event {
    id: number;
    title: string;
    date: string;
    location: string;
    description: string;
    availableTickets: number;
    price: number;
    category?: string;
}

interface EventCardProps {
    event: Event;
}

export function EventCard({ event }: EventCardProps) {
    const formatPrice = (price: number): string => {
        return price === 0 ? 'Free' : `$${price}`;
    };

    const formatDate = (dateString: string): string => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            weekday: 'short', 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        });
    };

    return (
        <div className="event-card">
            <div className="event-card-header">
                <h3 className="event-title">{event.title}</h3>
                {event.category && <span className="event-category">{event.category}</span>}
            </div>
            
            <div className="event-card-body">
                <div className="event-detail">
                    <span className="event-label">Date:</span>
                    <span className="event-value">{formatDate(event.date)}</span>
                </div>
                
                <div className="event-detail">
                    <span className="event-label">Venue:</span>
                    <span className="event-value">{event.location}</span>
                </div>
                
                <div className="event-detail">
                    <span className="event-label">Price:</span>
                    <span className="event-price">{formatPrice(event.price)}</span>
                </div>
            </div>
            
            <TicketCounter 
                eventId={event.id} 
                eventTitle={event.title}
                maxTickets={event.availableTickets} 
                price={event.price} 
            />
        </div>
    );
}
