import React from 'react';
import { useForm } from 'react-hook-form';

type FormValues = {
    username: string;
    email: string;
    password: string;
};

const LoginForm = () => {
    const { register, handleSubmit } = useForm<FormValues>({
        defaultValues: {
            username: '',
            email: '',
            password: '',
        },
    });

    const onSubmit = (data: FormValues) => {
        console.log('Form Data:', data);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
                <label>Username</label>
                <input
                    type="text"
                    placeholder="Enter your username"
                    {...register('username')}
                    className="border p-2 rounded w-full"
                />
            </div>

            <div>
                <label>Email</label>
                <input
                    type="email"
                    placeholder="Enter your email"
                    {...register('email')}
                    className="border p-2 rounded w-full"
                />
            </div>

            <div>
                <label>Password</label>
                <input
                    type="password"
                    placeholder="Enter your password"
                    {...register('password')}
                    className="border p-2 rounded w-full"
                />
            </div>

            <button
                type="submit"
                className="bg-blue-500 text-white py-2 px-4 rounded w-full"
            >
                Login
            </button>
        </form>
    );
};

export default LoginForm;
