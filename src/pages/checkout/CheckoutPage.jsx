// src/pages/checkout/CheckoutPage.jsx

import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, ListGroup, Form, Image as BootstrapImage } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import useCart from '../../hooks/useCart';
import useRazorpay from '../../hooks/useRazorpay';
import { getUserById } from '../../services/userService';
import { createOrder } from '../../services/orderService';
import { createPayment } from '../../services/paymentService';
import toast from 'react-hot-toast';
import AppSpinner from '../../components/common/AppSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';

// Helper to format currency
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount);
};

const CheckoutPage = () => {
  const { user } = useAuth();
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  const isRazorpayLoaded = useRazorpay();

  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [error, setError] = useState(null);

  // 1. Fetch user's addresses on load
  useEffect(() => {
    if (user?.id) {
      setIsLoading(true);
      getUserById(user.id)
        .then((response) => {
          const userAddresses = response.data.addresses || [];
          setAddresses(userAddresses);
          
          // Auto-select the default or first address
          const defaultAddress = userAddresses.find((a) => a.isDefault);
          if (defaultAddress) {
            setSelectedAddressId(defaultAddress.id);
          } else if (userAddresses.length > 0) {
            setSelectedAddressId(userAddresses[0].id);
          }
        })
        .catch((err) => {
          setError('Could not load your addresses.');
          console.error(err);
        })
        .finally(() => setIsLoading(false));
    }
  }, [user]);

  // 2. The main payment orchestration function
  const handlePlaceOrder = async () => {
    if (!selectedAddressId) {
      toast.error('Please select a shipping address.');
      return;
    }
    if (!isRazorpayLoaded) {
      toast.error('Payment gateway is still loading. Please wait a moment.');
      return;
    }

    setIsPlacingOrder(true);
    setError(null);
    const selectedAddress = addresses.find((a) => a.id === selectedAddressId);
    
    // Format address string for the order
    const addressString = `${selectedAddress.street}, ${selectedAddress.city}, ${selectedAddress.state} - ${selectedAddress.zipCode}, ${selectedAddress.country}`;

    try {
      // --- Step 1: Create Order in our backend ---
      const orderRequest = {
        userId: user.id,
        customerName: `${user.firstName} ${user.lastName}`,
        customerEmail: user.email,
        customerPhone: user.phone || 'NA',
        shippingAddress: addressString,
        billingAddress: addressString,
        paymentMethod: 'RAZORPAY',
        orderItems: cart.cartItems.map((item) => ({
          productId: item.productId,
          productName: item.productName,
          productImage: item.productImage,
          unitPrice: item.productPrice,
          quantity: item.quantity,
          sku: item.sku || `SKU-${item.productId}`, // SKU might not be in cart DTO
        })),
        // Tax/Shipping/Discount are calculated by your backend
      };

      const orderResponse = await createOrder(orderRequest);
      const order = orderResponse.data; // This is your OrderDto

      // --- Step 2: Create Payment in our backend ---
      const paymentData = {
        orderId: order.id,
        userId: user.id,
        amount: order.finalAmount, // Your backend calculated the final amount
        customerName: `${user.firstName} ${user.lastName}`,
        customerEmail: user.email,
        customerPhone: user.phone,
      };

      const paymentResponse = await createPayment(paymentData);
      // This is your PaymentResponse, which has Razorpay details
      const { razorpayKey, razorpayOrderId, amount, currency } = paymentResponse.data;

      // --- Step 3: Open Razorpay Payment Modal ---
      const options = {
        key: razorpayKey,
        amount: amount * 100, // Razorpay amount is in paise
        currency: currency,
        name: 'Myntra E-Commerce Clone',
        description: `Order ID: ${order.orderNumber}`,
        order_id: razorpayOrderId,
        handler: (response) => {
          // Payment Succeeded!
          // The backend callback will handle validation.
          // We just clear the cart and redirect to success.
          clearCart();
          toast.success('Payment Successful!');
          navigate(
            `/payment-success?order_id=${order.orderNumber}&payment_id=${response.razorpay_payment_id}`
          );
        },
        prefill: {
          name: `${user.firstName} ${user.lastName}`,
          email: user.email,
          contact: user.phone,
        },
        notes: {
          address: addressString,
          order_id: order.id,
        },
        theme: {
          color: '#E83E8C', // Myntra-like pink
        },
      };

      const rzp = new window.Razorpay(options);
      
      rzp.on('payment.failed', (response) => {
        // Payment Failed
        toast.error('Payment Failed. Please try again.');
        navigate(
          `/payment-failed?order_id=${order.orderNumber}&reason=${response.error.description}`
        );
      });
      
      rzp.open(); // Open the modal

    } catch (err) {
      toast.error(err.response?.data?.message || 'Order placement failed.');
      setError('Something went wrong. Please check your cart and try again.');
    } finally {
      setIsPlacingOrder(false);
    }
  };

  if (isLoading) return <AppSpinner />;

  return (
    <Container className="my-5">
      <Row className="g-5">
        {/* Left Column: Address & Summary */}
        <Col lg={8}>
          {/* Address Selection */}
          <Card className="shadow-sm border-0 mb-4">
            <Card.Body className="p-4">
              <h4 className="mb-3">Select Delivery Address</h4>
              {error && <ErrorAlert message={error} />}
              {addresses.length > 0 ? (
                <Form>
                  {addresses.map((address) => (
                    <Card key={address.id} className="mb-3">
                      <Card.Body>
                        <Form.Check type="radio" id={`address-${address.id}`}>
                          <Form.Check.Input
                            type="radio"
                            name="address"
                            value={address.id}
                            checked={selectedAddressId === address.id}
                            onChange={() => setSelectedAddressId(address.id)}
                          />
                          <Form.Check.Label>
                            <span className="fw-bold d-block">
                              {user.firstName} {user.lastName}
                              {address.isDefault && (
                                <Badge bg="secondary" className="ms-2">Default</Badge>
                              )}
                            </span>
                            <span className="text-muted">
                              {address.street}, {address.city}, {address.state} - {address.zipCode}
                            </span>
                          </Form.Check.Label>
                        </Form.Check>
                      </Card.Body>
                    </Card>
                  ))}
                </Form>
              ) : (
                <p className="text-muted">
                  No addresses found. Please add an address to your profile.
                </p>
              )}
              {/* "Add Address" button would go here */}
            </Card.Body>
          </Card>

          {/* Order Summary */}
          <Card className="shadow-sm border-0">
            <Card.Body className="p-4">
              <h4 className="mb-3">Order Summary</h4>
              <ListGroup variant="flush">
                {cart.cartItems.map(item => (
                  <ListGroup.Item key={item.productId} className="d-flex">
                    <BootstrapImage src={item.productImage} style={{ width: '60px' }} rounded />
                    <div className="ms-3">
                      <h6 className="mb-0">{item.productName}</h6>
                      <small className="text-muted">Qty: {item.quantity}</small>
                    </div>
                    <span className="ms-auto fw-bold">
                      {formatCurrency(item.productPrice * item.quantity)}
                    </span>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Card.Body>
          </Card>
        </Col>

        {/* Right Column: Price Details */}
        <Col lg={4}>
          <Card className="shadow-sm border-0 position-sticky" style={{ top: '100px' }}>
            <Card.Body className="p-4">
              <h4 className="mb-3">Price Details</h4>
              <hr />
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Total MRP</span>
                <span>{formatCurrency(cart.totalPrice)}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Convenience Fee</span>
                <span className="text-success">FREE</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between fw-bold fs-5">
                <span>Total Amount</span>
                <span>{formatCurrency(cart.totalPrice)}</span>
              </div>

              <div className="d-grid mt-4">
                <Button
                  variant="primary"
                  size="lg"
                  disabled={isPlacingOrder || isLoading || addresses.length === 0}
                  onClick={handlePlaceOrder}
                >
                  {isPlacingOrder ? (
                    <span
                      className="spinner-border spinner-border-sm"
                      role="status"
                      aria-hidden="true"
                    ></span>
                  ) : (
                    'CONFIRM AND PAY'
                  )}
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default CheckoutPage;