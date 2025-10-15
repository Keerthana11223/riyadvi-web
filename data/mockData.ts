
import type { Service, PortfolioProject, Testimonial, BlogPost, JobListing } from '../types';
import { CodeBracketIcon, DevicePhoneMobileIcon, MegaphoneIcon, CubeTransparentIcon, PaintBrushIcon, ViewfinderCircleIcon } from '@heroicons/react/24/outline';

export const services: Service[] = [
  {
    slug: 'web-development',
    title: 'Web Development',
    shortDescription: 'Crafting high-performance websites that drive business growth and user engagement.',
    icon: CodeBracketIcon,
    problem: 'Your online presence is outdated, slow, or not converting visitors into customers. You need a robust, scalable, and visually appealing website that works seamlessly across all devices.',
    solution: 'We build custom web solutions from the ground up, focusing on performance, scalability, and user experience. Using modern frameworks like React and Next.js, we create fast, secure, and SEO-friendly websites that serve as powerful business tools.',
    keyFeatures: ['Responsive Design', 'Scalable Architecture', 'SEO Optimization', 'CMS Integration', 'E-commerce Solutions'],
    useCases: ['Corporate Websites', 'E-commerce Stores', 'Web Applications', 'Landing Pages'],
    techStack: ['React.js', 'Next.js', 'Node.js', 'TailwindCSS', 'PostgreSQL', 'Vercel'],
  },
  {
    slug: 'app-development',
    title: 'App Development',
    shortDescription: 'Building intuitive and powerful mobile applications for iOS and Android.',
    icon: DevicePhoneMobileIcon,
    problem: 'You want to reach your customers on their most-used devices, but lack the expertise to build a native or cross-platform mobile app that is both functional and delightful to use.',
    solution: 'Our team develops native and hybrid mobile apps that deliver seamless performance and engaging user experiences. We handle the entire lifecycle, from ideation and design to development, testing, and App Store deployment.',
    keyFeatures: ['Native iOS & Android', 'Cross-Platform (React Native)', 'Push Notifications', 'API Integration', 'Offline Capabilities'],
    useCases: ['Social Networking Apps', 'On-demand Services', 'Fintech Applications', 'Internal Business Tools'],
    techStack: ['React Native', 'Swift (iOS)', 'Kotlin (Android)', 'Firebase', 'AWS Amplify'],
  },
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    shortDescription: 'Data-driven strategies to boost your online visibility and generate leads.',
    icon: MegaphoneIcon,
    problem: "You have a great product or service, but you're struggling to reach your target audience online. Your message is getting lost in the noise of digital competition.",
    solution: 'We create and execute comprehensive digital marketing strategies tailored to your business goals. From SEO and content marketing to paid advertising and social media management, we drive qualified traffic and convert leads into loyal customers.',
    keyFeatures: ['SEO & SEM', 'Content Marketing', 'Social Media Management', 'Email Marketing', 'PPC Campaigns'],
    useCases: ['Lead Generation', 'Brand Awareness', 'E-commerce Sales Growth', 'Market Entry'],
    techStack: ['Google Analytics', 'Meta Ads', 'SEMrush', 'HubSpot', 'Mailchimp'],
  },
  {
    slug: 'ar-vr',
    title: 'AR/VR Solutions',
    shortDescription: 'Creating immersive augmented and virtual reality experiences that captivate users.',
    icon: ViewfinderCircleIcon,
    problem: "You want to offer your customers a truly innovative and interactive way to experience your products or services, but don't know how to leverage emerging AR/VR technologies.",
    solution: 'We design and develop custom AR/VR applications that provide immersive and memorable experiences. Whether for product visualization, virtual training, or interactive marketing, we push the boundaries of digital interaction.',
    keyFeatures: ['AR Product Visualization', 'VR Training Simulations', 'Interactive 360° Tours', 'WebAR Experiences'],
    useCases: ['Retail & E-commerce', 'Real Estate', 'Education & Training', 'Entertainment'],
    techStack: ['Unity', 'Unreal Engine', 'ARKit (iOS)', 'ARCore (Android)', 'WebXR'],
  },
  {
    slug: '3d-modeling',
    title: '3D Modeling',
    shortDescription: 'High-quality 3D models for visualization, animation, and real-time applications.',
    icon: CubeTransparentIcon,
    problem: 'You need realistic and detailed 3D assets for your products, architectural designs, or digital media, but require specialized skills to create them.',
    solution: 'Our 3D artists create photorealistic and optimized 3D models for a variety of platforms. From product renderings to complex environmental scenes, we bring your ideas to life in three dimensions.',
    keyFeatures: ['Product Modeling', 'Architectural Visualization', 'Character Design', 'Game Asset Creation'],
    useCases: ['Product Prototyping', 'Marketing Materials', 'Video Games', 'Film & Animation'],
    techStack: ['Blender', 'Autodesk Maya', 'Substance Painter', 'ZBrush'],
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    shortDescription: 'Designing user-centric digital products that are both beautiful and easy to use.',
    icon: PaintBrushIcon,
    problem: "Your digital product is functional but not engaging. Users find it confusing, leading to high drop-off rates and poor retention.",
    solution: "We apply a human-centered design process to create intuitive and aesthetically pleasing interfaces. Through research, wireframing, prototyping, and testing, we ensure your product not only looks great but also solves real user problems effectively.",
    keyFeatures: ['User Research & Personas', 'Wireframing & Prototyping', 'Usability Testing', 'Design Systems', 'Interaction Design'],
    useCases: ['Mobile App Interfaces', 'SaaS Platforms', 'Website Redesigns', 'Complex Dashboards'],
    techStack: ['Figma', 'Sketch', 'Adobe XD', 'InVision', 'Maze'],
  }
];


