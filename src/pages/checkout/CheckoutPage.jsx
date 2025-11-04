// src/pages/checkout/CheckoutPage.jsx

import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, ListGroup, Form, Image as BootstrapImage, Badge } from 'react-bootstrap';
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

  useEffect(() => {
    if (user?.id) {
      setIsLoading(true);
      getUserById(user.id)
        .then((response) => {
          const userAddresses = response.data.addresses || [];
          setAddresses(userAddresses);
          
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
    const addressString = `${selectedAddress.street}, ${selectedAddress.city}, ${selectedAddress.state} - ${selectedAddress.zipCode}, ${selectedAddress.country}`;

    try {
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
          sku: item.sku || `SKU-${item.productId}`,
        })),
      };

      const orderResponse = await createOrder(orderRequest);
      const order = orderResponse.data;

      const paymentData = {
        orderId: order.id,
        userId: user.id,
        amount: order.finalAmount,
        customerName: `${user.firstName} ${user.lastName}`,
        customerEmail: user.email,
        customerPhone: user.phone,
      };

      const paymentResponse = await createPayment(paymentData);
      const { razorpayKey, razorpayOrderId, amount, currency } = paymentResponse.data;

      const options = {
        key: razorpayKey,
        amount: amount * 100,
        currency: currency,
        name: 'Wi-Shop',
        description: `Order #${order.orderNumber}`,
        image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImdyYWQiIHgxPSIwJSIgeTE9IjAlIiB4Mj0iMTAwJSIgeTI9IjEwMCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiM2NjdlZWE7c3RvcC1vcGFjaXR5OjEiIC8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdHlsZT0ic3RvcC1jb2xvcjojNzY0YmEyO3N0b3Atb3BhY2l0eToxIiAvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcng9IjE1IiBmaWxsPSJ1cmwoI2dyYWQpIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyNCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+V2k8L3RleHQ+PC9zdmc+',
        order_id: razorpayOrderId,
        handler: (response) => {
          clearCart();
          toast.success('Payment Successful! 🎉', {
            icon: '✅',
            style: {
              borderRadius: '10px',
              background: '#10b981',
              color: '#fff',
            },
          });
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
          color: '#667eea',
          backdrop_color: 'rgba(102, 126, 234, 0.1)'
        },
        modal: {
          ondismiss: () => {
            toast.error('Payment cancelled');
            setIsPlacingOrder(false);
          }
        }
      };

      const rzp = new window.Razorpay(options);
      
      rzp.on('payment.failed', (response) => {
        toast.error('Payment Failed. Please try again.', {
          icon: '❌',
          style: {
            borderRadius: '10px',
            background: '#ef4444',
            color: '#fff',
          },
        });
        navigate(
          `/payment-failed?order_id=${order.orderNumber}&reason=${response.error.description}`
        );
      });
      
      rzp.open();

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
      <div className="text-center mb-5">
        <div 
          className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
          style={{
            width: '80px',
            height: '80px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)'
          }}
        >
          <i className="bi bi-lock-fill text-white" style={{ fontSize: '36px' }}></i>
        </div>
        <h2 className="fw-bold mb-2">Secure Checkout</h2>
        <p className="text-muted">Complete your order with Wi-Shop Pay</p>
      </div>

      <Row className="g-4">
        <Col lg={8}>
          <Card 
            className="shadow-sm border-0 mb-4"
            style={{ borderRadius: '20px' }}
          >
            <Card.Body className="p-4">
              <h4 className="mb-4 d-flex align-items-center">
                <div 
                  className="rounded-circle d-flex align-items-center justify-content-center me-3"
                  style={{
                    width: '45px',
                    height: '45px',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white'
                  }}
                >
                  <i className="bi bi-geo-alt-fill"></i>
                </div>
                Delivery Address
              </h4>
              {error && <ErrorAlert message={error} />}
              {addresses.length > 0 ? (
                <div className="address-list">
                  {addresses.map((address, index) => (
                    <Card 
                      key={address.id} 
                      className="mb-3 border position-relative overflow-hidden"
                      style={{
                        borderRadius: '15px',
                        borderColor: selectedAddressId === address.id ? '#667eea' : '#e5e7eb',
                        borderWidth: selectedAddressId === address.id ? '2px' : '1px',
                        transition: 'all 0.3s ease',
                        animation: `fadeInUp 0.5s ease-out ${index * 0.1}s both`
                      }}
                    >
                      {address.isDefault && (
                        <Badge 
                          className="position-absolute top-0 end-0 m-3"
                          style={{
                            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                            borderRadius: '8px',
                            padding: '6px 12px',
                            fontSize: '11px'
                          }}
                        >
                          <i className="bi bi-star-fill me-1"></i>
                          Default
                        </Badge>
                      )}
                      <Card.Body className="p-3">
                        <Form.Check type="radio" id={`address-${address.id}`}>
                          <Form.Check.Input
                            type="radio"
                            name="address"
                            value={address.id}
                            checked={selectedAddressId === address.id}
                            onChange={() => setSelectedAddressId(address.id)}
                            style={{
                              width: '20px',
                              height: '20px',
                              cursor: 'pointer'
                            }}
                          />
                          <Form.Check.Label className="ms-3 w-100" style={{ cursor: 'pointer' }}>
                            <div className="d-flex align-items-start">
                              <i className="bi bi-house-door-fill me-2 mt-1" style={{ color: '#667eea', fontSize: '20px' }}></i>
                              <div>
                                <span className="fw-bold d-block mb-1" style={{ fontSize: '15px' }}>
                                  {user.firstName} {user.lastName}
                                </span>
                                <span className="text-muted d-block" style={{ fontSize: '14px' }}>
                                  {address.street}
                                </span>
                                <span className="text-muted d-block" style={{ fontSize: '14px' }}>
                                  {address.city}, {address.state} - {address.zipCode}
                                </span>
                                <span className="text-muted d-block" style={{ fontSize: '14px' }}>
                                  {address.country}
                                </span>
                              </div>
                            </div>
                          </Form.Check.Label>
                        </Form.Check>
                      </Card.Body>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center p-4">
                  <i className="bi bi-geo-alt text-muted" style={{ fontSize: '60px' }}></i>
                  <p className="text-muted mt-3">No addresses found. Please add an address to your profile.</p>
                </div>
              )}
            </Card.Body>
          </Card>

          <Card 
            className="shadow-sm border-0"
            style={{ borderRadius: '20px' }}
          >
            <Card.Body className="p-4">
              <h4 className="mb-4 d-flex align-items-center">
                <div 
                  className="rounded-circle d-flex align-items-center justify-content-center me-3"
                  style={{
                    width: '45px',
                    height: '45px',
                    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                    color: 'white'
                  }}
                >
                  <i className="bi bi-bag-check-fill"></i>
                </div>
                Order Items
              </h4>
              <ListGroup variant="flush">
                {cart.cartItems.map((item, index) => (
                  <ListGroup.Item 
                    key={item.productId} 
                    className="d-flex align-items-center py-3 border-0"
                    style={{
                      animation: `fadeInUp 0.5s ease-out ${index * 0.1}s both`
                    }}
                  >
                    <div 
                      className="rounded overflow-hidden me-3"
                      style={{ width: '70px', height: '70px' }}
                    >
                      <BootstrapImage 
                        src={item.productImage} 
                        style={{ 
                          width: '100%', 
                          height: '100%', 
                          objectFit: 'cover' 
                        }} 
                      />
                    </div>
                    <div className="flex-grow-1">
                      <h6 className="mb-1 fw-bold">{item.productName}</h6>
                      <small className="text-muted">Qty: {item.quantity}</small>
                    </div>
                    <span className="fw-bold" style={{ color: '#667eea', fontSize: '16px' }}>
                      {formatCurrency(item.productPrice * item.quantity)}
                    </span>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          <Card 
            className="shadow-sm border-0 sticky-top"
            style={{ 
              top: '100px',
              borderRadius: '20px',
              background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)'
            }}
          >
            <Card.Body className="p-4">
              <h4 className="mb-4 fw-bold d-flex align-items-center">
                <i className="bi bi-receipt-cutoff me-2" style={{ color: '#667eea' }}></i>
                Price Summary
              </h4>
              
              <div className="mb-3">
                <div className="d-flex justify-content-between mb-3 pb-3 border-bottom">
                  <span className="text-muted">Subtotal ({cart.totalItems} items)</span>
                  <span className="fw-semibold">{formatCurrency(cart.totalPrice)}</span>
                </div>
                <div className="d-flex justify-content-between mb-3 pb-3 border-bottom">
                  <span className="text-muted">Delivery Fee</span>
                  <span className="text-success fw-semibold">
                    <del className="text-muted me-2">{formatCurrency(99)}</del>
                    FREE
                  </span>
                </div>
              </div>
              
              <div 
                className="d-flex justify-content-between p-3 mb-4"
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  borderRadius: '12px',
                  color: 'white'
                }}
              >
                <span className="fw-bold fs-5">Total Amount</span>
                <span className="fw-bold fs-4">{formatCurrency(cart.totalPrice)}</span>
              </div>

              <div className="alert alert-success d-flex align-items-center mb-4" role="alert">
                <i className="bi bi-shield-check-fill me-2 fs-5"></i>
                <small className="fw-semibold">Safe and secure payments</small>
              </div>

              <div className="d-grid">
                <Button
                  size="lg"
                  disabled={isPlacingOrder || isLoading || addresses.length === 0}
                  onClick={handlePlaceOrder}
                  className="fw-bold py-3"
                  style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    border: 'none',
                    borderRadius: '15px',
                    fontSize: '16px',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 8px 20px rgba(102, 126, 234, 0.3)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-3px)';
                    e.currentTarget.style.boxShadow = '0 12px 30px rgba(102, 126, 234, 0.5)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 8px 20px rgba(102, 126, 234, 0.3)';
                  }}
                >
                  {isPlacingOrder ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-lock-fill me-2"></i>
                      PAY WITH WI-SHOP PAY
                    </>
                  )}
                </Button>
              </div>

              <div className="text-center mt-3">
                <small className="text-muted">
                  <i className="bi bi-shield-fill-check me-1"></i>
                  100% secure checkout
                </small>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </Container>
  );
};

export default CheckoutPage;