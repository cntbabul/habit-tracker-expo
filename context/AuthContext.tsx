import { account } from "@/lib/appwrite";
import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';
import React, { createContext, useContext, useEffect, useState } from "react";
import { AppState } from 'react-native';
import { Models, OAuthProvider } from "react-native-appwrite";

// Ensure the auth session completes when the browser redirects back
WebBrowser.maybeCompleteAuthSession();

interface AuthContextType {
    user: Models.User<Models.Preferences> | null;
    isLoadingUser: boolean;
    loginWithGoogle: () => Promise<void>;
    loginAnonymously: () => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    isLoadingUser: true,
    loginWithGoogle: async () => { },
    loginAnonymously: async () => { },
    logout: async () => { },
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<Models.User<Models.Preferences> | null>(null);
    const [isLoadingUser, setIsLoadingUser] = useState(true);

    const checkUser = async () => {
        try {
            const currentUser = await account.get();
            setUser(currentUser);
        } catch (error) {
            setUser(null);
        } finally {
            setIsLoadingUser(false);
        }
    };



    useEffect(() => {
        const subscription = AppState.addEventListener('change', (nextAppState) => {
            if (nextAppState === 'active') {
                console.log("App active, checking user session...");
                checkUser();
            }
        });

        checkUser();

        return () => {
            subscription.remove();
        };
    }, []);

    const loginWithGoogle = async () => {
        try {
            // Create a deep link to the app (this will handle both Expo Go and Dev Builds)
            // 'auth-callback' is just a path we can use to handle the redirect if needed,
            // or we can just redirect to root which will trigger the checkUser flow.
            const redirectUri = Linking.createURL('/');

            console.log("Initiating Google Login with redirect:", redirectUri);
            console.log("NOTE: If you are using Expo Go, this redirect URI depends on your IP address and will change if your network changes.");
            console.log("ensure this URI is added to your Appwrite Console > Auth > Settings > Authorized Redirect URIs");

            // Manually initiate OAuth2 session URL
            const url = await account.createOAuth2Token(
                OAuthProvider.Google,
                redirectUri,
                redirectUri
            );

            console.log("Opening OAuth URL:", url);

            if (url) {
                const result = await WebBrowser.openAuthSessionAsync(
                    url.toString(),
                    redirectUri
                );

                if (result.type === 'success' && result.url) {
                    console.log("Browser Result URL:", result.url);

                    // Sometimes the userId might have trailing fragments like # if not parsed cleanly
                    const secretMatch = result.url.match(/secret=([a-zA-Z0-9]+)/);
                    const userIdMatch = result.url.match(/userId=([a-zA-Z0-9\.\-_]+)/);

                    const secret = secretMatch ? secretMatch[1] : null;
                    const userId = userIdMatch ? userIdMatch[1] : null;

                    console.log("Parsed - Secret:", secret ? "Found" : "Missing", "UserId:", userId);

                    if (secret && userId) {
                        try {
                            console.log("Creating session...");
                            await account.createSession(userId, secret);
                            console.log("Session created. Fetching user...");

                            const user = await account.get();
                            console.log("User fetched:", user.$id);

                            setUser(user);
                        } catch (e) {
                            console.error("Session creation failed:", e);
                        }
                    } else {
                        console.error("Failed to parse secret or userId from url");
                    }
                } else {
                    console.log("Browser flow result:", result.type);
                }
            }
        } catch (error) {
            console.error("Login Failed", error);
        }
    };

    const loginAnonymously = async () => {
        try {
            await account.createAnonymousSession();
            await checkUser();
        } catch (error) {
            console.error("Anonymous Login Failed", error);
        }
    };

    const logout = async () => {
        try {
            await account.deleteSession('current');
            setUser(null);
        } catch (error) {
            console.error("Logout Failed", error);
        }
    };

    return (
        <AuthContext.Provider value={{ user, isLoadingUser, loginWithGoogle, loginAnonymously, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
