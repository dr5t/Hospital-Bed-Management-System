import { db } from "../firebase";
import { 
  collection, 
  addDoc, 
  getDocs, 
  onSnapshot, 
  query, 
  where, 
  doc, 
  updateDoc 
} from "firebase/firestore";

export const firebaseService = {
  // Hospitals
  getHospitals: (callback) => {
    const q = query(collection(db, "hospitals"));
    return onSnapshot(q, (snapshot) => {
      const hospitals = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(hospitals);
    });
  },

  registerHospital: async (hospitalData) => {
    return await addDoc(collection(db, "hospitals"), {
      ...hospitalData,
      status: 'pending',
      createdAt: new Date().toISOString()
    });
  },

  approveHospital: async (hospitalId) => {
    const hospitalRef = doc(db, "hospitals", hospitalId);
    return await updateDoc(hospitalRef, { status: 'approved' });
  },

  // Beds
  getBeds: (hospitalId, callback) => {
    const q = query(collection(db, "beds"), where("hospitalId", "==", hospitalId));
    return onSnapshot(q, (snapshot) => {
      const beds = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(beds);
    });
  },

  addBed: async (bedData) => {
    return await addDoc(collection(db, "beds"), bedData);
  },

  updateBedStatus: async (bedId, status) => {
    const bedRef = doc(db, "beds", bedId);
    return await updateDoc(bedRef, { status });
  },

  // Patients
  getPatients: (hospitalId, callback) => {
    const q = query(collection(db, "patients"), where("hospitalId", "==", hospitalId));
    return onSnapshot(q, (snapshot) => {
      const patients = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(patients);
    });
  },

  admitPatient: async (patientData) => {
    return await addDoc(collection(db, "patients"), {
      ...patientData,
      admissionDate: new Date().toISOString()
    });
  }
};
