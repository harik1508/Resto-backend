const { Order, MenuItem, OrderItem } = require('../models');
const Stripe = require('stripe');
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

exports.createOrderAndPaymentIntent = async (req, res) => {
  try {
    const { items, userId } = req.body;
    let totalAmount = 0;

    // A map to hold the menuItem data to avoid repeated DB calls
    const menuItemMap = new Map();
    const itemIds = items.map(item => item.id);
    const menuItems = await MenuItem.findAll({ where: { id: itemIds } });
    menuItems.forEach(item => menuItemMap.set(item.id, item));

    for (const item of items) {
      const menuItem = menuItemMap.get(item.id);
      if (!menuItem) {
        return res.status(404).json({ message: `Menu item with ID ${item.id} not found` });
      }
      totalAmount += parseFloat(menuItem.price) * item.quantity;
    }

    const newOrder = await Order.create({
      UserId: userId,
      totalAmount: totalAmount,
      status: 'Pending',
    });

    for (const item of items) {
        const menuItem = menuItemMap.get(item.id);
        await OrderItem.create({
            OrderId: newOrder.id,
            MenuItemId: item.id,
            quantity: item.quantity,
            price: menuItem.price // Storing price at time of order
        });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(totalAmount * 100), // Amount in cents
      currency: 'usd',
      metadata: { orderId: newOrder.id },
    });

    newOrder.stripePaymentIntentId = paymentIntent.id;
    await newOrder.save();

    res.status(201).json({
      message: 'Order created and Payment Intent initiated.',
      orderId: newOrder.id,
      clientSecret: paymentIntent.client_secret,
    });

  } catch (error) {
    console.error("Error creating order:", error);
    res.status(500).json({ message: 'Error creating order', error: error.message });
  }
};
