
import React, { useState, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { AuthModal } from './components/AuthModal';
import { WalletInfo } from './components/WalletInfo';
import { GamesMenu } from './components/GamesMenu';
import { GamesCarousel } from './components/GamesCarousel';
import { RecentWinners } from './components/RecentWinners';
import { SideMenu } from './components/SideMenu';
import { Marquee } from './components/Marquee';
import { PromoModal } from './components/PromoModal';
import { DepositModal } from './components/DepositModal';
import { WithdrawModal } from './components/WithdrawModal';
import { Notification } from './components/Notification';
import { Transaction } from './types';

const Coin: React.FC<{ left: number; delay: number; duration: number }> = ({ left, delay, duration }) => (
    <div 
        className="coin"
        style={{
            left: `${left}%`,
            animationDelay: `${delay}s`,
            animationDuration: `${duration}s`,
        }}
    />
);

const CoinRain: React.FC = () => {
    const coins = useMemo(() => Array.from({ length: 50 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 2,
        duration: Math.random() * 1.5 + 1.5,
    })), []);

    return (
        <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
            {coins.map(coin => <Coin key={coin.id} {...coin} />)}
        </div>
    );
};


const App: React.FC = () => {
  const [user, setUser] = useState<{ name: string } | null>(null);
  const [isSideMenuOpen, setIsSideMenuOpen] = useState(false);
  const [isPromoModalOpen, setIsPromoModalOpen] = useState(true);
  const [isDepositModalOpen, setIsDepositModalOpen] = useState(false);
  const [isWithdrawModalOpen, setIsWithdrawModalOpen] = useState(false);
  const [balance, setBalance] = useState(0);
  const [depositHistory, setDepositHistory] = useState<Transaction[]>([]);
  const [withdrawHistory, setWithdrawHistory] = useState<Transaction[]>([]);
  const [isCoinRaining, setIsCoinRaining] = useState(false);
  const [animateBalance, setAnimateBalance] = useState(false);
  const [notification, setNotification] = useState<{ title: string; message: string; } | null>(null);
  
  useEffect(() => {
    // Check local storage for user info on initial load
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogin = (name: string) => {
    const newUser = { name };
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
  };
  
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const handleDeposit = (amount: number) => {
    const bonus = amount >= 30 ? 150 : 0;
    setBalance(prev => prev + amount + bonus);
    setDepositHistory(prev => [{ id: Date.now(), amount, date: new Date(), status: 'Concluído' }, ...prev]);
    setIsDepositModalOpen(false);
    setIsCoinRaining(true);
    setAnimateBalance(true);
    setTimeout(() => setIsCoinRaining(false), 3000);
    setTimeout(() => setAnimateBalance(false), 1500);
  };
  
  const handleWithdraw = (amount: number) => {
      setBalance(prev => prev - amount);
      setWithdrawHistory(prev => [{ id: Date.now(), amount, date: new Date(), status: 'Pendente' }, ...prev]);
      
      setTimeout(() => {
        setNotification({
            title: 'PIX Recebido',
            message: `Você acabou de receber um PIX de ${amount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}.`,
        });
      }, 4000);
  };
  
  return (
    <div className="min-h-screen text-white font-sans">
      {isCoinRaining && <CoinRain />}

      {notification && (
        <Notification 
            title={notification.title}
            message={notification.message}
            onClose={() => setNotification(null)}
        />
      )}
      
      {!user && <AuthModal onRegisterSuccess={handleLogin} onLoginSuccess={handleLogin} />}

      {isPromoModalOpen && <PromoModal onClose={() => setIsPromoModalOpen(false)} />}
      
      {isDepositModalOpen && (
          <DepositModal 
            isOpen={isDepositModalOpen} 
            onClose={() => setIsDepositModalOpen(false)} 
            onDepositSuccess={handleDeposit}
            depositHistory={depositHistory}
          />
      )}

      {isWithdrawModalOpen && (
          <WithdrawModal
            isOpen={isWithdrawModalOpen}
            onClose={() => setIsWithdrawModalOpen(false)}
            onWithdrawSuccess={handleWithdraw}
            currentBalance={balance}
            withdrawHistory={withdrawHistory}
          />
      )}
      
      <SideMenu 
        isOpen={isSideMenuOpen} 
        onClose={() => setIsSideMenuOpen(false)}
        onDepositClick={() => setIsDepositModalOpen(true)}
      />
      
      <Header 
        user={user} 
        onLogoutClick={handleLogout} 
        onMenuClick={() => setIsSideMenuOpen(true)} 
      />
      
      <main className="pt-20 pb-24 px-4 max-w-7xl mx-auto">
        <WalletInfo 
          user={user} 
          balance={balance}
          onDepositClick={() => setIsDepositModalOpen(true)}
          onWithdrawClick={() => setIsWithdrawModalOpen(true)}
          animateBalance={animateBalance}
        />
        <Marquee />
        <GamesCarousel onDepositClick={() => setIsDepositModalOpen(true)}/>
        <GamesMenu onDepositClick={() => setIsDepositModalOpen(true)}/>
        <RecentWinners />
      </main>

      <BottomNav onDepositClick={() => setIsDepositModalOpen(true)} />
    </div>
  );
};

export default App;
