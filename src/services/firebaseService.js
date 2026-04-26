import { db } from '../firebase';
import { 
  collection, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  doc, 
  query, 
  where,
  getDocs,
  serverTimestamp
} from 'firebase/firestore';

export const firebaseService = {

  // Hospitals
  getHospitals: (callback) => {
    const q = query(collection(db, 'hospitals'));
    return onSnapshot(q, (snapshot) => {
      const hospitals = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(hospitals);
    });
  },

  registerHospital: async (hospitalData) => {
    const docRef = await addDoc(collection(db, 'hospitals'), {
      ...hospitalData,
      status: 'pending',
      createdAt: serverTimestamp()
    });
    return { id: docRef.id };
  },

  approveHospital: async (hospitalId) => {
    const hospitalRef = doc(db, 'hospitals', hospitalId);
    await updateDoc(hospitalRef, { status: 'approved' });
    return { success: true };
  },

  // Beds
  getBeds: (hospitalId, callback) => {
    const q = query(collection(db, 'beds'), where('hospitalId', '==', hospitalId));
    return onSnapshot(q, (snapshot) => {
      const beds = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(beds);
    });
  },

  addBed: async (bedData) => {
    const docRef = await addDoc(collection(db, 'beds'), {
      ...bedData,
      createdAt: serverTimestamp()
    });
    return { id: docRef.id };
  },

  updateBedStatus: async (bedId, status) => {
    const bedRef = doc(db, 'beds', bedId);
    await updateDoc(bedRef, { status });
    return { success: true };
  },

  // Patients
  getPatients: (hospitalId, callback) => {
    const q = query(collection(db, 'patients'), where('hospitalId', '==', hospitalId));
    return onSnapshot(q, (snapshot) => {
      const patients = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(patients);
    });
  },

  admitPatient: async (patientData) => {
    const docRef = await addDoc(collection(db, 'patients'), {
      ...patientData,
      status: 'admitted',
      createdAt: serverTimestamp()
    });
    return { id: docRef.id };
  }
};
