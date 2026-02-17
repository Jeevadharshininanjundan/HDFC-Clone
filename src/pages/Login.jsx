import React, { useState } from 'react';

const Login = () => {
    const [customerId, setCustomerId] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        alert('This is a simulated login. No actual authentication happens.');
    };

    return (
        <div className="flex justify-center items-center min-h-[80vh] bg-gray-50 py-10">
            <div className="bg-white p-8 rounded shadow-lg w-full max-w-md border-t-4 border-primary">
                <div className="text-center mb-6">
                    <h2 className="text-2xl font-light text-gray-700">Welcome to <span className="font-bold">NetBanking</span></h2>
                </div>

                <div className="bg-blue-50 border border-blue-100 p-3 rounded mb-6 text-xs text-gray-600">
                    <p className="font-semibold text-blue-800 mb-1">Security Tips:</p>
                    <ul className="list-disc pl-4 space-y-1">
                        <li>Never share your password or OTP.</li>
                        <li>Ensure the URL starts with https://</li>
                        <li>Keep your mobile number updated.</li>
                    </ul>
                </div>

                <form onSubmit={handleLogin}>
                    <div className="mb-6">
                        <label htmlFor="customerId" className="block text-gray-700 text-sm font-bold mb-2">
                            Customer ID/ User ID
                        </label>
                        <input
                            type="text"
                            id="customerId"
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline focus:border-primary"
                            placeholder="Enter Customer ID"
                            value={customerId}
                            onChange={(e) => setCustomerId(e.target.value)}
                            required
                        />
                        <a href="#" className="text-xs text-primary mt-1 inline-block hover:underline">Forgot Customer ID?</a>
                    </div>

                    <button
                        type="submit"
                        className="bg-primary hover:bg-blue-800 text-white font-bold py-2 px-4 rounded w-full transition duration-300"
                    >
                        CONTINUE
                    </button>
                </form>

                <div className="mt-6 border-t border-gray-200 pt-4 text-center">
                    <p className="text-sm text-gray-600">New to NetBanking?</p>
                    <a href="#" className="text-sm text-primary font-bold hover:underline">Register Now</a>
                </div>
            </div>
        </div>
    );
};

export default Login;
