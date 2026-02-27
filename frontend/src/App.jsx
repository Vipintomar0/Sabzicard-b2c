import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ShoppingCart, Menu, Search, MapPin, Globe } from 'lucide-react';

function App() {
    const { t, i18n } = useTranslation();
    const [cart, setCart] = useState([]);
    const [pincode, setPincode] = useState('');
    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCat, setSelectedCat] = useState(null);

    const API_URL = 'http://localhost:5001/api';

    useEffect(() => {
        fetch(`${API_URL}/categories`)
            .then(res => res.json())
            .then(data => setCategories(data))
            .catch(err => console.error('Error fetching categories:', err));
    }, []);

    useEffect(() => {
        const url = selectedCat
            ? `${API_URL}/products?cat_id=${selectedCat}`
            : `${API_URL}/products`;

        setLoading(true);
        fetch(url)
            .then(res => res.json())
            .then(data => {
                setProducts(data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Error fetching products:', err);
                setLoading(false);
            });
    }, [selectedCat]);

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
    };

    const addToCart = (product) => {
        setCart([...cart, product]);
    };

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
            {/* Navbar */}
            <nav className="bg-white shadow-sm sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setSelectedCat(null)}>
                            <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                                <img src="/logo.svg" alt="Sabzicard" className="w-8 h-8 filter brightness-0 invert" />
                            </div>
                            <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
                                Sabzicard
                            </span>
                        </div>

                        <div className="hidden md:flex flex-1 max-w-md mx-8">
                            <div className="relative w-full">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <input
                                    type="text"
                                    placeholder={t('search_placeholder')}
                                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500"
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => changeLanguage(i18n.language === 'en' ? 'hi' : 'en')}
                                className="flex items-center gap-1 text-sm font-medium hover:text-primary-600 transition-colors"
                            >
                                <Globe className="w-4 h-4" />
                                {t(`languages.${i18n.language === 'en' ? 'hi' : 'en'}`)}
                            </button>

                            <div className="relative">
                                <ShoppingCart className="w-6 h-6 cursor-pointer hover:text-primary-600" />
                                {cart.length > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-primary-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                                        {cart.length}
                                    </span>
                                )}
                            </div>
                            <Menu className="w-6 h-6 md:hidden cursor-pointer" />
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero / Pincode Section */}
            <header className="bg-primary-600 text-white py-12 px-4 text-center">
                <h1 className="text-4xl md:text-5xl font-extrabold mb-4">{t('welcome')}</h1>
                <div className="max-w-md mx-auto flex gap-2 mt-8">
                    <div className="flex-1 relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            value={pincode}
                            onChange={(e) => setPincode(e.target.value)}
                            placeholder={t('enter_pincode')}
                            className="w-full pl-10 pr-4 py-3 rounded-lg text-gray-900 focus:outline-none"
                        />
                    </div>
                    <button className="bg-gray-900 text-white px-6 py-3 rounded-lg font-bold hover:bg-black transition-colors whitespace-nowrap">
                        {t('pincode_check')}
                    </button>
                </div>
            </header>

            {/* Content */}
            <main className="max-w-7xl mx-auto px-4 py-12">
                <section className="mb-12">
                    <h2 className="text-2xl font-bold mb-6">{t('categories')}</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                        {categories.map(cat => (
                            <div
                                key={cat.id}
                                onClick={() => setSelectedCat(cat.id)}
                                className={`bg-white p-6 rounded-2xl shadow-sm border ${selectedCat === cat.id ? 'border-primary-600 ring-2 ring-primary-500' : 'border-gray-100'} flex flex-col items-center gap-3 cursor-pointer hover:shadow-md transition-shadow group`}
                            >
                                <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center group-hover:bg-primary-100 transition-colors">
                                    <span className="text-3xl">{cat.icon || '🥦'}</span>
                                </div>
                                <span className="font-semibold text-gray-700">{i18n.language === 'en' ? cat.name_en : cat.name_hi}</span>
                            </div>
                        ))}
                    </div>
                </section>

                <section>
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold">{t('featured_products')}</h2>
                        {selectedCat && (
                            <button
                                onClick={() => setSelectedCat(null)}
                                className="text-primary-600 font-medium hover:underline"
                            >
                                {i18n.language === 'en' ? 'Show All' : 'सभी दिखाएं'}
                            </button>
                        )}
                    </div>
                    {loading ? (
                        <div className="flex justify-center py-12">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {products.map(product => (
                                <div key={product.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow">
                                    <div className="h-48 bg-gray-100 flex items-center justify-center">
                                        <span className="text-6xl text-primary-200">🥗</span>
                                    </div>
                                    <div className="p-5">
                                        <h3 className="text-lg font-bold mb-2">
                                            {i18n.language === 'en' ? product.name_en : product.name_hi}
                                        </h3>
                                        <p className="text-gray-500 mb-4">₹{product.price} / {product.unit}</p>
                                        <button
                                            onClick={() => addToCart(product)}
                                            className="w-full bg-primary-600 text-white py-2.5 rounded-xl font-bold hover:bg-primary-700 transition-colors flex items-center justify-center gap-2"
                                        >
                                            <ShoppingCart className="w-5 h-5" />
                                            {t('add_to_cart')}
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12 mt-20">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <p className="text-gray-400">© 2024 Sabzicard. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}

export default App;
