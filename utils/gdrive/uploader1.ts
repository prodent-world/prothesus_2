"use server"; // if you are using reactjs remove this line this is for nextjs only
// import { File } from "buffer";
import { drive_v3, google } from "googleapis";
import { Readable } from "stream";
import * as gdapi_key from './gapi.json'
import * as gpai_key from './prodent_key.json'

export const uploadToGooglDrive = async (formData: FormData) => {
    const auth = new google.auth.GoogleAuth({
        credentials: gdapi_key,
        scopes: ["https://www.googleapis.com/auth/drive"],
    });
    const file = formData.get('file') as File
    const folder_id = formData.get('folder_id')
    const fileBuffer = file.stream();
    const fileMetadata: drive_v3.Schema$File = {
        name: file.name,
        'parents': [folder_id],

    };
    const driveService = google.drive({ version: "v3", auth });

    // const existingFile = await findExistingFile(driveService, file.name);
    // if (existingFile) {
    //     const viewLink = existingFile.webViewLink
    //     return { viewLink: viewLink, success: true, };
    // }
    const response = await driveService.files.create({
        requestBody: fileMetadata,
        uploadType: 'resumable',
        media: {
            // mimeType: "application/pdf",
            body: Readable.from(fileBuffer)
        },
        fields: "id, webViewLink",
    });
    if (response.status === 200) {
        const docId = response.data.id;
        const viewLink = response.data.webViewLink;
        console.log(`File '${file.name}' uploaded with ID: ${docId}`);
        console.log(`View link: ${viewLink}`);
        // Add permissions
        await driveService.permissions.create({
            fileId: docId!,
            // transferOwnership: true,
            requestBody: {
                role: "reader",
                type: "user",
                emailAddress: "prodents.protheses@gmail.com"

            },
        });
        // await driveService.permissions.create({
        //     fileId: docId,
        //     requestBody: {
        //         role: "writer",
        //         type: "user",
        //         emailAddress: "<your email address with which You want to share this file on google drive>",
        //     },
        // });
        const newFileviewLink = response.data.webViewLink
        const newFileContentLink = response.data.webContentLink 
        return { viewLink: newFileviewLink, success: true, error: null,contentLink : newFileContentLink };
    }
    else return { viewLink: null, success: false, error: response.statusText };
}
export const retrieveDriveFolderFiles = async (folderName: string="") => {
    const auth = new google.auth.GoogleAuth({
        credentials: gdapi_key,
        scopes: ["https://www.googleapis.com/auth/drive"],
    });
    const driveService = google.drive({ version: "v3", auth });

    // const existingFile = await findExistingFile(driveService, folderName);
    // let folder;
    // if (existingFile) {
    //     const viewLink = existingFile.webViewLink
    //     const folderId = existingFile.id;
    //     folder = { viewLink: viewLink, folderId: folderId, success: true, };
    // }
    const results = await driveService.files.list({
        'fields': "files(id, name)",
        // 'q': `${folder?.folderId} in parents and trashed = false`
    });
    return results
}
export const createDriveFolder = async (folderName: string) => {
    const auth = new google.auth.GoogleAuth({
        credentials: gdapi_key,
        scopes: ["https://www.googleapis.com/auth/drive"],
    });
    const driveService = google.drive({ version: "v3", auth });
    // Folder setup
    const folder_metadata = {
        'name': folderName,
        'mimeType': 'application/vnd.google-apps.folder',
        'parents': ["1fJKxe4BGcjRAnceK6mhkPFV3qgjF0u-V"],
    }
    const folder = await driveService.files.create(
        { requestBody: folder_metadata, }
    )

    if (folder) {
        console.log(folder)
        const domain_permission = {
            // "pendingOwner":true,
            "role": "reader",
            'type': "user",
            'emailAddress': "prodents.protheses@gmail.com",
        }
        await driveService.permissions.create(
            {
                fileId: folder.data.id!,
                requestBody: domain_permission,
                
                // transferOwnership: true,
            }
        )
        return folder.data;
    }
}

export const createDrive = async (driveService: drive_v3.Drive, DriveName: string) => {
    // Folder setup
    const drive_metadata: drive_v3.Schema$Drive = {
        'name': DriveName,
    }
    const drive = await driveService.drives.create(
        { requestBody: drive_metadata, }
    )

    const domain_permission = {
        'type': 'user',
        'role': 'owner',
        "transferOwnership": true,
        'emailAddress': "prodents.protheses@gmail.com",
    }
    await driveService.permissions.create(

        {   
            transferOwnership: true,
            fileId: drive.data.id!,
            requestBody: domain_permission,
        }
    )
    return drive.data.id!;
}

export const findExistingFile = async (driveService: drive_v3.Drive, fileName: string) => {
    try {
        const response = await driveService.files.list({
            q: `name='${fileName}'`,
            fields: "files(id, webViewLink)",
        }); const files = response.data.files;
        if (files && files.length > 0) {
            return files[0]; // Return the first matching file
        } else {
            return null; // File not found
        }
    } catch (error) {
        console.error("Error searching for file:", error);
        throw error;
    }
};