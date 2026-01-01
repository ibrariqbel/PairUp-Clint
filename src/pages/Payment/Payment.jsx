import React from 'react';
import { useParams } from 'react-router-dom';

const Payment = () => {
  const { planId } = useParams();

  return (
    <div className="page payment">
      <h1>Payment</h1>
      <p>Processing payment for plan: {planId}</p>
    </div>
  );
};

export default Payment;
