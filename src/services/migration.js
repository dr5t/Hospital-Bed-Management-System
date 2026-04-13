import { db } from "../firebase";
import { collection, doc, setDoc, writeBatch } from "firebase/firestore";

const INITIAL_HOSPITALS = [
  {
    name: 'City General Hospital',
    location: 'Downtown',
    status: 'approved',
    totalBeds: 50,
    availableBeds: 12,
    createdBy: 'admin1',
    image: 'https://images.unsplash.com/photo-1587350859728-117692273bc1?auto=format&fit=crop&q=80&w=400'
  },
  {
    name: 'Mercy Medical Center',
    location: 'North Hill',
    status: 'approved',
    totalBeds: 30,
    availableBeds: 5,
    createdBy: 'admin2',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=400'
  }
];

export const migrateToFirebase = async () => {
  const batch = writeBatch(db);

  try {
                           
    for (const hospital of INITIAL_HOSPITALS) {
      const hospitalRef = doc(collection(db, "hospitals"));
      batch.set(hospitalRef, {
        ...hospital,
        createdAt: new Date().toISOString()
      });
    }

                                           
                                                                   
                                                      
    const bedRef = doc(collection(db, "beds"));
    batch.set(bedRef, {
      hospitalId: 'h1_placeholder',
      type: 'ICU',
      status: 'available'
    });

    await batch.commit();
    console.log("Migration successful!");
    return { success: true };
  } catch (error) {
    console.error("Migration failed:", error);
    return { success: false, error: error.message };
  }
};
