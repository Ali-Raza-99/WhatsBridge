import {
  collection,
  doc,
  getDoc,
  setDoc,
  getDocs,
  query,
  where,
  addDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  writeBatch,
  limit,
  orderBy,
  startAfter,
  QueryConstraint
} from 'firebase/firestore';
import { db } from './config';

// ==================== USERS ====================
export const createUserProfile = async (userId, userData) => {
  try {
    await setDoc(doc(db, 'users', userId), {
      ...userData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      status: 'active'
    });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getUserProfile = async (userId) => {
  try {
    const userDoc = await getDoc(doc(db, 'users', userId));
    return { success: true, data: userDoc.exists() ? userDoc.data() : null };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const updateUserProfile = async (userId, updates) => {
  try {
    await updateDoc(doc(db, 'users', userId), {
      ...updates,
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// ==================== CONTACTS ====================
export const addContact = async (userId, contactData) => {
  try {
    const docRef = await addDoc(collection(db, 'users', userId, 'contacts'), {
      ...contactData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getContacts = async (userId) => {
  try {
    const querySnapshot = await getDocs(
      collection(db, 'users', userId, 'contacts')
    );
    const contacts = [];
    querySnapshot.forEach((doc) => {
      contacts.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: contacts };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const updateContact = async (userId, contactId, updates) => {
  try {
    await updateDoc(
      doc(db, 'users', userId, 'contacts', contactId),
      {
        ...updates,
        updatedAt: serverTimestamp()
      }
    );
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const deleteContact = async (userId, contactId) => {
  try {
    await deleteDoc(doc(db, 'users', userId, 'contacts', contactId));
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// ==================== CAMPAIGNS ====================
export const createCampaign = async (userId, campaignData) => {
  try {
    const docRef = await addDoc(collection(db, 'users', userId, 'campaigns'), {
      ...campaignData,
      status: 'draft',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      sentCount: 0,
      failedCount: 0
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getCampaigns = async (userId) => {
  try {
    const querySnapshot = await getDocs(
      collection(db, 'users', userId, 'campaigns')
    );
    const campaigns = [];
    querySnapshot.forEach((doc) => {
      campaigns.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: campaigns };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const updateCampaign = async (userId, campaignId, updates) => {
  try {
    await updateDoc(
      doc(db, 'users', userId, 'campaigns', campaignId),
      {
        ...updates,
        updatedAt: serverTimestamp()
      }
    );
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const deleteCampaign = async (userId, campaignId) => {
  try {
    await deleteDoc(doc(db, 'users', userId, 'campaigns', campaignId));
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// ==================== MESSAGES ====================
export const addMessage = async (userId, messageData) => {
  try {
    const docRef = await addDoc(collection(db, 'users', userId, 'messages'), {
      ...messageData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      status: 'pending'
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getMessages = async (userId) => {
  try {
    const querySnapshot = await getDocs(
      collection(db, 'users', userId, 'messages')
    );
    const messages = [];
    querySnapshot.forEach((doc) => {
      messages.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: messages };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const updateMessage = async (userId, messageId, updates) => {
  try {
    await updateDoc(
      doc(db, 'users', userId, 'messages', messageId),
      {
        ...updates,
        updatedAt: serverTimestamp()
      }
    );
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// ==================== ANALYTICS ====================
export const addAnalytics = async (userId, analyticsData) => {
  try {
    const docRef = await addDoc(collection(db, 'users', userId, 'analytics'), {
      ...analyticsData,
      createdAt: serverTimestamp()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getAnalytics = async (userId) => {
  try {
    const querySnapshot = await getDocs(
      collection(db, 'users', userId, 'analytics')
    );
    const analytics = [];
    querySnapshot.forEach((doc) => {
      analytics.push({ id: doc.id, ...doc.data() });
    });
    return { success: true, data: analytics };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// ==================== SETTINGS ====================
export const updateSettings = async (userId, settingsData) => {
  try {
    const settingsRef = doc(db, 'users', userId, 'settings', 'preferences');
    await setDoc(settingsRef, {
      ...settingsData,
      updatedAt: serverTimestamp()
    }, { merge: true });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getSettings = async (userId) => {
  try {
    const settingsDoc = await getDoc(
      doc(db, 'users', userId, 'settings', 'preferences')
    );
    return { success: true, data: settingsDoc.exists() ? settingsDoc.data() : null };
  } catch (error) {
    return { success: false, error: error.message };
  }
};