export const portfolio: PortfolioProject[] = [
  {
    slug: 'fintech-app',
    title: 'NextGen Wallet',
    category: 'App Development',
    imageUrl: 'https://picsum.photos/seed/fintech/600/400',
    client: 'Innovate Financial',
    problem: 'The client needed a mobile banking app that was secure, easy to use, and appealed to a younger, tech-savvy demographic.',
    solution: 'We designed and developed a cross-platform mobile app with biometric login, P2P transfers, and gamified savings goals. The UI was designed to be clean, modern, and intuitive.',
    result: 'Achieved 100,000+ downloads in the first 6 months and a 4.8-star rating on the App Store. User engagement increased by 40%.',
    tools: ['React Native', 'Firebase', 'Figma', 'Node.js'],
  },
  {
    slug: 'ecommerce-platform',
    title: 'Artisan Marketplace',
    category: 'Web Development',
    imageUrl: 'https://picsum.photos/seed/ecommerce/600/400',
    client: 'Craft Collective',
    problem: 'An online marketplace was needed to connect independent artisans with customers, but existing platforms were too expensive and generic.',
    solution: 'We built a custom e-commerce platform with multi-vendor support, custom storefronts, and an integrated payment system. The design focused on showcasing the unique products and stories of the artisans.',
    result: 'Onboarded over 500 artisans in the first year. The platform processed over $1M in transactions with a 30% year-over-year growth.',
    tools: ['Next.js', 'Stripe', 'PostgreSQL', 'TailwindCSS', 'AWS'],
  },
  {
    slug: 'vr-training-module',
    title: 'VR Safety Simulation',
    category: 'AR/VR',
    imageUrl: 'https://picsum.photos/seed/vrtraining/600/400',
    client: 'ConstructSafe Inc.',
    problem: 'High-risk construction training was costly, dangerous, and difficult to standardize across different sites.',
    solution: 'We created a realistic VR training simulation for operating heavy machinery. The module allowed trainees to practice in a safe, controlled environment and receive instant feedback on their performance.',
    result: 'Reduced on-site training accidents by 65% and cut training costs by 40%. The module is now a mandatory part of their safety certification.',
    tools: ['Unity', 'Oculus Quest 2', 'Blender', 'C#'],
  },
   {
    slug: 'saas-dashboard-design',
    title: 'Analytics Dashboard',
    category: 'UI/UX Design',
    imageUrl: 'https://picsum.photos/seed/saas/600/400',
    client: 'DataStream Corp',
    problem: 'Their SaaS product had powerful features but a cluttered and confusing interface, leading to high customer churn.',
    solution: 'We conducted extensive user research and completely redesigned the dashboard. We introduced a modular layout, intuitive data visualizations, and a clear information hierarchy to make complex data easily digestible.',
    result: 'User satisfaction score increased by 50%. The time to complete key tasks was reduced by an average of 35%, and churn decreased by 15% in the following quarter.',
    tools: ['Figma', 'Maze', 'React.js', 'D3.js'],
  }
];

export const testimonials: Testimonial[] = [
  {
    name: 'Sarah Johnson',
    title: 'CEO, Innovate Financial',
    photoUrl: 'https://picsum.photos/seed/person1/100/100',
    quote: "Riyadvi Technologies transformed our vision into a stunning reality. Their team's expertise in app development and UI/UX design is unparalleled. They weren't just a vendor; they were a true partner in our success."
  },
  {
    name: 'Michael Chen',
    title: 'Founder, Craft Collective',
    photoUrl: 'https://picsum.photos/seed/person2/100/100',
    quote: "The custom e-commerce platform they built for us is the backbone of our business. The attention to detail, scalability, and performance has exceeded all our expectations. I highly recommend them."
  },
  {
    name: 'David Rodriguez',
    title: 'Safety Director, ConstructSafe Inc.',
    photoUrl: 'https://picsum.photos/seed/person3/100/100',
    quote: "The VR training simulation has been a game-changer for our safety program. Riyadvi's team was innovative, professional, and delivered a world-class product that is saving lives and money."
  }
];

export const blogPosts: BlogPost[] = [
    { slug: 'future-of-web-dev', title: 'The Future of Web Development: Trends to Watch in 2024', excerpt: 'From AI integration to serverless architecture, we explore the key trends shaping the future of web development...', imageUrl: 'https://picsum.photos/seed/blog1/400/250', category: 'Web Development', date: 'Oct 26, 2023' },
    { slug: 'mobile-first-design', title: 'Why a Mobile-First Design Strategy is Non-Negotiable', excerpt: 'In an increasingly mobile world, designing for the smallest screen first is crucial for success. Here’s why...', imageUrl: 'https://picsum.photos/seed/blog2/400/250', category: 'UI/UX Design', date: 'Oct 15, 2023' },
    { slug: 'ar-in-retail', title: 'How Augmented Reality is Revolutionizing the Retail Experience', excerpt: 'AR is no longer a gimmick. Discover how retailers are using it to drive engagement, reduce returns, and boost sales.', imageUrl: 'https://picsum.photos/seed/blog3/400/250', category: 'AR/VR', date: 'Sep 28, 2023' },
];

export const jobListings: JobListing[] = [
    { id: 1, title: 'Senior React Developer', department: 'Engineering', location: 'Remote', type: 'Full-time' },
    { id: 2, title: 'UI/UX Designer', department: 'Design', location: 'Remote', type: 'Full-time' },
    { id: 3, title: 'Digital Marketing Specialist', department: 'Marketing', location: 'Remote', type: 'Part-time' },
    { id: 4, title: 'Project Manager', department: 'Management', location: 'Remote', type: 'Full-time' },
];
