import { Fragment, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Dialog, Transition } from '@headlessui/react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Quizzes', to: '/quizzes' },
  { label: 'Leaderboard', to: '/leaderboard' },
  { label: 'Feedback', to: '/feedback' },
  { label: 'Admin', to: '/admin' },
];

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `text-sm uppercase tracking-[0.2em] transition ${
      isActive ? 'text-gold' : 'text-white/70 hover:text-white'
    }`;

  return (
    <header className="fixed inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/5 bg-aurora/40 px-6 py-4 backdrop-blur-xl">
        <Link to="/" className="font-display text-xl text-gold">
          CulturaX
        </Link>
        <nav className="hidden gap-8 lg:flex">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={navLinkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          {isAuthenticated ? (
            <>
              <span className="text-sm text-white/70">
                Welcome, <span className="text-gold">{user?.firstName}</span>
              </span>
              <Link
                to="/profile"
                className="rounded-full border border-gold/30 px-4 py-2 text-sm text-gold"
              >
                Profile
              </Link>
              <button
                type="button"
                onClick={logout}
                className="rounded-full bg-gold px-4 py-2 text-sm font-semibold text-midnight"
              >
                Logout
              </button>
            </>
          ) : (
            <div className="flex gap-3">
              <Link to="/login" className="text-sm text-white/80">
                Login
              </Link>
              <Link
                to="/signup"
                className="rounded-full bg-gradient-to-tr from-gold to-gold-strong px-4 py-2 text-sm font-semibold text-midnight shadow-glow"
              >
                Join CulturaX
              </Link>
            </div>
          )}
        </div>
        <button
          type="button"
          className="rounded-full border border-white/10 p-2 text-white lg:hidden"
          onClick={() => setMobileOpen(true)}
        >
          <Bars3Icon className="h-6 w-6" />
        </button>
      </div>

      <Transition show={mobileOpen} as={Fragment}>
        <Dialog as="div" className="relative z-40 lg:hidden" onClose={setMobileOpen}>
          <Transition.Child
            as={Fragment}
            enter="transition-opacity duration-200"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/50" />
          </Transition.Child>

          <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-aurora/90 p-6 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl text-gold">CulturaX</span>
              <button
                type="button"
                className="rounded-full border border-white/10 p-2 text-white"
                onClick={() => setMobileOpen(false)}
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>
            <div className="mt-10 flex flex-col gap-6 text-lg">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={navLinkClass}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
            <div className="mt-10 border-t border-white/10 pt-6">
              {isAuthenticated ? (
                <div className="flex flex-col gap-3">
                  <Link
                    to="/profile"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-full border border-gold/40 px-4 py-2 text-center text-gold"
                  >
                    Profile
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      setMobileOpen(false);
                    }}
                    className="rounded-full bg-gold px-4 py-2 text-center font-semibold text-midnight"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-full border border-white/20 px-4 py-2 text-center"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-full bg-gradient-to-tr from-gold to-gold-strong px-4 py-2 text-center font-semibold text-midnight"
                  >
                    Join CulturaX
                  </Link>
                </div>
              )}
            </div>
          </div>
        </Dialog>
      </Transition>
    </header>
  );
};

export default Navbar;

