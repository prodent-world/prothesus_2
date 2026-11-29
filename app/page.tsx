/* eslint-disable @next/next/no-img-element */
'use client';
import { useRouter } from 'next/navigation';
import React, { useContext, useState } from 'react';
import { Checkbox } from 'primereact/checkbox';
import { Button } from 'primereact/button';
import { Password } from 'primereact/password';
import { LayoutContext } from '../layout/context/layoutcontext';
import { InputText } from 'primereact/inputtext';
import { classNames } from 'primereact/utils';

const LoginPage = () => {
    const router = useRouter();

    const [username, setUsername] = React.useState<string>('');
    const [password, setPassword] = React.useState<string>('');
    const [error, setError] = React.useState('');
    const [requestPasswordResset, setRequestPasswordResset] = React.useState(false);
    const [confirmPassword, setConfirmPassword] = React.useState<string>('');
    const [password_, setPassword_] = React.useState<string>('');
    const onSubmit = async () => {

        try {
            const form = { username, password };
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            });
            if (!response.ok) {
                setError('Failed to authenticate user');
                return;
            };
            const data = await response.json();
            console.log(data)
            if (data?.user) {
                router.push('/app');
            } else {
                setError('Failed to authenticate user');
            }
        } catch (err) {
            setError('Failed to authenticate user');
        }
    };

    const requestRessetPassword = async () => {

        try {
            const form = { username };
            const response = await fetch('/api/reset', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            });
            if (!response.ok) {
                setError('Failed to reset user password');
                return;
            };
            const data = await response.json();
            console.log(data)
            // if (data?.user) {
            //     router.push('/app');
            // } else {
            //     setError('Failed to authenticate user');
            // }
        } catch (err) {
            setError('Failed to authenticate user');
        }
    };
    const [checked, setChecked] = useState(false);
    const { layoutConfig } = useContext(LayoutContext);

    const containerClassName = classNames(' py-4 surface-ground flex align-items-center justify-content-center min-h-screen min-w-screen overflow-hidden', { 'p-input-filled': layoutConfig.inputStyle === 'filled' || false });

    return (
        <div className={containerClassName} style={{ backgroundImage: "url('/images/wallpaper.webp')" }}>
            <div className="flex flex-column align-items-center justify-content-center">

                {!requestPasswordResset && <div
                    style={{
                        borderRadius: '56px',
                        padding: '0.3rem',
                        background: 'linear-gradient(180deg, var(--primary-color) 10%, rgba(33, 150, 243, 0) 30%)'
                    }}
                >
                    <div className="w-full surface-card py-4 px-5 sm:px-8" style={{ borderRadius: '53px' }}>
                        <div className="text-center mb-5">
                            <img src={`/layout/images/tooth.png`} alt="Sakai logo" className="mb-5 w-4rem flex-shrink-0" />
                            {/* <img src="/demo/images/login/avatar.png" alt="Image" height="50" className="mb-3" /> */}
                            <div className="text-600 text-3xl font-medium mb-3">Prothesus</div>
                            {/* <span className="text-600 font-medium">Sign in to continue</span> */}
                        </div>

                        <div>
                            <label htmlFor="username" className="block font-medium mb-2">
                                Email
                            </label>
                            <InputText id="username" value={username} onChange={(e) => setUsername(e.target.value)} type="text" placeholder="username" className="w-full md:w-30rem mb-5" style={{ padding: '1rem' }} />

                            <label htmlFor="password" className="block font-medium mb-2">
                                Password
                            </label>
                            <Password feedback={false}  inputId="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" toggleMask className="w-full mb-5" inputClassName="w-full p-3 md:w-30rem"></Password>

                            <div className="flex align-items-center justify-content-between mb-5 gap-5">
                                {/* <div className="flex align-items-center">
                                    <Checkbox inputId="rememberme1" checked={checked} onChange={(e) => setChecked(e.checked ?? false)} className="mr-2"></Checkbox>
                                    <label htmlFor="rememberme1">Remember me</label>
                                </div> */}
                                <a onClick={() => {
                                    // setRequestPasswordResset(true)
                                    //TODO send to backend to reset pass using supabase.auth with service key
                                    requestRessetPassword()
                                }} className="font-medium no-underline ml-2 text-right cursor-pointer" style={{ color: 'var(--primary-color)' }}>
                                   Mot de passe oublié?
                                </a>
                                <Button label="Sign In" className="w-full p-3 " onClick={onSubmit} ></Button>
                            </div>
                            {error && <p className='error p-error'>{error}</p>}
                        </div>
                    </div>

                </div>}

                {
                    requestPasswordResset && <div
                        style={{
                            borderRadius: '56px',
                            padding: '0.4rem',
                            background: 'linear-gradient(180deg, var(--primary-color) 10%, rgba(33, 150, 243, 0) 30%)'
                        }}
                    >
                        <div className="w-full surface-card py-4 px-5 sm:px-8" style={{ borderRadius: '53px' }}>
                            <div className="text-center mb-5">
                                <img src={`/layout/images/tooth.png`} alt="Sakai logo" className="mb-5 w-4rem flex-shrink-0" />
                                {/* <img src="/demo/images/login/avatar.png" alt="Image" height="50" className="mb-3" /> */}
                                <div className="text-900 text-3xl font-medium mb-3">Prothesus</div>
                                <span className="text-600 font-medium">Changement du mot de passe</span>
                            </div>

                            <div>
                                <label htmlFor="password" className="block text-900 text-xl font-medium mb-2">
                                    Mot de passe
                                </label>
                                <InputText id="password" value={password_} onChange={(e) => setPassword_(e.target.value)} type="text" placeholder="password" className="w-full md:w-30rem mb-5" style={{ padding: '1rem' }} />

                                <label htmlFor="confirmPassword" className="block text-900 font-medium text-xl mb-2">
                                    Confirmation mot de passe
                                </label>
                                <Password inputId="confirmPassword" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Confirm Password" toggleMask className="w-full mb-5" inputClassName="w-full p-3 md:w-30rem"></Password>

                                <div className="flex align-items-center justify-content-between mb-5 gap-5">


                                    {/* <Button key={'undobtn'} severity='help' label="Annuler" className="w-full p-3 text-xl" onClick={()=>setRequestPasswordResset(false)} ></Button> */}
                                    <Button key={'sbmtbtn'} label="Changer le mot de passe" className="w-full p-3 text-xl" onClick={onSubmit} ></Button>
                                </div>
                                <p className='error'>{error}</p>
                            </div>
                        </div>

                    </div>
                }

            </div>
        </div>
    );
};

export default LoginPage;
