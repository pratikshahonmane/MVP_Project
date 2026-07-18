import React from 'react';
import './ParameterForm.css';

const ParameterForm = ({ formData, setFormData, onAnalyze, loading }) => {
  const updateField = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="glass-card">
      <h5 className="card-title">Parameters</h5>
      <div className="form-grid">
        <div className="form-row">
          <div className="input-box">
            <label>Transaction ID</label>
            <input
              type="text"
              className="cyber-input"
              value={formData.transactionId}
              readOnly
            />
          </div>
          <div className="input-box">
            <label>User ID</label>
            <input
              type="text"
              className="cyber-input"
              placeholder="e.g. USER_99"
              value={formData.userId}
              onChange={(e) => updateField('userId', e.target.value)}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="input-box">
            <label>Amount (USD)</label>
            <input
              type="number"
              className="cyber-input"
              placeholder="0.00"
              value={formData.amount}
              onChange={(e) => updateField('amount', e.target.value)}
            />
          </div>
          <div className="input-box">
            <label>IP Address</label>
            <input
              type="text"
              className="cyber-input"
              value={formData.ipAddress}
              readOnly
            />
          </div>
        </div>

        <div className="form-row">
          <div className="input-box">
            <label>Location</label>
            <select
              className="cyber-input"
              value={formData.location}
              onChange={(e) => updateField('location', e.target.value)}
            >
              <option value="India">India</option>
              <option value="USA">USA</option>
              <option value="Canada">Canada</option>
              <option value="Malaysia">Malaysia</option>
              <option value="Singapore">Singapore</option>
               <option value="Singapore">Nigeria</option>
                <option value="Singapore">Venezuela</option>
                 <option value="Singapore">China</option>
                  <option value="Singapore">The Philippines</option>
                   <option value="Singapore">Romania</option>
                    <option value="Singapore">Morocco</option>
                    <option value="Singapore">Pakistan</option>

              
            </select>
          </div>
          <div className="input-box">
            <label>Device</label>
            <select
              className="cyber-input"
              value={formData.device}
              onChange={(e) => updateField('device', e.target.value)}
            >
              <option value="Mobile">Mobile</option>
              <option value="Desktop">Desktop</option>
              <option value="Tablet">Tablet</option>
              <option value="Unknown">Unknown</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="input-box">
            <label>Transaction Type</label>
            <select
              className="cyber-input"
              value={formData.type}
              onChange={(e) => updateField('type', e.target.value)}
            >
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="Payment">Payment</option>
              <option value="Withdrawal">Withdrawal</option>
              <option value="Deposit">Deposit</option>
            </select>
          </div>
          <div className="input-box">
            <label>Time of Day</label>
            <select
              className="cyber-input"
              value={formData.timeOfDay}
              onChange={(e) => updateField('timeOfDay', e.target.value)}
            >
              <option value="Business Hours">Business Hours</option>
              <option value="Off Hours">Off Hours</option>
              <option value="Evening">Evening</option>
              <option value="Night">Night</option>
            </select>
          </div>
        </div>

        <button className="submit-btn" onClick={onAnalyze} disabled={loading}>
          {loading ? 'PROCESSING...' : 'SUBMIT AUDIT'}
        </button>
      </div>
    </div>
  );
};

export default ParameterForm;
