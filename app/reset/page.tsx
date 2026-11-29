/* eslint-disable @next/next/no-img-element */
'use client';
import { useRouter } from 'next/navigation';
import React, { useContext, useState } from 'react';
import { Checkbox } from 'primereact/checkbox';
import { Button } from 'primereact/button';
import { Password } from 'primereact/password';
import { LayoutContext } from '../../layout/context/layoutcontext';
import { InputText } from 'primereact/inputtext';
import { classNames } from 'primereact/utils';
import { createClient } from '@/utils/supabase/client';

const ResetPage = () => {
    const router = useRouter();
    const [confirmPassword, setConfirmPassword] = React.useState<string>('');
    const [password, setPassword] = React.useState<string>('');
    const [error, setError] = React.useState('');
    const supabase = createClient()
    const onSubmit = async (e) => {
        // e.preventDefault()
        if(password.length===0) return;
        try {
            const {data,error} = await supabase.auth.updateUser({password:password})
            if (error) {
                setError('Failed to reset user password');
                return;
            };
            console.log(data)
            if (data) {
                router.push('/');
            } 
        } catch (err) {
            setError('Failed to authenticate user');
        }
    };
    const { layoutConfig } = useContext(LayoutContext);

    const containerClassName = classNames(' py-4 surface-ground flex align-items-center justify-content-center min-h-screen min-w-screen overflow-hidden', { 'p-input-filled': layoutConfig?.inputStyle === 'filled' });

    return (
        <div className={containerClassName}>
            <div className="flex flex-column align-items-center justify-content-center">

                <div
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
                                Nouveau mot de passe
                            </label>
                            <Password id="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Nouveau mot de passe" className="w-full mb-5" toggleMask inputClassName="w-full p-3 md:w-30rem" />
                            {true && <small className="w-full mb-5" style={{ visibility: password !== confirmPassword ? 'visible' : 'hidden' }} id="password-error" className='p-error'>
                                Mot de passe non identique.
                            </small>}
                            <label htmlFor="confirmPassword" className="block text-900 font-medium text-xl mb-2">
                                Confirmation nouveau mot de passe
                            </label>
                            <Password inputId="confirmPassword" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Confirmer nouveau mot de passe" toggleMask className="w-full mb-5" inputClassName="w-full p-3 md:w-30rem"></Password>
                            {true && <small className="w-full mb-5" style={{ visibility: password !== confirmPassword ? 'visible' : 'hidden' }} id="password-error" className='p-error'>
                                Mot de passe non identique.
                            </small>}
                            <div className="flex align-items-center justify-content-between mb-5 gap-5">                    
                                <Button disabled={(password !== confirmPassword)||(password==='')||(confirmPassword==='')} key={'sbmtbtn'} label="Changer le mot de passe" className="w-full p-3 text-xl" onClick={onSubmit} ></Button>
                            </div>  
                            <p className='error'>{error}</p> 
                        </div>
                    </div>
                    
                </div>
            </div>
        </div>
    );
};

export default ResetPage;
