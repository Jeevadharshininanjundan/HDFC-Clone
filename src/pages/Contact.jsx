import React from 'react';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

const Contact = () => {
    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-primary mb-8 border-b pb-4">Contact Us</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Contact Information */}
                <div>
                    <h2 className="text-xl font-bold text-gray-800 mb-6">Customer Care Channels</h2>

                    <div className="space-y-6">
                        <div className="flex items-start gap-4 p-4 bg-white rounded shadow-sm border border-gray-100">
                            <div className="p-3 bg-blue-50 rounded-full text-primary">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-800">Phone Banking</h3>
                                <p className="text-sm text-gray-600 mt-1">Call us on our toll-free number:</p>
                                <p className="text-lg font-bold text-primary mt-1">1800 1600 / 1800 2600</p>
                                <p className="text-xs text-gray-400 mt-1">Available 8:00 AM to 8:00 PM</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4 p-4 bg-white rounded shadow-sm border border-gray-100">
                            <div className="p-3 bg-blue-50 rounded-full text-primary">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-800">Email Us</h3>
                                <p className="text-sm text-gray-600 mt-1">For grievances and queries:</p>
                                <p className="text-lg font-bold text-primary mt-1">support@hdfcbank.com</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4 p-4 bg-white rounded shadow-sm border border-gray-100">
                            <div className="p-3 bg-blue-50 rounded-full text-primary">
                                <MessageCircle size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-800">Chat with EVA</h3>
                                <p className="text-sm text-gray-600 mt-1">Our AI Assistant is here to help 24x7.</p>
                                <button className="mt-2 text-sm text-secondary font-semibold hover:underline">Start Chat</button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="bg-white p-8 rounded-lg shadow-lg border-t-4 border-secondary">
                    <h2 className="text-xl font-bold text-gray-800 mb-6">Send us a message</h2>
                    <form>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div>
                                <label className="block text-sm text-gray-600 mb-1">First Name</label>
                                <input type="text" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-primary" />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-600 mb-1">Last Name</label>
                                <input type="text" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-primary" />
                            </div>
                        </div>
                        <div className="mb-4">
                            <label className="block text-sm text-gray-600 mb-1">Email Address</label>
                            <input type="email" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-primary" />
                        </div>
                        <div className="mb-4">
                            <label className="block text-sm text-gray-600 mb-1">Subject</label>
                            <select className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-primary bg-white">
                                <option>General Enquiry</option>
                                <option>Loan Related</option>
                                <option>Account Related</option>
                                <option>Credit Card Feedback</option>
                            </select>
                        </div>
                        <div className="mb-6">
                            <label className="block text-sm text-gray-600 mb-1">Message</label>
                            <textarea className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-primary h-32"></textarea>
                        </div>
                        <button className="w-full bg-primary text-white py-2 rounded font-bold hover:bg-blue-800 transition">Submit</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact;
