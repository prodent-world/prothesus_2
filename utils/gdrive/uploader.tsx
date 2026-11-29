import React, { Component, useEffect, useState } from 'react';

var SCOPE = 'https://www.googleapis.com/auth/drive.file';
var discoveryUrl = 'https://www.googleapis.com/discovery/v1/apis/drive/v3/rest';


const  App  = (props :any) => {
    const [state, setState] = useState( {
        name: '',
        googleAuth: ''
    })
    useEffect(() =>{
        var script = document.createElement('script');
        script.onload = handleClientLoad;
        script.src = "https://apis.google.com/js/api.js";
        document.body.appendChild(script);
    },[])


    const initClient = () => {
        try {
            window.gapi.client.init({
                'apiKey': "",
                'clientId': "",
                'scope': SCOPE,
                'discoveryDocs': [discoveryUrl]
            }).then(() => {
                setState({
                    googleAuth: window.gapi.auth2.getAuthInstance()
                })
                state.googleAuth.isSignedIn.listen(updateSigninStatus);
                document.getElementById('signin-btn').addEventListener('click', signInFunction);
                document.getElementById('signout-btn').addEventListener('click', signOutFunction);

            });
        } catch (e) {
            console.log(e);
        }
    }


    const signInFunction = () => {
        state.googleAuth.signIn();
        updateSigninStatus()
    }

    const signOutFunction = () => {
        state.googleAuth.signOut();
        updateSigninStatus()
    }

    const updateSigninStatus = () => {
        setSigninStatus();
    }


    const setSigninStatus = async () => {
        var user = state.googleAuth.currentUser.get();
        console.log(user)
        if (user.wc == null) {
            setState({
                name: ''
            });
        }
        else {
            var isAuthorized = user.hasGrantedScopes(SCOPE);
            if (isAuthorized) {
                setState({
                    name: user.Ot.Cd
                });
                const boundary = 'foo_bar_baz'
                const delimiter = "\r\n--" + boundary + "\r\n";
                const close_delim = "\r\n--" + boundary + "--";
                var fileName = 'mychat123';
                var fileData = 'this is a sample data';
                var contentType = 'text/plain'
                var metadata = {
                    'name': fileName,
                    'mimeType': contentType
                };

                var multipartRequestBody =
                    delimiter +
                    'Content-Type: application/json; charset=UTF-8\r\n\r\n' +
                    JSON.stringify(metadata) +
                    delimiter +
                    'Content-Type: ' + contentType + '\r\n\r\n' +
                    fileData + '\r\n' +
                    close_delim;

                console.log(multipartRequestBody);
                var request = window.gapi.client.request({
                    'path': 'https://www.googleapis.com/upload/drive/v3/files',
                    'method': 'POST',
                    'params': { 'uploadType': 'multipart' },
                    'headers': {
                        'Content-Type': 'multipart/related; boundary=' + boundary + ''
                    },
                    'body': multipartRequestBody
                });
                request.execute(function (file) {
                    console.log(file)
                });
            }
        }
    }

    const handleClientLoad = () => {
        window.gapi.load('client:auth2', initClient);
    }
    
        return (
            <div className="App">
                <div>UserName: <strong>{state.name}</strong></div>
                <button id="signin-btn">Sign In</button>
                <button id="signout-btn">Sign Out</button>
            </div>
        );
  
}

export default App;