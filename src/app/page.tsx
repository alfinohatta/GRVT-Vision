import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { HeroSection } from '@/components/sections/hero-section';
import { ContentSection } from '@/components/sections/content-section';
import { FaqSection } from '@/components/sections/faq-section';
import { ContactSection } from '@/components/sections/contact-section';

const sectionConfigs = [
  { id: 'home', title: 'Home', shape: 'torusKnot', content: 'GRVT is a revolutionary hybrid crypto derivatives exchange, offering the perfect blend of a centralized user experience and decentralized, self-custodial security. We provide a robust platform for institutional and professional traders to execute complex strategies with unparalleled speed and efficiency. Trade with confidence, knowing your assets are always in your control. Our platform is built on a foundation of transparency, providing clear and comprehensive reporting to help you make informed decisions. We are committed to creating a fair and open market for all participants.' },
  { id: 'about', title: 'About', shape: 'sphere', content: 'GRVT’s core mission is to empower institutional investors with a secure, transparent, and high-performance trading environment. Our innovative hybrid exchange technology fuses the speed and reliability of centralized systems with the robust security and user control of decentralized exchanges. By integrating zk-Rollups, we offer unmatched scalability and privacy, ensuring that your trading activity remains confidential and secure. We are fully compliant with all KYC/AML regulations to ensure a safe and trustworthy trading experience for our clients. Our team is composed of seasoned professionals from both traditional finance and the crypto industry, bringing a wealth of knowledge and expertise to the platform.' },
  { id: 'services', title: 'Services', shape: 'cone', content: 'Our platform delivers a comprehensive suite of institutional-grade trading services. Benefit from high-speed order execution, deep liquidity, and advanced API access for algorithmic trading. We also provide support for sub-accounts, FIX protocol, and dedicated market-making programs to cater to the sophisticated needs of our clients. Our state-of-the-art cross-chain settlement system allows for seamless asset transfers between different blockchains, minimizing friction and maximizing capital efficiency. Furthermore, we offer bespoke solutions for institutions with unique trading requirements, ensuring that our platform can adapt to your specific needs.' },
  { id: 'collections', title: 'Collections', shape: 'tetrahedron', content: 'Explore our vast and expanding collection of tradable assets, including major cryptocurrencies, stablecoins, and groundbreaking tokenized assets. We are committed to continuously diversifying our offerings, providing you with access to the most promising and innovative digital assets available in the market. From perpetual futures to exotic options, our curated collections are designed to meet the demands of the most sophisticated trading strategies. Visit our platform to see the latest supported trading pairs. We conduct rigorous due diligence on all listed assets to ensure their quality and legitimacy, providing you with a safe and reliable trading environment.' },
  { id: 'pricing', title: 'Pricing', shape: 'octahedron', content: 'Our fee structure is engineered for competitiveness and complete transparency. We feature a tiered fee system based on your trading volume, with highly attractive rebates for market makers. Institutional clients can take advantage of custom pricing plans and significant volume-based discounts. We believe in providing value without compromise, which is why there are absolutely no hidden fees for deposits or withdrawals. Our goal is to provide a cost-effective trading environment that allows you to maximize your returns. We also offer detailed fee reports to help you track your trading costs and optimize your strategies.' },
  { id: 'testimonials', title: 'Testimonials', shape: 'torus', content: 'Our clients and partners trust GRVT for its unmatched reliability and cutting-edge technology. A leading asset manager recently stated, “GRVT’s hybrid model is a definitive game-changer for institutional crypto trading. The combination of CEX performance and DEX security is exactly what the market needs.” Explore our case studies to see how we help our clients achieve their financial goals and succeed in the dynamic world of crypto. We are proud of the strong relationships we have built with our users. Our commitment to client success is reflected in our dedicated support team, which is available 24/7 to assist with any inquiries.' },
  { id: 'partners', title: 'Partners', shape: 'dodecahedron', content: 'We foster a strong network of strategic partners, including premier technology providers, major liquidity sources, and key ecosystem players. These collaborations enable us to deliver a feature-rich and exceptionally robust trading platform. Our partners share our vision of creating a more open and accessible financial system for everyone. We are perpetually open to new partnerships that will enhance our ecosystem and bring more value to our users. By working together, we can drive innovation and shape the future of digital asset trading.' },
  { id: 'events', title: 'Events', shape: 'icosahedron', content: 'Stay ahead of the curve with our latest webinars, industry conferences, and community meetups. We regularly host roadshows and interactive online sessions to engage with our users, share valuable insights on the future of digital asset trading, and gather feedback. These events provide a unique opportunity to learn from industry experts and network with like-minded professionals. We invite you to join us at our next event to connect with our team and fellow industry leaders. Our events are designed to be both educational and engaging, providing a platform for meaningful discussions and collaborations.' },
  { id: 'faq', title: 'FAQ', content: `Q: What is the process to open an account with GRVT?
A: You can easily sign up through our website and complete the streamlined KYC verification process to begin trading. Our onboarding is designed to be as efficient as possible while maintaining the highest standards of regulatory compliance. We aim to have your account approved within 24 hours.
Q: What specific security measures does GRVT have in place to protect assets?
A: We employ a multi-layered security framework, including institutional-grade cold storage for assets, mandatory two-factor authentication (2FA), and regular, independent security audits. Our self-custodial model means you always retain full control of your private keys, providing an unparalleled level of security.
Q: Can you explain the trading fees?
A: Our trading fees are dynamically based on your 30-day trading volume. We offer a competitive maker-taker model with significant rebates for high-volume traders. Please consult our detailed pricing section for comprehensive information on our fee structure. We are committed to providing a transparent and fair fee schedule for all our users.
Q: Is API access available for automated and algorithmic trading strategies?
A: Yes, we provide a powerful and comprehensive set of REST and WebSocket APIs designed specifically for algorithmic traders and automated systems. Our low-latency APIs give you the speed and reliability you need to execute your strategies effectively. We also offer dedicated technical support for our API users.` },
  { id: 'careers', title: 'Careers', content: 'Become a part of our team of exceptionally talented professionals and help us build the future of finance. We are actively seeking passionate individuals in engineering, product management, and business development. We offer highly competitive salaries, comprehensive benefits, and a flexible remote work policy to foster a healthy work-life balance. Join us in our mission to revolutionize the financial landscape. We are committed to creating a diverse and inclusive work environment where everyone can thrive.' },
  { id: 'contact', title: 'Contact', content: 'Do you have a question, or are you interested in a partnership? We would be delighted to hear from you. Please fill out the contact form, and a dedicated member of our team will get back to you shortly to assist with your inquiry. Our support team is available 24/7 to address any concerns you may have. We value your feedback and are always looking for ways to improve our platform and services.' },
];

export default function Home() {
  const navSections = sectionConfigs.map(({ id, title }) => ({ id, title }));

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header sections={navSections} />
      <main className="flex-grow">
        <HeroSection content={sectionConfigs.find(s => s.id === 'home')?.content} />
        
        {sectionConfigs.filter(s => !['home', 'faq', 'contact'].includes(s.id)).map((section, index) => (
          <ContentSection
            key={section.id}
            id={section.id}
            title={section.title}
            content={section.content}
            reverseLayout={index % 2 !== 0}
            shape={section.shape as any}
          />
        ))}

        <FaqSection content={sectionConfigs.find(s => s.id === 'faq')?.content} />
        <ContactSection content={sectionConfigs.find(s => s.id === 'contact')?.content} />
      </main>
      <Footer sections={navSections} />
    </div>
  );
}
