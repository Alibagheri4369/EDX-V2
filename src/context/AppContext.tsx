import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import {
  auth,
  BOOTSTRAP_ADMIN_EMAIL,
  db,
  googleProvider,
  testFirestoreConnection,
} from '../lib/firebase';
import {
  DEFAULT_PRICING_CONFIG,
  type CurrencyCode,
  type LocaleCode,
  type PricingConfigData,
} from '../utils/pricingEngine';

export type UserRole = 'client' | 'admin' | 'super_admin' | 'guest';

interface AppContextValue {
  /** Permanent Persian RTL experience */
  locale: LocaleCode;
  isRtl: true;
  /** Permanent Toman public currency */
  currency: CurrencyCode;
  user: User | null;
  authReady: boolean;
  role: UserRole;
  isAdmin: boolean;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  pricingConfig: PricingConfigData;
  refreshPricingConfig: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

const LEGACY_STORAGE_KEYS = ['edx_theme_v2', 'edx_locale_v1', 'edx_currency_v1'];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const locale: LocaleCode = 'fa';
  const isRtl = true;
  const currency: CurrencyCode = 'TOMAN';

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [role, setRole] = useState<UserRole>('guest');
  const [pricingConfig, setPricingConfig] = useState<PricingConfigData>(DEFAULT_PRICING_CONFIG);

  const isAdmin = role === 'admin' || role === 'super_admin';

  // Enforce single permanent light theme, Persian RTL, and clear legacy preference keys
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark');
    root.lang = 'fa';
    root.dir = 'rtl';
    try {
      for (const key of LEGACY_STORAGE_KEYS) {
        localStorage.removeItem(key);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const refreshPricingConfig = useCallback(async () => {
    try {
      const snap = await getDoc(doc(db, 'pricing_config', 'default'));
      if (snap.exists()) {
        const data = snap.data();
        if (data) {
          setPricingConfig((prev) => ({
            ...prev,
            currencyRates: data.currencyRates
              ? {
                  usdPerMillionToman:
                    Number(data.currencyRates.usdPerMillionToman) ||
                    prev.currencyRates.usdPerMillionToman,
                  eurPerMillionToman:
                    Number(data.currencyRates.eurPerMillionToman) ||
                    prev.currencyRates.eurPerMillionToman,
                }
              : prev.currencyRates,
            pricePerExtraPageToman:
              typeof data.baseMultipliers?.pricePerExtraPageToman === 'number'
                ? data.baseMultipliers.pricePerExtraPageToman
                : prev.pricePerExtraPageToman,
            pricePerExtraLanguagePercent:
              typeof data.baseMultipliers?.pricePerExtraLanguagePercent === 'number'
                ? data.baseMultipliers.pricePerExtraLanguagePercent
                : prev.pricePerExtraLanguagePercent,
            options:
              Array.isArray(data.options) && data.options.length > 0 ? data.options : prev.options,
            discountCodes: Array.isArray(data.discountCodes)
              ? data.discountCodes
              : prev.discountCodes,
          }));
        }
      }
    } catch {
      // Keep default catalog transparently when not yet initialized in Firestore
    }
  }, []);

  // Test Firestore connection + load public pricing config once
  useEffect(() => {
    void testFirestoreConnection();
    void refreshPricingConfig();
  }, [refreshPricingConfig]);

  // Subscribe to Firebase auth
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (!nextUser) {
        setRole('guest');
        setAuthReady(true);
        return;
      }

      try {
        const isBootstrappedAdmin =
          Boolean(nextUser.emailVerified) && nextUser.email === BOOTSTRAP_ADMIN_EMAIL;

        if (isBootstrappedAdmin) {
          setRole('super_admin');
        } else {
          const adminDoc = await getDoc(doc(db, 'admins', nextUser.uid));
          if (adminDoc.exists()) {
            setRole('admin');
          } else {
            setRole('client');
          }
        }

        // Ensure non-PII user profile exists for verified user
        if (nextUser.emailVerified) {
          const userRef = doc(db, 'users', nextUser.uid);
          const existingProfile = await getDoc(userRef);
          if (!existingProfile.exists()) {
            await setDoc(userRef, {
              uid: nextUser.uid,
              displayName: (nextUser.displayName || 'کاربر EDX').slice(0, 120),
              role: 'client',
              locale: 'fa',
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          }
          if (nextUser.email) {
            const contactRef = doc(db, 'users', nextUser.uid, 'private', 'contact');
            const existingContact = await getDoc(contactRef);
            if (!existingContact.exists()) {
              await setDoc(contactRef, {
                uid: nextUser.uid,
                email: nextUser.email,
                updatedAt: serverTimestamp(),
              });
            }
          }
        }
      } catch (err) {
        console.error('Auth profile sync warning:', err);
      } finally {
        setAuthReady(true);
      }
    });
    return unsub;
  }, []);

  const loginWithGoogle = useCallback(async () => {
    await signInWithPopup(auth, googleProvider);
  }, []);

  const logout = useCallback(async () => {
    await signOut(auth);
  }, []);

  return (
    <AppContext.Provider
      value={{
        locale,
        isRtl,
        currency,
        user,
        authReady,
        role,
        isAdmin,
        loginWithGoogle,
        logout,
        pricingConfig,
        refreshPricingConfig,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
