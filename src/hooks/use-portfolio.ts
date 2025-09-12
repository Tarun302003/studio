
"use client";

import { useState, useEffect } from 'react';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Portfolio } from '@/lib/types';
import { DEFAULT_PORTFOLIO } from '@/lib/types';

export function usePortfolio(userId: string) {
  const [portfolio, setPortfolio] = useState<Portfolio>(DEFAULT_PORTFOLIO);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    };

    setLoading(true);
    const docRef = doc(db, 'portfolios', userId);

    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        setPortfolio(docSnap.data() as Portfolio);
      } else {
        // Document doesn't exist, create it with default data
        setDoc(docRef, DEFAULT_PORTFOLIO);
        setPortfolio(DEFAULT_PORTFOLIO);
      }
      setLoading(false);
    }, (error) => {
      console.error("Error fetching portfolio:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [userId]);

  const updatePortfolio = async (data: Partial<Portfolio>) => {
    if (!userId) return;
    const docRef = doc(db, 'portfolios', userId);
    try {
      await setDoc(docRef, data, { merge: true });
    } catch (error) {
      console.error("Error updating portfolio:", error);
    }
  };

  return { portfolio, loading, updatePortfolio };
}
