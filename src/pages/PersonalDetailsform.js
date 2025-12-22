// PersonalDetailsForm.jsx
import React, { useState } from 'react';
import './PersonalDetails.css';

const PersonalDetailsForm = () => {
  const [formData, setFormData] = useState({
    monitoringNo: '',
    monitoringDate: '',
    title: 'Mr',
    firstName: 'Nilay',
    lastName: 'Hca',
    email: 'testbeta1701+n3@gmail.com',
    address1: '123 Main street',
    address2: '',
    city: 'New York',
    postCode: '10016',
    mobile: '12345678909',
    homePhone: '',
    nationalInsurance: '4444',
    nisccNumber: '',
    drivingLicense: 'True',
    licenseExpiry: '14/05/2035',
    hasCar: 'True',
    penaltyPoints: 'False',
    restrictionsNI: 'True',
    restrictionDetails: 'test',
    kinName: 'John',
    kinRelationship: 'Friend',
    kinAddress1: '63 west side',
    kinAddress2: '',
    kinCity: 'New York',
    kinPostCode: '10016',
    kinContact: '5414155445',
    whyChosen: 'A "demo" paragraph, meant for demonstration or showcasing...',
  });

const [entries, setEntries] = useState([
    {
      id: 1,
      school: "AECI Charter High School",
      qualification: "85",
    },
  ]);

  const addNewEntry = () => {
    setEntries([
      ...entries,
      {
        id: entries.length + 1,
        school: "",
        qualification: "",
      },
    ]);
  };

  const updateEntry = (id, field, value) => {
    setEntries(
      entries.map((entry) =>
        entry.id === id ? { ...entry, [field]: value } : entry
      )
    );
  };

  const deleteEntry = (id) => {
    if (entries.length === 1) {
      alert("At least one education entry is required.");
      return;
    }
    setEntries(entries.filter((entry) => entry.id !== id));
  };
  const [whyChosen, setWhyChosen] = useState('Your initial text here');
  

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="form-container">
      {/* Office Use Only */}
      <div className="section">
        <h3 className="section-title">Office Use Only</h3>
        <div className="grid-2">
          <input type="text" placeholder="Enter Monitoring No" name="monitoringNo" value={formData.monitoringNo} onChange={handleChange} />
          <input type="text" placeholder="Monitoring Date" readOnly value={formData.monitoringDate} className="datepicker" />
        </div>
      </div>

      {/* Profile Photo & Personal Info */}
      <div className="section">
        <div className="profile-section">
          <img src="https://via.placeholder.com/100" alt="profile" className="profile-img" />
          <div className="upload-section">
            <label className="upload-btn">Upload New Photo
              <input type="file" accept="image/*" hidden />
            </label>
            <p className="text-sm text-gray-600">Allowed JPG, JPEG or PNG. Max size of 800K</p>
          </div>
        </div>

        <div className="grid-2">
          <select name="title" value={formData.title} onChange={handleChange}>
            <option>Mr</option>
            <option>Mrs</option>
            <option>Ms</option>
          </select>

          <div className="name-grid">
            <input type="text" placeholder="First Name*" name="firstName" value={formData.firstName} onChange={handleChange} />
            <input type="text" placeholder="Last Name*" name="lastName" value={formData.lastName} onChange={handleChange} />
          </div>

          <input type="email" placeholder="Email*" name="email" value={formData.email} onChange={handleChange} />
          <div className="hidden md:block"></div>

          <input type="text" placeholder="Address Line 1*" name="address1" value={formData.address1} onChange={handleChange} />
          <input type="text" placeholder="Address Line 2" name="address2" value={formData.address2} onChange={handleChange} />
          <input type="text" placeholder="City*" name="city" value={formData.city} onChange={handleChange} />
          <input type="text" placeholder="Post Code*" name="postCode" value={formData.postCode} onChange={handleChange} />
          <input type="text" placeholder="Telephone Mobile*" name="mobile" value={formData.mobile} onChange={handleChange} />
          <input type="text" placeholder="Telephone Home" name="homePhone" value={formData.homePhone} onChange={handleChange} />
          <input type="text" placeholder="National Insurance*" name="nationalInsurance" value={formData.nationalInsurance} onChange={handleChange} />
          <input type="text" placeholder="NISCC Registration number" name="nisccNumber" value={formData.nisccNumber} onChange={handleChange} />
        </div>

        {/* Driving & Restrictions */}
        <div className="radio-group-grid">
          <div>
            <label>Current Driving Licence? *</label>
            <div className="radio-row">
              <label><input type="radio" name="drivingLicense" value="True" checked={formData.drivingLicense === 'True'} onChange={handleChange} /> Yes</label>
              <label><input type="radio" name="drivingLicense" value="False" checked={formData.drivingLicense === 'False'} onChange={handleChange} /> No</label>
            </div>
          </div>
          <div>
            <input type="text" placeholder="Expiry Date *" readOnly value={formData.licenseExpiry} className="datepicker" />
          </div>
        </div>

        <div className="radio-group-grid">
          <div>
            <label>Do you have access to a car? *</label>
            <div className="radio-row">
              <label><input type="radio" name="hasCar" value="True" checked={formData.hasCar === 'True'} onChange={handleChange} /> Yes</label>
              <label><input type="radio" name="hasCar" value="False" checked={formData.hasCar === 'False'} onChange={handleChange} /> No</label>
            </div>
          </div>
          <div>
            <label>Have you Penalty points? *</label>
            <div className="radio-row">
              <label><input type="radio" name="penaltyPoints" value="True" checked={formData.penaltyPoints === 'True'} onChange={handleChange} /> Yes</label>
              <label><input type="radio" name="penaltyPoints" value="False" checked={formData.penaltyPoints === 'False'} onChange={handleChange} /> No</label>
            </div>
          </div>
        </div>

        <div className="radio-group-grid">
          <div>
            <label>Are there any restrictions on you taking up work in the NI? *</label>
            <div className="radio-row">
              <label><input type="radio" name="restrictionsNI" value="True" checked={formData.restrictionsNI === 'True'} onChange={handleChange} /> Yes</label>
              <label><input type="radio" name="restrictionsNI" value="False" checked={formData.restrictionsNI === 'False'} onChange={handleChange} /> No</label>
            </div>
          </div>
          <textarea placeholder="Please provide further information *" name="restrictionDetails" value={formData.restrictionDetails} onChange={handleChange} rows="4" />
        </div>
      </div>

      {/* Next of Kin */}
      <div className="section">
        <h3 className="section-title">Next of Kin</h3>
        <div className="grid-2">
          <input type="text" placeholder="Name*" name="kinName" value={formData.kinName} onChange={handleChange} />
          <input type="text" placeholder="Relationship*" name="kinRelationship" value={formData.kinRelationship} onChange={handleChange} />
          <input type="text" placeholder="Address Line 1*" name="kinAddress1" value={formData.kinAddress1} onChange={handleChange} />
          <input type="text" placeholder="Address Line 2" name="kinAddress2" value={formData.kinAddress2} onChange={handleChange} />
          <input type="text" placeholder="City*" name="kinCity" value={formData.kinCity} onChange={handleChange} />
          <input type="text" placeholder="Post Code*" name="kinPostCode" value={formData.kinPostCode} onChange={handleChange} />
          <input type="text" placeholder="Contact Number*" name="kinContact" value={formData.kinContact} onChange={handleChange} />
        </div>
      </div>

    
    <div className="education-qualification">
      <div className="header">
        <h3>Education & Qualification</h3>
        <button onClick={addNewEntry} className="add-more-btn">
          Add More <i className="tabler-plus"></i>
        </button>
      </div>

      {entries.map((entry, index) => (
        <div key={entry.id} className="entry">
          <div className="entry-header">
            <div className="entry-number">
              <h2>{index + 1}</h2>
            </div>
            {entries.length > 1 && (
              <button
                onClick={() => deleteEntry(entry.id)}
                className="delete-btn"
                title="Delete this entry"
              >
                <i className="tabler-trash"></i>
              </button>
            )}
          </div>

          <div className="fields">
            <div className="field">
              <label>Schools/Higher education</label>
              <div className="input-wrapper">
                <input
                  type="text"
                  value={entry.school}
                  onChange={(e) => updateEntry(entry.id, "school", e.target.value)}
                  placeholder="Enter school or institution"
                />
              </div>
            </div>

            <div className="field">
              <label>Qualifications gained</label>
              <div className="input-wrapper">
                <input
                  type="text"
                  value={entry.qualification}
                  onChange={(e) => updateEntry(entry.id, "qualification", e.target.value)}
                  placeholder="Enter qualification or grade"
                />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>

      <div className="healthcare-container">
      <div className="healthcare-header">
        <h3>Health Care Training</h3>
        <button onClick={addNewEntry} className="add-more-btn">
          Add More +
        </button>
      </div>

      {entries.map((entry, index) => (
        <div key={entry.id} className="training-entry">
          <div className="entry-number">
            <h2>{index + 1}</h2>
          </div>

          <div className="training-fields-1">
            <div className="field-1">
              <label>Associated Training</label>
              <input
                type="text"
                value={entry.training}
                onChange={(e) => updateEntry(entry.id, "training", e.target.value)}
                placeholder="Enter associated training"
              />
            </div>

            <div className="field-1">
              <label>Qualifications Gained</label>
              <input
                type="text"
                value={entry.qualification}
                onChange={(e) => updateEntry(entry.id, "qualification", e.target.value)}
                placeholder="Enter qualifications gained"
              />
            </div>
          </div>

          {entries.length > 1 && (
            <button
              onClick={() => deleteEntry(entry.id)}
              className="delete-btn"
            >
              ×
            </button>
          )}
        </div>
      ))}

      <div className="why-chosen-section">
        <label className="why-label">
          In less then 50 words please mention the reason why you have chosen this position and what strengths you would bring to this post
        </label>
        <div className="why-input-wrapper">
          <input
            type="text"
            value={whyChosen}
            onChange={(e) => setWhyChosen(e.target.value)}
            placeholder="Enter your reason (less than 50 words)"
          />
        </div>
      </div>
    </div>
    





      <div className="submit-section">
        
        <button className="submit-btn">Submit</button>
      </div>
    </div>
  );
};

export default PersonalDetailsForm;