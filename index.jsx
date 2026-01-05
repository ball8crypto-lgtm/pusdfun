import React, { useState } from 'react';
import { Wallet, Rocket, TrendingUp, DollarSign, Shield, Zap, Plus, Eye, Copy, Check, ChevronRight, Sparkles, Lock, Users, BarChart3, Coins } from 'lucide-react';

export default function PUSDfunLanding() {
  const LOGO_BASE64 = "data:image/png;base64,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...";
  
  const [connected, setConnected] = useState(false);
  const [activeTab, setActiveTab] = useState('create');
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    ticker: '',
    description: '',
    image: null
  });
  
  const [previewData, setPreviewData] = useState({
    name: 'YOUR COIN',
    ticker: 'COIN',
    description: 'Your amazing coin description will appear here...',
    marketCap: '0',
    liquidity: '0 USD1',
    holders: '0'
  });

  const creatorAddress = '0x8d0d000ee44948fc98c9b98a4fa4921476f08b0d';
  const claimableAmount = '0.00';

  const handleConnect = () => {
    setConnected(!connected);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (name === 'name' && value) {
      setPreviewData(prev => ({ ...prev, name: value }));
    }
    if (name === 'ticker' && value) {
      setPreviewData(prev => ({ ...prev, ticker: value.toUpperCase() }));
    }
    if (name === 'description' && value) {
      setPreviewData(prev => ({ ...prev, description: value }));
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(creatorAddress);
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2000);
  };



  const features = [
    {
      icon: DollarSign,
      title: 'USD1 Pairs Only',
      description: 'Trade with institutional-grade USD1 stablecoin backed 1:1 by U.S. treasuries',
      gradient: 'from-amber-400/20 to-yellow-500/20'
    },
    {
      icon: Shield,
      title: 'Fair Launch Mechanics',
      description: 'Bonding curve model ensures no pre-sales, no team allocations, pure community-driven launches',
      gradient: 'from-orange-400/20 to-amber-500/20'
    },
    {
      icon: Zap,
      title: 'Instant Liquidity',
      description: 'Automatic USD1 liquidity pool creation when your coin graduates to decentralized exchanges',
      gradient: 'from-yellow-400/20 to-orange-400/20'
    },
    {
      icon: BarChart3,
      title: 'Creator Rewards',
      description: 'Earn 0.5% of all trading fees on your coin - passive income from your creation',
      gradient: 'from-amber-500/20 to-orange-500/20'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-950/30 via-black to-orange-950/30"></div>
        
        {/* Glowing orbs */}
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-yellow-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(251,191,36,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(251,191,36,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,black,transparent)]"></div>
        
        {/* Radial gradient overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,black_100%)]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Navigation */}
        <nav className="container mx-auto px-6 py-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img 
              src={LOGO_BASE64}
              alt="PUSDfun Logo" 
              className="w-16 h-16 drop-shadow-2xl"
            />
            <div>
              <h1 className="text-3xl font-black tracking-tight bg-gradient-to-r from-amber-400 via-yellow-500 to-orange-500 bg-clip-text text-transparent">
                PUSDfun
              </h1>
              <p className="text-xs text-amber-500/70 tracking-widest uppercase font-bold">Powered by USD1</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="px-4 py-2 text-sm font-bold text-amber-400 hover:text-amber-300 transition-colors">
              Docs
            </button>
            <button className="px-4 py-2 text-sm font-bold text-amber-400 hover:text-amber-300 transition-colors">
              Stats
            </button>
            <button 
              onClick={handleConnect}
              className="px-6 py-3 bg-gradient-to-r from-amber-400 via-yellow-500 to-orange-500 rounded-full font-black text-sm tracking-wide shadow-xl shadow-amber-500/30 hover:shadow-amber-500/50 transition-all duration-300 text-black flex items-center gap-2 hover:scale-105"
            >
              <Wallet size={16} />
              {connected ? 'Connected' : 'Connect Wallet'}
            </button>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="container mx-auto px-6 py-32 text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/30 rounded-full text-sm font-bold text-amber-400 mb-10 backdrop-blur-sm shadow-lg shadow-amber-500/10">
            <Sparkles size={16} />
            First Pump.fun Fork Supporting USD1 Pairs
          </div>
          
          <h2 className="text-8xl md:text-9xl font-black mb-8 leading-none tracking-tight">
            <span className="bg-gradient-to-r from-amber-300 via-yellow-400 to-orange-400 bg-clip-text text-transparent drop-shadow-2xl">
              Launch Coins
            </span>
            <br />
            <span className="text-white drop-shadow-lg">With USD1</span>
          </h2>
          
          <p className="text-2xl text-gray-300 max-w-3xl mx-auto mb-16 leading-relaxed font-medium">
            The first Pump.fun-inspired launchpad that exclusively uses{' '}
            <span className="text-amber-400 font-black">USD1</span> stablecoin by World Liberty Financial.
            <br />
            <span className="text-gray-400 text-xl">Fair launches. Instant liquidity. Institutional-grade stability.</span>
          </p>

          <div className="flex items-center justify-center gap-4 flex-wrap">
            <button className="px-8 py-4 bg-gradient-to-r from-amber-400 via-yellow-500 to-orange-500 rounded-full font-black text-lg shadow-2xl shadow-amber-500/40 hover:shadow-amber-500/60 transition-all duration-300 text-black flex items-center gap-3 hover:scale-105 group">
              <Rocket size={20} className="group-hover:rotate-12 transition-transform" />
              Launch Your Coin
              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-white/5 backdrop-blur-sm border border-amber-500/30 rounded-full font-bold text-lg hover:bg-white/10 transition-all duration-300 text-amber-400 flex items-center gap-3">
              <Eye size={20} />
              Explore Coins
            </button>
          </div>
        </section>

        {/* Visual Divider */}
        <div className="container mx-auto px-6 mb-24">
          <div className="h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent"></div>
        </div>

        {/* Features */}
        <section className="container mx-auto px-6 py-32">
          <div className="text-center mb-20">
            <h3 className="text-6xl md:text-7xl font-black mb-6 bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Why PUSDfun?
            </h3>
            <p className="text-gray-300 text-2xl font-medium">Institutional stability meets memecoin innovation</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, idx) => (
              <div 
                key={idx}
                className={`p-10 bg-gradient-to-br ${feature.gradient} backdrop-blur-xl rounded-3xl border border-amber-500/30 hover:border-amber-500/50 transition-all duration-500 group hover:scale-[1.03] shadow-xl hover:shadow-2xl hover:shadow-amber-500/20`}
              >
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 p-[3px] mb-8 group-hover:scale-110 transition-transform duration-500 shadow-xl shadow-amber-500/40">
                  <div className="w-full h-full rounded-2xl bg-black flex items-center justify-center">
                    <feature.icon size={36} className="text-amber-400" />
                  </div>
                </div>
                <h4 className="text-3xl font-black text-white mb-4">{feature.title}</h4>
                <p className="text-gray-300 leading-relaxed text-lg">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Create Coin Section */}
        <section id="create" className="container mx-auto px-6 py-32">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h3 className="text-6xl md:text-7xl font-black mb-6 bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-500 bg-clip-text text-transparent">
                Create Your Coin
              </h3>
              <p className="text-gray-300 text-2xl font-medium">Launch in 60 seconds, trade immediately with USD1</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Creation Form */}
              <div className="p-8 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl rounded-3xl border border-amber-500/30">
                <h4 className="text-2xl font-black text-white mb-6 flex items-center gap-2">
                  <Plus className="text-amber-400" size={24} />
                  Coin Details
                </h4>
                
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-bold text-amber-400 mb-2 uppercase tracking-wider">
                      Coin Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter coin name"
                      className="w-full px-4 py-3 bg-black/50 border border-amber-500/30 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-amber-500 transition-colors font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-amber-400 mb-2 uppercase tracking-wider">
                      Ticker Symbol
                    </label>
                    <input
                      type="text"
                      name="ticker"
                      value={formData.ticker}
                      onChange={handleInputChange}
                      placeholder="e.g., PEPE"
                      maxLength="6"
                      className="w-full px-4 py-3 bg-black/50 border border-amber-500/30 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-amber-500 transition-colors font-medium uppercase"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-amber-400 mb-2 uppercase tracking-wider">
                      Description
                    </label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      placeholder="Tell the world about your coin..."
                      rows="4"
                      className="w-full px-4 py-3 bg-black/50 border border-amber-500/30 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-amber-500 transition-colors font-medium resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-amber-400 mb-2 uppercase tracking-wider">
                      Coin Image
                    </label>
                    <div className="border-2 border-dashed border-amber-500/30 rounded-xl p-8 text-center hover:border-amber-500/50 transition-colors cursor-pointer">
                      <Coins className="mx-auto text-amber-400 mb-2" size={32} />
                      <p className="text-gray-400 text-sm">Click to upload or drag & drop</p>
                      <p className="text-gray-600 text-xs mt-1">PNG, JPG, GIF (Max 2MB)</p>
                    </div>
                  </div>

                  <div className="pt-4">
                    <button className="w-full px-6 py-4 bg-gradient-to-r from-amber-400 via-yellow-500 to-orange-500 rounded-xl font-black text-lg shadow-xl shadow-amber-500/30 hover:shadow-amber-500/50 transition-all duration-300 text-black flex items-center justify-center gap-2 hover:scale-[1.02]">
                      <Rocket size={20} />
                      Launch Coin (Free)
                    </button>
                    <p className="text-xs text-gray-500 text-center mt-3">
                      No upfront cost • Creator earns 0.5% of all trades
                    </p>
                  </div>
                </div>
              </div>

              {/* Live Preview */}
              <div className="p-8 bg-gradient-to-br from-amber-500/10 to-orange-500/10 backdrop-blur-xl rounded-3xl border border-amber-500/30">
                <h4 className="text-2xl font-black text-white mb-6 flex items-center gap-2">
                  <Eye className="text-amber-400" size={24} />
                  Live Preview
                </h4>

                <div className="bg-black/50 rounded-2xl p-6 border border-amber-500/20">
                  {/* Coin Header */}
                  <div className="flex items-start gap-4 mb-6 pb-6 border-b border-amber-500/20">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center flex-shrink-0 shadow-xl shadow-amber-500/30">
                      <Coins size={40} className="text-black" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h5 className="text-2xl font-black text-white mb-1 truncate">{previewData.name}</h5>
                      <p className="text-amber-400 font-black text-lg">${previewData.ticker}</p>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="mb-6">
                    <p className="text-gray-400 text-sm leading-relaxed">{previewData.description}</p>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    <div className="bg-amber-500/5 rounded-xl p-3 border border-amber-500/10">
                      <p className="text-xs text-gray-500 font-bold uppercase mb-1">Market Cap</p>
                      <p className="text-white font-black">${previewData.marketCap}</p>
                    </div>
                    <div className="bg-amber-500/5 rounded-xl p-3 border border-amber-500/10">
                      <p className="text-xs text-gray-500 font-bold uppercase mb-1">Liquidity</p>
                      <p className="text-white font-black">{previewData.liquidity}</p>
                    </div>
                    <div className="bg-amber-500/5 rounded-xl p-3 border border-amber-500/10">
                      <p className="text-xs text-gray-500 font-bold uppercase mb-1">Holders</p>
                      <p className="text-white font-black">{previewData.holders}</p>
                    </div>
                  </div>

                  {/* Trading Buttons */}
                  <div className="grid grid-cols-2 gap-3">
                    <button className="px-4 py-3 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl font-bold text-sm text-white hover:scale-105 transition-transform">
                      Buy with USD1
                    </button>
                    <button className="px-4 py-3 bg-gradient-to-r from-red-500 to-rose-600 rounded-xl font-bold text-sm text-white hover:scale-105 transition-transform">
                      Sell for USD1
                    </button>
                  </div>
                </div>

                {/* Bonding Curve Info */}
                <div className="mt-6 p-4 bg-amber-500/5 rounded-xl border border-amber-500/20">
                  <div className="flex items-start gap-3">
                    <TrendingUp className="text-amber-400 flex-shrink-0 mt-1" size={20} />
                    <div>
                      <p className="text-white font-bold text-sm mb-1">Bonding Curve Active</p>
                      <p className="text-gray-400 text-xs leading-relaxed">
                        Price increases with each buy. At 30 USD1 liquidity, coin graduates to DEX with automatic LP creation.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Creator Fee Claim Section */}
        <section id="claim" className="container mx-auto px-6 py-32">
          <div className="max-w-4xl mx-auto">
            <div className="p-12 bg-gradient-to-br from-amber-500/10 via-orange-500/10 to-amber-500/10 backdrop-blur-xl rounded-3xl border border-amber-500/30 relative overflow-hidden shadow-2xl">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-xl shadow-amber-500/30">
                    <DollarSign size={32} className="text-black" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-black text-white">Creator Fee Claims</h3>
                    <p className="text-amber-400 font-bold">Earn passive income from your creations</p>
                  </div>
                </div>

                {!connected ? (
                  <div className="text-center py-12">
                    <Lock className="mx-auto text-amber-400 mb-4" size={48} />
                    <h4 className="text-2xl font-black text-white mb-3">Connect to Claim Fees</h4>
                    <p className="text-gray-400 mb-6">Connect your wallet to view and claim your creator fees</p>
                    <button 
                      onClick={handleConnect}
                      className="px-8 py-4 bg-gradient-to-r from-amber-400 via-yellow-500 to-orange-500 rounded-full font-black text-lg shadow-xl shadow-amber-500/30 hover:shadow-amber-500/50 transition-all duration-300 text-black flex items-center gap-3 mx-auto hover:scale-105"
                    >
                      <Wallet size={20} />
                      Connect Wallet
                    </button>
                  </div>
                ) : (
                  <div>
                    {/* Connected Address */}
                    <div className="mb-6 p-4 bg-black/30 rounded-xl border border-amber-500/20">
                      <p className="text-xs text-gray-500 font-bold uppercase mb-2 tracking-wider">Your Wallet</p>
                      <div className="flex items-center justify-between">
                        <code className="text-amber-400 font-mono text-sm">{creatorAddress}</code>
                        <button 
                          onClick={copyToClipboard}
                          className="p-2 hover:bg-amber-500/10 rounded-lg transition-colors"
                        >
                          {copiedAddress ? (
                            <Check size={16} className="text-green-400" />
                          ) : (
                            <Copy size={16} className="text-gray-400" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Claimable Amount */}
                    <div className="mb-6 p-6 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-2xl border border-amber-500/30">
                      <p className="text-sm text-gray-400 font-bold uppercase mb-2 tracking-wider">Total Claimable</p>
                      <div className="flex items-baseline gap-2 mb-4">
                        <span className="text-5xl font-black text-white">{claimableAmount}</span>
                        <span className="text-2xl font-black text-amber-400">USD1</span>
                      </div>
                      <p className="text-gray-400 text-sm">
                        ≈ ${claimableAmount} USD at current rates
                      </p>
                    </div>

                    {/* Coins Created */}
                    <div className="mb-6">
                      <h4 className="text-lg font-black text-white mb-4">Your Coins</h4>
                      <div className="p-8 bg-black/20 rounded-xl border border-amber-500/20 text-center">
                        <Coins className="mx-auto text-amber-400/40 mb-3" size={40} />
                        <p className="text-gray-400 text-sm">No coins created yet</p>
                        <p className="text-gray-500 text-xs mt-1">Launch your first coin to start earning fees</p>
                      </div>
                    </div>

                    {/* Claim Button */}
                    <button className="w-full px-6 py-5 bg-gradient-to-r from-amber-400 via-yellow-500 to-orange-500 rounded-xl font-black text-xl shadow-2xl shadow-amber-500/40 hover:shadow-amber-500/60 transition-all duration-300 text-black flex items-center justify-center gap-3 hover:scale-[1.02] group">
                      <Zap size={24} className="group-hover:rotate-12 transition-transform" />
                      Claim All Fees
                    </button>
                    <p className="text-xs text-gray-500 text-center mt-3">
                      Gas fees will be deducted • Instant transfer to your wallet
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Fee Structure Info */}
            <div className="mt-8 grid md:grid-cols-2 gap-4">
              <div className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-amber-500/20">
                <h5 className="text-white font-black mb-3 flex items-center gap-2">
                  <BarChart3 size={20} className="text-amber-400" />
                  Fee Structure
                </h5>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-amber-400"></div>
                    <span><strong className="text-white">0.5%</strong> creator fee on all trades</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-amber-400"></div>
                    <span><strong className="text-white">1%</strong> platform fee (standard)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-amber-400"></div>
                    <span>Fees accumulate in real-time</span>
                  </li>
                </ul>
              </div>

              <div className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-amber-500/20">
                <h5 className="text-white font-black mb-3 flex items-center gap-2">
                  <Shield size={20} className="text-amber-400" />
                  Claim Anytime
                </h5>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-amber-400"></div>
                    <span>No minimum threshold required</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-amber-400"></div>
                    <span>Instant USD1 transfer</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-amber-400"></div>
                    <span>Unlimited claim frequency</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Tech Section */}
        <section className="container mx-auto px-6 py-32">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-20">
              <h3 className="text-6xl md:text-7xl font-black mb-6 bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-500 bg-clip-text text-transparent">
                The Technology
              </h3>
              <p className="text-gray-300 text-2xl font-medium">Built on proven mechanics, powered by institutional infrastructure</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* USD1 Tech */}
              <div className="p-8 bg-gradient-to-br from-amber-500/10 to-orange-500/10 backdrop-blur-xl rounded-3xl border border-amber-500/30">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center mb-6 shadow-xl shadow-amber-500/30">
                  <Shield size={32} className="text-black" />
                </div>
                <h4 className="text-2xl font-black text-white mb-4">USD1 Stablecoin</h4>
                <div className="space-y-3 text-gray-400 text-sm leading-relaxed">
                  <p>
                    <strong className="text-white">World Liberty Financial's USD1</strong> is a fully-backed stablecoin maintaining 1:1 parity with the U.S. dollar.
                  </p>
                  <ul className="space-y-2 ml-4">
                    <li className="flex items-start gap-2">
                      <span className="text-amber-400 mt-1">•</span>
                      <span>100% backed by U.S. treasuries and cash equivalents</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-400 mt-1">•</span>
                      <span>Regulated custody via BitGo Trust Company</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-400 mt-1">•</span>
                      <span>Monthly attestation reports for full transparency</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-400 mt-1">•</span>
                      <span>Zero minting and redemption fees</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-400 mt-1">•</span>
                      <span>Multi-chain support (Ethereum, BNB, Solana, Tron)</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Pump.fun Mechanics */}
              <div className="p-8 bg-gradient-to-br from-orange-500/10 to-amber-500/10 backdrop-blur-xl rounded-3xl border border-amber-500/30">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-400 flex items-center justify-center mb-6 shadow-xl shadow-orange-500/30">
                  <TrendingUp size={32} className="text-black" />
                </div>
                <h4 className="text-2xl font-black text-white mb-4">Bonding Curve Model</h4>
                <div className="space-y-3 text-gray-400 text-sm leading-relaxed">
                  <p>
                    <strong className="text-white">Proven Pump.fun mechanics</strong> adapted for USD1 pairs, ensuring fair and transparent launches.
                  </p>
                  <ul className="space-y-2 ml-4">
                    <li className="flex items-start gap-2">
                      <span className="text-amber-400 mt-1">•</span>
                      <span>Linear bonding curve pricing - price increases with demand</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-400 mt-1">•</span>
                      <span>800M token supply on bonding curve</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-400 mt-1">•</span>
                      <span>Automatic graduation at 30 USD1 liquidity threshold</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-400 mt-1">•</span>
                      <span>Instant DEX listing with preserved liquidity</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-400 mt-1">•</span>
                      <span>No pre-sales, no team allocation, fully community-driven</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Additional Tech Info */}
            <div className="mt-8 p-8 bg-black/30 backdrop-blur-sm rounded-3xl border border-amber-500/20">
              <h4 className="text-2xl font-black text-white mb-6 flex items-center gap-2">
                <Zap className="text-amber-400" size={24} />
                How PUSDfun Works
              </h4>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center mb-4 text-2xl font-black text-amber-400">
                    1
                  </div>
                  <h5 className="text-white font-black mb-2">Create Coin</h5>
                  <p className="text-gray-400 text-sm">Launch your coin with name, ticker, and image. Deployment is free - costs passed to first buyer.</p>
                </div>
                <div>
                  <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center mb-4 text-2xl font-black text-amber-400">
                    2
                  </div>
                  <h5 className="text-white font-black mb-2">Trade on Curve</h5>
                  <p className="text-gray-400 text-sm">Buy/sell with USD1 on the bonding curve. Price rises with demand, liquidity builds automatically.</p>
                </div>
                <div>
                  <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center mb-4 text-2xl font-black text-amber-400">
                    3
                  </div>
                  <h5 className="text-white font-black mb-2">Graduate to DEX</h5>
                  <p className="text-gray-400 text-sm">At 30 USD1 liquidity, coin graduates to PumpSwap with automatic LP creation.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="container mx-auto px-6 py-16 border-t border-amber-500/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-4">
              <img 
                src={LOGO_BASE64}
                alt="PUSDfun Logo" 
                className="w-12 h-12 drop-shadow-2xl"
              />
              <div>
                <p className="text-white font-black text-xl">PUSDfun</p>
                <p className="text-xs text-gray-500 font-bold">Powered by USD1 × Inspired by Pump.fun</p>
              </div>
            </div>
            
            <div className="flex items-center gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors font-bold">Documentation</a>
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors font-bold">Twitter</a>
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors font-bold">Telegram</a>
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors font-bold">Discord</a>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-amber-500/10 text-center text-xs text-gray-600">
            <p className="mb-2">
              PUSDfun is an independent project utilizing USD1 stablecoin by World Liberty Financial.
            </p>
            <p>
              Not affiliated with Pump.fun. Educational demo only - not financial advice.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
