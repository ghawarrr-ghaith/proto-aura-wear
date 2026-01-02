import React from 'react';
import { Order } from '../../types';
import { Card, Badge, Button } from '../ui';

interface OrdersListProps {
    orders: Order[];
}

const OrdersList: React.FC<OrdersListProps> = ({ orders }) => {
    return (
        <div className="space-y-8 animate-fade-in">
            <h3 className="text-xl font-light text-gray-900 tracking-wide uppercase mb-6">Order History</h3>
            {orders.map((order) => (
                <Card key={order.id} hover>
                    <div className="flex flex-col md:flex-row justify-between mb-6 pb-6 border-b border-gray-50">
                        <div className="space-y-1">
                            <p className="font-medium text-gray-900">{order.id}</p>
                            <p className="text-sm text-gray-500">{order.date}</p>
                        </div>
                        <div className="mt-4 md:mt-0 text-right space-y-1">
                            <p className="font-medium text-gray-900">${order.total.toFixed(2)}</p>
                            <Badge variant={order.status === 'Delivered' ? 'success' : order.status === 'Cancelled' ? 'warning' : 'info'}>
                                {order.status}
                            </Badge>
                        </div>
                    </div>
                    <div className="space-y-4">
                        {order.items.map((item, idx) => (
                            <div key={idx} className="flex items-center">
                                <img src={item.image} alt={item.name} className="h-16 w-16 object-cover bg-gray-100" />
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-900">{item.name}</p>
                                    <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-6 pt-4 border-t border-gray-50 flex justify-end">
                        <Button
                            variant="ghost"
                            size="sm"
                            className="!p-0"
                        >
                            View Details
                        </Button>
                    </div>
                </Card>
            ))}
        </div>
    );
};

export default OrdersList;
