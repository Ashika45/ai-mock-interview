'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const formSchema = z.object({
  username: z.string().min(2, 'Username must be at least 2 characters').optional(),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type FormValues = z.infer<typeof formSchema>;

const AuthPage = () => {
  const [isSignIn, setIsSignIn] = useState(true);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: '',
      email: '',
      password: '',
    },
  });

  const onSubmit = (values: FormValues) => {
    console.log(isSignIn ? 'Sign In' : 'Sign Up', values);
    alert(`${isSignIn ? 'Sign In' : 'Sign Up'} submitted:\n${JSON.stringify(values, null, 2)}`);
  };

  

  return (
    <div className="card-border lg:min-w-[566px] mx-auto mt-10 p-8">
      {/* Logo as inline SVG */}
      <div className="flex flex-row gap-2 justify-center mb-4">
        <svg
          width="38"
          height="32"
          viewBox="0 0 38 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="38" height="32" fill="#3B82F6" />
          <text x="19" y="20" textAnchor="middle" fill="white" fontSize="12" fontFamily="sans-serif">
            PW
          </text>
        </svg>
        <h2 className="text-primary-100 text-2xl font-bold">PrepWise</h2>
      </div>

      <h3 className="text-center mb-6">Practice Job Interview With AI</h3>

      <h2 className="text-2xl font-bold mb-4 text-center">
        {isSignIn ? 'Sign In to Your Account' : 'Create a New Account'}
      </h2>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        {!isSignIn && (
          <div>
            <label className="block mb-1 font-medium">Username</label>
            <Controller
              control={form.control}
              name="username"
              render={({ field, fieldState }) => (
                <>
                  <Input {...field} placeholder="Enter your username" />
                  {fieldState.error && (
                    <p className="text-red-500 text-sm mt-1">{fieldState.error.message}</p>
                  )}
                </>
              )}
            />
          </div>
        )}

        <div>
          <label className="block mb-1 font-medium">Email</label>
          <Controller
            control={form.control}
            name="email"
            render={({ field, fieldState }) => (
              <>
                <Input {...field} type="email" placeholder="Enter your email" />
                {fieldState.error && (
                  <p className="text-red-500 text-sm mt-1">{fieldState.error.message}</p>
                )}
              </>
            )}
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Password</label>
          <Controller
            control={form.control}
            name="password"
            render={({ field, fieldState }) => (
              <>
                <Input {...field} type="password" placeholder="Enter your password" />
                {fieldState.error && (
                  <p className="text-red-500 text-sm mt-1">{fieldState.error.message}</p>
                )}
              </>
            )}
          />
        </div>

        <Button type="submit" className="w-full">
          {isSignIn ? 'Sign In' : 'Sign Up'}
        </Button>
      </form>

      {/* Toggle Sign In / Sign Up */}
      <p className="text-center mt-4">
        {isSignIn ? "Don't have an account?" : 'Already have an account?'}{' '}
        <button
          onClick={() => setIsSignIn(!isSignIn)}
          className="font-bold text-blue-500 ml-1"
        >
          {isSignIn ? 'Sign Up' : 'Sign In'}
        </button>
      </p>
    </div>
  );
};

export default AuthPage;
