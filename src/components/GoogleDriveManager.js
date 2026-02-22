
import React, { useState, useEffect } from 'react';
import { gapi } from 'gapi-script';

const GoogleDriveManager = ({ getCanvasData }) => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [user, setUser] = useState(null);

    // Sustituye con tus propias credenciales de la API de Google
    const API_KEY = 'YOUR_API_KEY';
    const CLIENT_ID = 'YOUR_CLIENT_ID';
    const DISCOVERY_DOCS = ["https://www.googleapis.com/discovery/v1/apis/drive/v3/rest"];
    const SCOPES = 'https://www.googleapis.com/auth/drive.file';

    useEffect(() => {
        function start() {
            gapi.client.init({
                apiKey: API_KEY,
                clientId: CLIENT_ID,
                discoveryDocs: DISCOVERY_DOCS,
                scope: SCOPES,
            }).then(() => {
                const authInstance = gapi.auth2.getAuthInstance();
                setIsLoggedIn(authInstance.isSignedIn.get());
                setUser(authInstance.currentUser.get());
                authInstance.isSignedIn.listen(updateSigninStatus);
            });
        }
        gapi.load('client:auth2', start);
    }, []);

    const updateSigninStatus = (isSignedIn) => {
        setIsLoggedIn(isSignedIn);
        if (isSignedIn) {
            setUser(gapi.auth2.getAuthInstance().currentUser.get());
        } else {
            setUser(null);
        }
    };

    const handleAuthClick = () => {
        gapi.auth2.getAuthInstance().signIn();
    };

    const handleSignoutClick = () => {
        gapi.auth2.getAuthInstance().signOut();
    };

    const uploadFile = () => {
        const dataURL = getCanvasData();
        if (!dataURL) {
            alert("No hay nada que guardar.");
            return;
        }

        // Convertir Data URL a Blob
        const byteString = atob(dataURL.split(',')[1]);
        const mimeString = dataURL.split(',')[0].split(':')[1].split(';')[0];
        const ab = new ArrayBuffer(byteString.length);
        const ia = new Uint8Array(ab);
        for (let i = 0; i < byteString.length; i++) {
            ia[i] = byteString.charCodeAt(i);
        }
        const blob = new Blob([ab], { type: mimeString });

        const metadata = {
            name: `Esquema-${new Date().toISOString()}.png`,
            mimeType: 'image/png',
            parents: ['root']
        };
        
        const form = new FormData();
        form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
        form.append('file', blob);

        fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', {
            method: 'POST',
            headers: new Headers({ 'Authorization': 'Bearer ' + gapi.auth2.getAuthInstance().currentUser.get().getAuthResponse().access_token }),
            body: form
        }).then(res => res.json()).then(file => {
            alert('¡Esquema guardado en Google Drive!');
            console.log(file);
        }).catch(error => console.error(error));
    };

    return (
        <div className="mt-4 p-4 border-t border-gray-200 dark:border-gray-700">
            <h3 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Google Drive</h3>
            {isLoggedIn ? (
                <div className="space-y-2">
                    <p className='text-sm text-gray-600 dark:text-gray-400'>Conectado como: {user.getBasicProfile().getName()}</p>
                    <button onClick={uploadFile} className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-4 rounded">Guardar en Drive</button>
                    <button onClick={handleSignoutClick} className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded">Desconectar</button>
                </div>
            ) : (
                <button onClick={handleAuthClick} className="w-full bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded">
                    Conectar a Google Drive
                </button>
            )}
        </div>
    );
};

export default GoogleDriveManager;
