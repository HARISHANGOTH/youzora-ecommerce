const BusinessDetails = ({ formData, setFormData, next }) => {
  return (
    <div>
      <h2 className="text-xl font-bold mb-6 text-center">Business Details</h2>

      <div className="space-y-4">

        <input
          className="input-field"
          placeholder="Business Name"
          value={formData.businessName}
          onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
        />

        <input
          className="input-field"
          placeholder="Store URL (example: anha.youzora.com)"
          value={formData.storeUrl}
          onChange={(e) => setFormData({ ...formData, storeUrl: e.target.value })}
        />

        <input
          className="input-field"
          placeholder="GST Number"
          value={formData.gstNumber}
          onChange={(e) => setFormData({ ...formData, gstNumber: e.target.value })}
        />

        <input
          className="input-field"
          placeholder="PAN Number"
          value={formData.panNumber}
          onChange={(e) => setFormData({ ...formData, panNumber: e.target.value })}
        />

        <input
          className="input-field"
          placeholder="Business Email"
          value={formData.businessEmail}
          onChange={(e) => setFormData({ ...formData, businessEmail: e.target.value })}
        />

        <input
          className="input-field"
          placeholder="Business Phone"
          value={formData.businessPhone}
          onChange={(e) => setFormData({ ...formData, businessPhone: e.target.value })}
        />

        <textarea
          className="input-field h-28"
          placeholder="About Store"
          value={formData.aboutStore}
          onChange={(e) => setFormData({ ...formData, aboutStore: e.target.value })}
        />

        <div className="text-right">
          <button className="btn-primary" onClick={next}>
            Next →
          </button>
        </div>
      </div>
    </div>
  );
};

export default BusinessDetails;
