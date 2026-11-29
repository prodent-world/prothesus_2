'use server'; // if you are using reactjs remove this line this is for nextjs only
// import { File } from "buffer";
import { drive_v3, google } from 'googleapis';
import { Readable } from 'stream';
import { createClient } from '../supabase/server';
// import * as gdapi_key from './gapi.json'
// import * as gpai_key from './prodent_key.json'
const fs = require('fs');

function getOAuth2Client() {
    const auth = new google.auth.OAuth2(
        process.env.GOOGLE_CLIENT_ID,
        process.env.GOOGLE_CLIENT_SECRET,
        process.env.GOOGLE_REDIRECT_URI ?? 'http://127.0.0.1:8000'
    );
    auth.setCredentials({ refresh_token: process.env.GOOGLE_REFRESH_TOKEN });
    return auth;
}

export const uploadToGooglDrive = async (formData: FormData) => {
    const auth = getOAuth2Client();
    const scopes = ['https://www.googleapis.com/auth/drive'];
    //   const url = auth.generateAuthUrl({
    //     // 'online' (default) or 'offline' (gets refresh_token)
    //     access_type: 'offline',
    //     // If you only need one scope you can pass it as a string
    //     scope: scopes,
    //     include_granted_scopes: true,

    //   });

    //   console.log(url)
    // auth.getToken("<AUTH_CODE>", (err, token) => {
    //     if (err) return console.error('Error retrieving access token', err);
    //     auth.setCredentials(token);
    //     // Store the token to disk for later program executions
    //     console.log(token)
    //     fs.writeFile('./test.json', JSON.stringify(token), (err) => {
    //         if (err) return console.error(err);
    //         console.log('Token stored to', "TOKEN_PATH");
    //     });

    // });

    //   auth.setCredentials(
    //     {access_token: "<ACCESS_TOKEN>"}
    //   )
    const file = formData.get('file') as File;
    const folder_id = formData.get('folder_id') as string;
    const fileBuffer = file.stream();
    const fileMetadata: drive_v3.Schema$File = {
        name: file.name,
        parents: [folder_id]
    };
    const driveService = google.drive({ version: 'v3', auth });

    const response = await driveService.files.create(
        {
            auth: auth,
            requestBody: fileMetadata,
            uploadType: 'resumable',
            media: {
                // mimeType: "application/pdf",
                body: Readable.from(fileBuffer)
            },
            fields: 'id, name,webContentLink,fileExtension,thumbnailLink,size,mimeType'
        },
        {
            onUploadProgress: (e) => {
                const progress = Math.floor((e.bytesRead / file.size) * 100);
                console.log('progress:', progress);
                // filesUploadProgressSetter(progress)
            }
        }
    );
    if (response.status === 200) {
        const docId = response.data.id;
        const viewLink = response.data.webViewLink;
        console.log(`File '${file.name}' uploaded with ID: ${docId}`);
        console.log(`View link: ${viewLink}`);
        // Add permissions
        await driveService.permissions.create({
            auth: auth,
            fileId: docId!,

            // transferOwnership: true,
            requestBody: {
                role: 'reader',
                type: 'anyone'
            }
        });
        const webViewLink = response.data.webViewLink;
        const webContentLink = response.data.webContentLink;
        const fileExtension = response.data.fileExtension;
        const mimeType = response.data.mimeType;
        const size = response.data.size;
        const name = response.data.name;
        const thumbnailLink = response.data.thumbnailLink;

        return {
            id: docId,
            thumbnailLink: thumbnailLink,
            size: size,
            name: name,
            mimeType: mimeType,
            webViewLink: webViewLink,
            fileExtension: fileExtension,
            webContentLink: webContentLink
        };
    } else return { success: false, error: response.statusText };
};
export const uploadToGooglDrive_ = async (formData: FormData) => {
    const supabase = createClient()
    const auth = getOAuth2Client();
    const scopes = ['https://www.googleapis.com/auth/drive'];
    const driveService = google.drive({ version: 'v3', auth });
    let results = [];
    const files = formData.getAll('files[]') as File[];
    const folder_id = formData.get('folder_id') as string;
    const case_id = parseInt(formData.get('case_id') as string || '0');

    // Create loop to handle files array //////////////////////////////////////
    for (let index = 0; index < files.length; index++) {
        const file = files[index];
        const fileBuffer = file!.stream();
        const fileMetadata: drive_v3.Schema$File = {
            name: file!.name,
            parents: [folder_id]
        };
        const response = await driveService.files.create(
            {
                auth: auth,
                requestBody: fileMetadata,
                uploadType: 'resumable',
                media: {
                    // mimeType: "application/pdf",
                    body: Readable.from(fileBuffer)
                },
                fields: 'id, name,webContentLink,fileExtension,thumbnailLink,size,mimeType'
            },
            {
                onUploadProgress: (e) => {
                    const progress = Math.floor((e.bytesRead / file.size) * 100);
                    console.log('progress:', progress);
                    // filesUploadProgressSetter(progress)
                }
            }
        );
        if (response.status === 200) {
            const docId = response.data.id;
            const viewLink = response.data.webViewLink;
            console.log(`File '${file!.name}' uploaded with ID: ${docId}`);
            console.log(`View link: ${viewLink}`);
            // Add permissions
            await driveService.permissions.create({
                auth: auth,
                fileId: docId!,

                // transferOwnership: true,
                requestBody: {
                    role: 'reader',
                    type: 'anyone'
                }
            });
            const webViewLink = response.data.webViewLink;
            const webContentLink = response.data.webContentLink;
            const fileExtension = response.data.fileExtension;
            const mimeType = response.data.mimeType;
            const size = response.data.size;
            const name = response.data.name;
            const thumbnailLink = response.data.thumbnailLink;
            await supabase.from('cases_drive_files').insert({case_id: case_id,id:docId,name:name,type:mimeType})
            results.push( {
                id: docId,
                thumbnailLink: thumbnailLink,
                size: size,
                name: name,
                mimeType: mimeType,
                webViewLink: webViewLink,
                fileExtension: fileExtension,
                webContentLink: webContentLink
            });
        } else results.push( { success: false, error: response.statusText });
    }
};
export const retrieveDriveFolderFiles = async (folderId: string = '') => {
    const auth = getOAuth2Client();
    const scopes = ['https://www.googleapis.com/auth/drive'];

    const driveService = google.drive({ version: 'v3', auth });

    try {
        const results = await driveService.files.list({
            fields: 'files(id, name,webContentLink,fileExtension,thumbnailLink,size,mimeType)',
            q: `'${folderId}' in parents and trashed = false`
        });
        console.log(results.data.files);
        return results.data.files;
    } catch (err) {
        console.log(err);
        return [];
    }
};
export const createDriveFolder = async (folderName: string) => {
    const auth = getOAuth2Client();
    const scopes = ['https://www.googleapis.com/auth/drive'];
    const driveService = google.drive({ version: 'v3', auth });
    // Folder setup
    const folder_metadata = {
        name: folderName,
        mimeType: 'application/vnd.google-apps.folder'
        // 'parents': ["1fJKxe4BGcjRAnceK6mhkPFV3qgjF0u-V"],
    };
    const folder = await driveService.files.create({ requestBody: folder_metadata });

    if (folder) {
        console.log(folder);
        const domain_permission = {
            // "pendingOwner":true,
            role: 'reader',
            type: 'user',
            emailAddress: 'prodents.protheses@gmail.com'
        };
        await driveService.permissions.create({
            fileId: folder.data.id!,
            requestBody: domain_permission

            // transferOwnership: true,
        });
        return folder.data;
    }
};
export const deleteFile = async (fileId: string) => {
    const auth = getOAuth2Client();

    const driveService = google.drive({ version: 'v3', auth });
    try {
        const results = await driveService.files.delete({ fileId: fileId });
        console.log(results);
        return { fileId: fileId, message: 'success' };
    } catch (err) {
        console.log(err);
        return { fileId: fileId, message: 'error' };
    }
};
export const createDrive = async (driveService: drive_v3.Drive, DriveName: string) => {
    // Folder setup
    const drive_metadata: drive_v3.Schema$Drive = {
        name: DriveName
    };
    const drive = await driveService.drives.create({ requestBody: drive_metadata });

    const domain_permission = {
        type: 'user',
        role: 'owner',
        transferOwnership: true,
        emailAddress: 'prodents.protheses@gmail.com'
    };
    await driveService.permissions.create({
        transferOwnership: true,
        fileId: drive.data.id!,
        requestBody: domain_permission
    });
    return drive.data.id!;
};

export const findExistingFile = async (driveService: drive_v3.Drive, fileName: string) => {
    try {
        const response = await driveService.files.list({
            q: `name='${fileName}'`,
            fields: 'files(id, webViewLink)'
        });
        const files = response.data.files;
        if (files && files.length > 0) {
            return files[0]; // Return the first matching file
        } else {
            return null; // File not found
        }
    } catch (error) {
        console.error('Error searching for file:', error);
        throw error;
    }
};
