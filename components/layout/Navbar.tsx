import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Menu, X, LogOut, Package } from 'lucide-react';
import { useCart } from '../../store/useCart';
import { useAuth } from '../../hooks/useAuth';
import { Theme } from '../../types';

interface NavbarProps {
  theme?: Theme;
}

export default function Navbar({ theme }: NavbarProps) {
  const navigate = useNavigate();
  const { cartCount, setIsCartOpen } = useCart();
  const { user, signOut } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const primaryColor = theme?.primary || '#2563eb';

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 transition-all duration-300 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div
            className="flex-shrink-0 cursor-pointer flex items-center gap-3"
            onClick={() => navigate('/')}
          >
            <img
              src="https://i.imgur.com/2CMQ6GJ.png"
              alt="Mansão Maromba"
              className="h-9 w-9 sm:h-10 sm:w-10 rounded-lg"
            />
            <span className="font-syncopate font-bold text-slate-900 tracking-wider hidden md:block">
              MANSÃO <span style={{ color: primaryColor }}>MAROMBA</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => navigate('/')}
              className="text-slate-600 hover:text-slate-900 transition-colors text-sm font-medium uppercase tracking-widest"
            >
              Home
            </button>

            {user && (
              <button
                onClick={() => navigate('/minha-conta')}
                className="text-slate-600 hover:text-slate-900 transition-colors text-sm font-medium uppercase tracking-widest flex items-center gap-2"
              >
                <Package size={16} />
                Meus Pedidos
              </button>
            )}

            {/* Cart Icon */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-slate-600 hover:text-slate-900 transition-colors"
            >
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-white"
                  style={{ backgroundColor: primaryColor }}
                >
                  {cartCount}
                </span>
              )}
            </button>

            {/* User Menu */}
            {user ? (
              <div className="flex items-center gap-4 pl-4 border-l border-slate-200">
                <div className="text-right hidden lg:block">
                  <p className="text-xs text-slate-500">Olá,</p>
                  <p className="text-sm font-bold text-slate-900 max-w-[100px] truncate">
                    {user.user_metadata?.full_name?.split(' ')[0] || 'Marombeiro'}
                  </p>
                </div>
                <button
                  onClick={handleSignOut}
                  className="p-2 text-slate-600 hover:text-red-600 transition-colors"
                  title="Sair"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <button
                onClick={() => navigate('/login')}
                className="px-6 py-2 rounded-full font-bold text-white transition-transform hover:scale-105"
                style={{ backgroundColor: primaryColor }}
              >
                ENTRAR
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-slate-600 hover:text-slate-900"
            >
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-white"
                  style={{ backgroundColor: primaryColor }}
                >
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-900 p-2"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-slate-200 absolute w-full">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <button
              onClick={() => {
                navigate('/');
                setIsMobileMenuOpen(false);
              }}
              className="block w-full text-left px-4 py-3.5 text-slate-700 hover:bg-slate-100 rounded-lg"
            >
              HOME
            </button>

            {user && (
              <button
                onClick={() => {
                  navigate('/minha-conta');
                  setIsMobileMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-3.5 text-slate-700 hover:bg-slate-100 rounded-lg flex items-center gap-2"
              >
                <Package size={18} />
                MEUS PEDIDOS
              </button>
            )}

            {user ? (
              <button
                onClick={async () => {
                  await handleSignOut();
                  setIsMobileMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-3.5 text-red-600 hover:bg-slate-100 rounded-lg flex items-center gap-2"
              >
                <LogOut size={18} />
                SAIR
              </button>
            ) : (
              <button
                onClick={() => {
                  navigate('/login');
                  setIsMobileMenuOpen(false);
                }}
                className="block w-full text-center px-4 py-3.5 mt-4 rounded-lg font-bold text-white"
                style={{ backgroundColor: primaryColor }}
              >
                ENTRAR
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
