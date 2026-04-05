export const metadata = {
    title: "Contact Us",
    description: "Get in touch with RentHome",
};

export default function ContactPage() {
    return (
        <div>
            <section style={{ background: 'linear-gradient(to right, #065f46, #059669)' }} className="text-white py-12">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold mb-2">Contact Us</h1>
                    <p className="text-lg opacity-90">We are happy to help you find your next home</p>
                </div>
            </section>

            <section className="py-12">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

                        {/* Contact info */}
                        <div>
                            <h2 className="text-2xl font-bold mb-6 text-gray-900">Our Details</h2>
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <span className="text-2xl">📍</span>
                                    <div>
                                        <p className="font-semibold text-gray-800">Address</p>
                                        <p className="text-gray-600">14 Koriatovycha Sq, Uzhhorod</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="text-2xl">📞</span>
                                    <div>
                                        <p className="font-semibold text-gray-800">Phone</p>
                                        <p className="text-gray-600">+380 99 123-45-67</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="text-2xl">✉️</span>
                                    <div>
                                        <p className="font-semibold text-gray-800">Email</p>
                                        <p className="text-gray-600">info@renthome.ua</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="text-2xl">🕒</span>
                                    <div>
                                        <p className="font-semibold text-gray-800">Working Hours</p>
                                        <p className="text-gray-600">Mon–Fri: 9:00 – 18:00</p>
                                        <p className="text-gray-600">Sat: 10:00 – 15:00</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Placeholder for future form */}
                        <div>
                            <h2 className="text-2xl font-bold mb-6 text-gray-900">Send a Message</h2>
                            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                                <p className="text-gray-500">
                                    A contact form will be added in a later week. Stay tuned!
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </div>
    );
}