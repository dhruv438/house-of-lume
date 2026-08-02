'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { createClient } from '@/utils/supabase/client';
import { Product } from '@/types/product';

const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "What is your ideal evening setting?",
    options: [
      { label: "Reading by a crackling fireplace", value: "woody" },
      { label: "A candlelit dinner party with friends", value: "floral" },
      { label: "A relaxing bubble bath with a glass of wine", value: "fresh" },
      { label: "Late night dessert and deep conversation", value: "sweet" }
    ]
  },
  {
    id: 2,
    question: "Which of these scents draws you in immediately?",
    options: [
      { label: "Sandalwood & Cedar", value: "woody" },
      { label: "Jasmine & Rose", value: "floral" },
      { label: "Sea Salt & Citrus", value: "fresh" },
      { label: "Vanilla & Amber", value: "sweet" }
    ]
  },
  {
    id: 3,
    question: "How would you describe your home decor style?",
    options: [
      { label: "Minimalist & Modern", value: "fresh" },
      { label: "Cozy & Vintage", value: "sweet" },
      { label: "Moody & Dramatic", value: "woody" },
      { label: "Bright & Botanical", value: "floral" }
    ]
  }
];

export default function FragranceQuizPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [products, setProducts] = useState<any[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(false);
  
  const supabase = createClient();

  const fetchProducts = async () => {
    setIsLoadingProducts(true);
    const { data } = await supabase.from('products').select('*').eq('is_active', true);
    if (data) {
      setProducts(data);
    }
    setIsLoadingProducts(false);
  };

  const handleAnswer = (value: string) => {
    const newAnswers = [...answers, value];
    
    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setAnswers(newAnswers);
      setCurrentStep(currentStep + 1);
    } else {
      setAnswers(newAnswers);
      fetchProducts().then(() => {
        setShowResults(true);
      });
    }
  };

  const getRecommendations = () => {
    // Tally up the dominant profile
    const counts: Record<string, number> = {};
    answers.forEach(a => counts[a] = (counts[a] || 0) + 1);
    const dominantTrait = Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
    
    // Pick products based on the dominant trait (scent_family matching)
    let recommended = products.filter(p => p.scent_family && p.scent_family.toLowerCase().includes(dominantTrait));
    
    // Fallback if none matched perfectly
    if (recommended.length === 0) {
      recommended = products.slice(0, 2);
    }
    
    return recommended.slice(0, 2);
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers([]);
    setShowResults(false);
  };

  if (showResults) {
    if (isLoadingProducts) {
      return (
        <div style={{ background: 'var(--cream)', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <p className="label-caps" style={{ color: 'var(--muted)' }}>Analyzing your scent profile...</p>
        </div>
      );
    }

    const recommendations = getRecommendations();
    return (
      <div style={{ background: 'var(--cream)', minHeight: '100vh', paddingBottom: '120px' }}>
        <div className="container-wide" style={{ paddingTop: '120px' }}>
          <div style={{ textAlign: 'center', marginBottom: '80px', paddingBottom: '80px', borderBottom: '1px solid var(--border-color)' }}>
            <p className="section-label" style={{ marginBottom: '16px', color: 'var(--gold-dark)' }}>Your Scent Profile</p>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: 'var(--ember)', marginBottom: '24px' }}>
              Perfect Matches
            </h1>
            <p style={{ fontSize: '15px', color: 'var(--muted)', maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}>
              Based on your answers, we've curated these specific fragrances that align perfectly with your space and mood.
            </p>
          </div>

          <div 
            style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
              gap: '40px', 
              maxWidth: '900px', 
              margin: '0 auto 80px' 
            }}
          >
            {recommendations.map(product => (
               <div key={product.id} style={{ display: 'flex', flexDirection: 'column' }}>
                 <Link href={`/product/${product.slug}`} style={{ position: 'relative', aspectRatio: '3/4', overflow: 'hidden', background: 'var(--cream-high)', marginBottom: '24px', display: 'block' }}>
                   <Image
                     src={product.images?.[0] || '/placeholder.png'}
                     alt={product.name}
                     fill
                     style={{ objectFit: 'cover', transition: 'transform 0.6s ease' }}
                     className="hover-scale"
                   />
                 </Link>
                 <div style={{ textAlign: 'center' }}>
                   <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--ember)', marginBottom: '8px' }}>
                     <Link href={`/product/${product.slug}`}>{product.name}</Link>
                   </h3>
                   <p className="label-caps" style={{ color: 'var(--muted)', fontSize: '10px', marginBottom: '12px' }}>
                     {product.scent_family}
                   </p>
                   <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', fontWeight: 600, color: 'var(--ember)' }}>
                     ₹{Number(product.price).toFixed(2)}
                   </p>
                 </div>
               </div>
            ))}
          </div>

          <div style={{ textAlign: 'center' }}>
            <button onClick={resetQuiz} className="btn btn-outline">
              Retake Quiz
            </button>
          </div>
        </div>

        <style>{`
          .hover-scale:hover {
            transform: scale(1.05);
          }
        `}</style>
      </div>
    );
  }

  const currentQ = QUIZ_QUESTIONS[currentStep];

  return (
    <div style={{ background: 'var(--cream)', minHeight: '100vh', display: 'flex', flexDirection: 'column', paddingTop: '80px' }}>
      <div style={{ width: '100%', height: '4px', background: 'var(--cream-highest)', position: 'fixed', top: '80px', left: 0, zIndex: 20 }}>
        <div 
          style={{ 
            height: '100%', 
            background: 'var(--gold)', 
            transition: 'width 0.5s ease-out',
            width: `${((currentStep) / QUIZ_QUESTIONS.length) * 100}%`
          }}
        />
      </div>

      <div className="container" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px 0', textAlign: 'center' }}>
        <div style={{ width: '100%', maxWidth: '680px' }}>
          <p className="section-label" style={{ marginBottom: '32px', color: 'var(--gold-dark)' }}>
            Question {currentStep + 1} of {QUIZ_QUESTIONS.length}
          </p>
          
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: 'var(--ember)', marginBottom: '64px', lineHeight: 1.2 }}>
            {currentQ.question}
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px' }}>
            {currentQ.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(option.value)}
                style={{
                  width: '100%',
                  background: 'var(--white)',
                  border: '1px solid var(--border-color)',
                  padding: '24px',
                  fontFamily: 'var(--font-body)',
                  fontSize: '14px',
                  color: 'var(--ember)',
                  letterSpacing: '0.05em',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  textAlign: 'center'
                }}
                className="quiz-option"
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .quiz-option:hover {
          border-color: var(--gold);
          background: rgba(201, 168, 76, 0.05) !important;
        }
      `}</style>
    </div>
  );
}
