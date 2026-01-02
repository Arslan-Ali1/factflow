
import React from 'react';

export const PrivacyPolicy: React.FC = () => (
  <div className="max-w-4xl mx-auto px-4 py-20 prose prose-slate">
    <h1 className="text-4xl font-extrabold mb-8 tracking-tight">Privacy Policy</h1>
    <p>Last updated: November 2024</p>
    <p>At <strong>FactFlow</strong>, accessible from factflow.com, your privacy is our core concern. This document outlines how we protect your data while you consume our content.</p>
    
    <h2 className="text-2xl font-bold mt-10">1. Data Sovereignty</h2>
    <p>We believe your data belongs to you. We do not sell your reading habits to third-party advertisers. We collect minimal telemetry to improve site performance.</p>
    
    <h2 className="text-2xl font-bold mt-10">2. Analytics</h2>
    <p>We use privacy-first analytics to understand which facts are resonating most with our audience without identifying individual users.</p>

    <h2 className="text-2xl font-bold mt-10">3. Cookies</h2>
    <p>FactFlow uses essential cookies for session management and preference storage. Non-essential tracking is strictly opt-in.</p>
  </div>
);

export const TermsConditions: React.FC = () => (
  <div className="max-w-4xl mx-auto px-4 py-20 prose prose-slate">
    <h1 className="text-4xl font-extrabold mb-8 tracking-tight">Terms & Conditions</h1>
    <p>Welcome to <strong>FactFlow</strong>!</p>
    <p>By accessing factflow.com, you agree to abide by our standards of intellectual integrity and the following terms.</p>
    
    <h2 className="text-2xl font-bold mt-10">1. Content Integrity</h2>
    <p>All materials on FactFlow are protected by international copyright laws. You may quote up to 100 words with a mandatory backlink to the original source.</p>
    
    <h2 className="text-2xl font-bold mt-10">2. Prohibited Use</h2>
    <p>Users are strictly prohibited from using FactFlow content to train large language models without explicit written permission from the FactFlow Media Group.</p>

    <h2 className="text-2xl font-bold mt-10">3. Accuracy of Information</h2>
    <p>While we strive for absolute precision, FactFlow is provided "as is". We encourage readers to cross-reference all data provided.</p>
  </div>
);
