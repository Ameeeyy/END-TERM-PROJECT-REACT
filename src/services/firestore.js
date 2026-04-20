import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  getDoc,
  setDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  Timestamp,
} from 'firebase/firestore';
import { db } from '../firebase';

// ── Budget operations ──────────────────────────────────────────────

export const getBudget = (uid, callback) => {
  const month = new Date().getMonth();
  const year = new Date().getFullYear();
  const docId = `${uid}_${year}_${month}`;
  const docRef = doc(db, 'budgets', docId);
  
  return onSnapshot(docRef, 
    (snap) => {
      if (snap.exists()) {
        callback(snap.data());
      } else {
        callback(null);
      }
    },
    (error) => {
      console.error("Error fetching budget:", error);
      callback(null);
    }
  );
};

export const setBudget = async (uid, amount) => {
  const month = new Date().getMonth();
  const year = new Date().getFullYear();
  const docId = `${uid}_${year}_${month}`;
  const docRef = doc(db, 'budgets', docId);
  
  await setDoc(docRef, {
    amount: Number(amount),
    month,
    year,
    updatedAt: Timestamp.now(),
  }, { merge: true });
};

// ── Expense operations ─────────────────────────────────────────────

export const subscribeToExpenses = (uid, callback) => {
  const q = query(
    collection(db, 'expenses'),
    where('uid', '==', uid)
    // Removed orderBy('date', 'desc') to avoid requiring a composite index
  );
  
  return onSnapshot(q, 
    (snapshot) => {
      const expenses = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));
      callback(expenses);
    },
    (error) => {
      console.error("Error fetching expenses:", error);
      callback([]);
    }
  );
};

export const addExpense = async (uid, data) => {
  const docRef = await addDoc(collection(db, 'expenses'), {
    ...data,
    uid,
    amount: Number(data.amount),
    date: Timestamp.fromDate(new Date(data.date)),
    createdAt: Timestamp.now(),
  });
  return docRef.id;
};

export const updateExpense = async (id, data) => {
  const docRef = doc(db, 'expenses', id);
  await updateDoc(docRef, {
    ...data,
    amount: Number(data.amount),
    date: Timestamp.fromDate(new Date(data.date)),
    updatedAt: Timestamp.now(),
  });
};

export const deleteExpense = async (id) => {
  const docRef = doc(db, 'expenses', id);
  await deleteDoc(docRef);
};
