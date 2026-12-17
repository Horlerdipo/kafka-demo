export const KAFKA_TOPICS = {
    //User related events
    USER_REGISTERED: 'user.registered', 
    USER_LOGIN: 'user.login',
    PASSWORD_RESET_REQUESTED: 'user.password-reset-requested',
    PASSWORD_RESET_COMPLETED: 'user.password-reset-completed',

    //Events related events
    EVENT_CREATED: 'event.created', 
    EVENT_UPDATED: 'event.updated',
    EVENT_CANCELLED: 'event.cancelled',

    //Ticket related events
    TICKET_PURCHASED: 'ticket.purchased', 
    TICKET_REFUNDED: 'ticket.refunded',
    TICKET_CHECKED_IN: 'ticket.checked-in',

    //Payment related events
    PAYMENT_COMPLETED: 'payment.completed', 
    PAYMENT_FAILED: 'payment.failed',
} as const; 

export type KafkaTopics = typeof KAFKA_TOPICS[keyof typeof KAFKA_TOPICS];