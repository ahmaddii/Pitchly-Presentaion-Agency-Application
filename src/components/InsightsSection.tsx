import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

// Define Status types for clarity
type SubscriptionStatus = 'idle' | 'submitting' | 'success' | 'error';

const InsightsSection = () => {
  const insights = [
    { 
      category: "Strategy", 
      title: "The Psychology of Investor Presentations", 
      excerpt: "Understanding what investors really want to see and how to structure your pitch for maximum impact.", 
      readTime: "5 min read", 
      date: "June, 2025",
     
      url: "https://medium.com/@malikahmad6666666" // Placeholder: Update with actual article URL
    },
    { 
      category: "Design", 
      title: "Data Visualization That Converts", 
      excerpt: "How to transform complex data into compelling visual stories that drive decision-making.", 
      readTime: "7 min read", 
      date: "July 12, 2025",
   
      url: "https://medium.com/@malikahmad6666666" // Placeholder: Update with actual article URL
    },
    { 
      category: "Trends", 
      title: "Future of Presentation Design", 
      excerpt: "Emerging trends in presentation design and how forward-thinking companies are adapting.", 
      readTime: "6 min read", 
      date: "Aug 8, 2025",
 
      url: "https://medium.com/@malikahmad6666666" // Placeholder: Update with actual article URL
    }
  ];

  const cardRefs = useRef<HTMLDivElement[]>([]);
  const newsletterRef = useRef<HTMLDivElement>(null);
  
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<SubscriptionStatus>('idle');
  const [message, setMessage] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'submitting' || status === 'success') return;

    setStatus('submitting');
    setMessage('Processing your request...');

    // Simulate an API call delay
    await new Promise(resolve => setTimeout(resolve, 1500)); 

    // Simulated Success Logic
    if (email && email.includes('@')) {
      setStatus('success');
      setMessage('Subscription successful. You will now receive our latest insights directly to your inbox. Thank you.');
      setEmail(''); 
    } else {
      setStatus('error');
      setMessage('Please ensure you enter a valid email address.');
    }
  };


  useEffect(() => {
    // Animate each insight card
    cardRefs.current.forEach((card, index) => {
      gsap.from(card, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        delay: index * 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
        },
      });
    });

    // Animate newsletter section
    if (newsletterRef.current) {
      gsap.from(newsletterRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: newsletterRef.current,
          start: "top 80%",
        },
      });
    }
  }, []);

  // Determine button text and styling based on status
  const getButtonContent = () => {
    switch (status) {
      case 'submitting':
        return 'Processing...';
      case 'success':
        return 'Subscribed!';
      case 'error':
        return 'Resubscribe';
      default:
        return 'Subscribe';
    }
  };

  return (
    <section id="insights" className="py-20 bg-secondary">
      <div className="section-padding">
        <div className="max-w-7xl mx-auto">
          {/* Section header remains the same */}
          <div className="flex items-end justify-between mb-16 border-b border-border pb-8">
            <div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-normal leading-tight mb-4">
                Latest Insights
              </h2>
              <p className="text-xl text-muted-foreground">
                Strategic thinking and industry perspectives from our team
              </p>
            </div>
            <button className="text-sm font-medium text-foreground/60 hover:text-foreground transition-colors">
              VIEW ALL ARTICLES
            </button>
          </div>

          {/* Insights grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {insights.map((insight, index) => (
              <article key={index} className="group cursor-pointer">
                <div
                  ref={(el) => el && (cardRefs.current[index] = el)}
                  className="bg-background p-8 rounded-2xl hover:shadow-lg transition-all duration-300 h-full"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-medium text-accent-green uppercase tracking-wider">
                      {insight.category}
                    </span>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span className="text-xs text-muted-foreground">{insight.readTime}</span>
                  </div>
                  
                  <h3 className="text-xl font-normal mb-4 group-hover:text-accent-green transition-colors duration-300">
                    {insight.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {insight.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{insight.date}</span>
                    {/* 🚀 CHANGED TO ANCHOR TAG WITH URL AND TARGET="_BLANK" 🚀 */}
                    <a 
                        href={insight.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="group-hover:text-accent-green transition-colors duration-300"
                    >
                      Read more →
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Newsletter signup */}
          <div
            ref={newsletterRef}
            className="mt-20 bg-background p-8 rounded-2xl border border-border"
          >
            <div className="max-w-2xl mx-auto text-center">
              <h3 className="text-2xl font-normal mb-4">Stay in the loop</h3>
              <p className="text-muted-foreground mb-6">
                Get the latest insights on presentation strategy, design trends, and business growth 
                delivered to your inbox every month.
              </p>
              
              {/* Conditional Confirmation/Error Message - Always Visible */}
              {status !== 'idle' && (
                <p 
                  className={`
                    ${status === 'success' ? 'text-accent-green text-xl font-medium' : 'text-red-500 text-base'}
                    transition-all duration-300
                    mb-6 // Added margin bottom for spacing
                    ${status === 'success' ? 'mt-4' : ''}
                  `}
                >
                  {message}
                </p>
              )}
              
              {/* Form Wrapper and Handler - Hides on Success */}
              {status !== 'success' && (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                  <input 
                    type="email"
                    placeholder="Enter Your Email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 px-4 py-3 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-green text-black"
                    disabled={status === 'submitting'}
                  />
                  <button 
                    type="submit"
                    disabled={status === 'submitting'}
                    className={`
                      px-6 py-3 rounded-lg font-medium transition-colors duration-300 
                      ${
                        status === 'submitting' ? 'bg-gray-500 text-white cursor-not-allowed' :
                        'bg-accent-green text-background hover:bg-accent-green/90'
                      }
                    `}
                  >
                    {getButtonContent()}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InsightsSection;