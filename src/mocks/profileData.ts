import { UserProfile, Order } from '../types';

export const MOCK_USER: UserProfile = {
  name: "Alex Doe",
  email: "alex.doe@example.com",
  phone: "+1 (555) 123-4567",
  memberSince: "September 2023",
  address: {
    street: "123 Minimalism Ave, Apt 4B",
    city: "New York",
    state: "NY",
    zip: "10012",
    country: "United States"
  }
};

export const MOCK_ORDERS: Order[] = [
  {
    id: "#AUR-1024",
    date: "Feb 15, 2025",
    status: "Delivered",
    total: 120.00,
    items: [
      { name: "Essential Oversized Tee", quantity: 1, price: 35, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1780&auto=format&fit=crop" },
      { name: "Utility Cargo Pants", quantity: 1, price: 85, image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?q=80&w=1588&auto=format&fit=crop" }
    ]
  },
  {
    id: "#AUR-1025",
    date: "Feb 28, 2025",
    status: "Processing",
    total: 95.00,
    items: [
      { name: "Minimalist Sneaker", quantity: 1, price: 95, image: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?q=80&w=1625&auto=format&fit=crop" }
    ]
  }
];
