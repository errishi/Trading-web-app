import React from 'react';
import HeroSignup from './HeroSignup';
import Options from './Options';
import Steps from './Steps';
import Benefits from './Benefits';
import AccountTypes from './AccountTypes';
import OpenAccount from '../OpenAccount';

function SignupPage() {
    return ( 
        <div>
            <HeroSignup/>
            <Options/>
            <Steps/>
            <Benefits/>
            <AccountTypes/>
            <OpenAccount/>
        </div>
     );
}

export default SignupPage;