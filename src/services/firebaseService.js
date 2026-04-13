                                                                 
                                                                  

const MOCK_HOSPITALS = [
  {
    id: 'h1',
    name: 'Central City Hospital',
    location: 'Manhattan, NY',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuChgH5jGWirlUf2bUKKJ8fMrA4VIipNsMEzHh2AlDmwlddHyvF7W4rrshP0X3b31vFzQuB28brgBmFCr-cYzoFSKt6-yULbpfo7J6azvuV7DfECP88S4zMWsq4kMsxeuTz9X0VNYcMTbFOq4oKzvFJsphOA3cqx6lV2Iy2bnwYw1tFH6ClUVlgVxglrvjXMyZjUb5vDwy8a8CL8_dmffQOkRy-vCyqZ6lGMNRjwa796Xnl1chIkATdzzH9YIzzWzYCeqCP14T6ogoiN',
    totalBeds: 450,
    availableBeds: 34,
    status: 'approved'
  },
  {
    id: 'h2',
    name: 'St. Mary’s Medical Center',
    location: 'Brooklyn, NY',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZxfepKPuK-5zqmTSVLHeDe3RzHOp8Wp4onQ-Y8Ss9F6i1RG6Ury-5HfUJFwb7ghuRwspdCumj1p1hP1t-742fLQGQNqeU4Hg9lP2gM9ibSmxMfQzFTmGlGyKu5O6hhJgMDJzFVojleBMqWxWkR2IV8Q9RChNKqvxoUsO43L5RwEQ22GxEhDtXHUR4iqM96IeFpb5PZ74cSGKpDDiZYEs8twI3aJin0B7BAZDv94QtbgxDx41XsoeyYepkrB-mRdBmzAgxdYbrN7N_',
    totalBeds: 320,
    availableBeds: 12,
    status: 'approved'
  },
  {
    id: 'h3',
    name: 'Metropolitan Health Hub',
    location: 'Queens, NY',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCC9VkF2sBmKgNp0CXRQ6a7LtxrPMtf3BG9dy-7YjST6mMYV0W5AMDY96uY1-YWQYeNYTzV9ucW6Gc15XIl98Qw5_U97vrBTfwMm_BMUg4hw2U2jAdmRFVFK1pY_uyCKUT0xtlCCuzc0Fo6YWImwPRUtn5b0ue1S-Im1R_cL4gJoQzaEtBKXL_7OfLtUl-7Fjg-riVHj-4dZ5Dd-Dmi6hHgJDQ78v7wxdeq6-nT_d0Gt85TtAIXd-BXnGtVvbsSSBr7TvOixsVgPsH_',
    totalBeds: 600,
    availableBeds: 82,
    status: 'approved'
  }
];

const MOCK_BEDS = [
  { id: 'b1', name: 'ICU-101', status: 'occupied', hospitalId: 'h1' },
  { id: 'b2', name: 'ICU-102', status: 'available', hospitalId: 'h1' },
  { id: 'b3', name: 'ER-201', status: 'cleaning', hospitalId: 'h1' },
  { id: 'b4', name: 'WARD-401', status: 'occupied', hospitalId: 'h1' },
];

const MOCK_PATIENTS = [
  { id: 'p1', name: 'John Doe', status: 'admitted', hospitalId: 'h1' },
  { id: 'p2', name: 'Jane Smith', status: 'pending', hospitalId: 'h1' },
];

export const firebaseService = {
              
  getHospitals: (callback) => {
                                
    setTimeout(() => callback(MOCK_HOSPITALS), 100);
    return () => {};                     
  },

  registerHospital: async (hospitalData) => {
    console.log('Mock: Registering hospital', hospitalData);
    return { id: 'new-h' };
  },

  approveHospital: async (hospitalId) => {
    console.log('Mock: Approving hospital', hospitalId);
    return { success: true };
  },

         
  getBeds: (hospitalId, callback) => {
    setTimeout(() => callback(MOCK_BEDS), 100);
    return () => {};
  },

  addBed: async (bedData) => {
    console.log('Mock: Adding bed', bedData);
    return { id: 'new-b' };
  },

  updateBedStatus: async (bedId, status) => {
    console.log('Mock: Updating bed', bedId, status);
    return { success: true };
  },

             
  getPatients: (hospitalId, callback) => {
    setTimeout(() => callback(MOCK_PATIENTS), 100);
    return () => {};
  },

  admitPatient: async (patientData) => {
    console.log('Mock: Admitting patient', patientData);
    return { id: 'new-p' };
  }
};
