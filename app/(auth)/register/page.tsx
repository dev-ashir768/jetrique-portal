import RegisterForm from '@/features/auth/register-form'
import Image from 'next/image'
import React from 'react'

const Register = () => {
  return (
    <div className="space-y-8">
          {/* Header */}
          <div className="space-y-2">
            {/* Mobile logo */}
            <div className="mb-6 lg:hidden">
              <Image
                src="/logos/Jetrique-Final-Logo.png"
                alt="/logo.png"
                width={140}
                height={25}
                priority
              />
            </div>
    
            <h1 className="text-2xl font-bold tracking-wider font-primary">
              Welcome back
            </h1>
            <p className="text-sm text-muted-foreground">
             Register your account to continue.
            </p>
          </div>
    
          {/* Form */}
          <RegisterForm />
          
        </div>
  )
}

export default Register