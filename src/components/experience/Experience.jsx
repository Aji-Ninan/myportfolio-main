import React from 'react';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      title: "Software Engineer | React Developer",
      company: "Ospyn Technologies Limited",
      period: "October, 2023 – Present",
      responsibilities: [
        "Bank Customer Onboarding REKYC: Developed a comprehensive customer onboarding system for Indian Overseas Bank using React.js and modern web technologies. Implemented digital KYC verification, document upload and validation, biometric authentication, and real-time compliance checking. Built secure customer data management with encryption and audit trails. Integrated with banking APIs for seamless account opening process and regulatory reporting.",
        "Hospital Information System (HIS): Developed a comprehensive healthcare management platform using React.js, Redux, and Material-UI. Implemented patient registration, appointment scheduling, medical records management, and billing modules. Integrated with hospital databases and third-party medical devices for real-time data synchronization. Built responsive dashboards for doctors, nurses, and administrators with role-based access control and HIPAA compliance features.",
        "Ospyn Docs: Collaborated with frontend and backend teams to build the complete application. Applied SOLID principles for code maintainability and scalability. Developed navigation, authentication, and folder management features. Designed UI/UX with Figma and implemented features like listing, breadcrumb navigation, and API integrations.",
        "DDFS: Developed UI based on Figma designs and contributed to performance optimizations. Collaborated on code improvements, applying SOLID principles to enhance scalability and maintainability.",
      ]
    },
    {
      title: "Junior Software Engineer | React Developer",
      company: "Terrykart",
      period: "March 2022 - September 2023",
      responsibilities: [
        "E-commerce Platform Development: Built and maintained a full-featured online marketplace using React.js, Redux, and modern web technologies. Implemented responsive design for seamless shopping experience across desktop and mobile devices.",
        "Product Catalog Management: Developed dynamic product listing, filtering, and search functionality with real-time inventory updates. Integrated with third-party APIs for product data synchronization and pricing management.",
        "Shopping Cart & Checkout: Implemented secure shopping cart functionality with persistent storage, guest checkout options, and multiple payment gateway integrations including Stripe, PayPal, and Razorpay.",
        "User Authentication & Profiles: Created comprehensive user management system with registration, login, profile management, order history, and wishlist functionality using JWT authentication.",
        "Admin Dashboard: Built admin panel for inventory management, order processing, customer support, and analytics. Implemented real-time notifications and automated email systems for order confirmations.",
        "Performance Optimization: Optimized application performance through code splitting, lazy loading, image optimization, and caching strategies. Reduced page load times by 40% and improved Core Web Vitals scores.",
        "API Integration: Collaborated with backend team to integrate RESTful APIs and third-party services. Implemented error handling, loading states, and data validation for robust user experience."
      ]
    },
    {
      title: "Associate Software Engineer",
      company: "Open Leaves",
      period: "January 2022 - October, 2022",
      responsibilities: [
        "Portfolio Website: Developed a responsive portfolio site for a startup company using HTML, CSS, JavaScript, and Bootstrap.",
        "Task Management Application (Tasker): Collaborated with the team to design and develop a task management solution using Node.js, Express.js, SSR, and MongoDB. Contributed to back-end logic, database integration, and efficient task handling for the company's internal project."
      ]
    }
  ];
  
  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2>Work Experience</h2>
        
        <div className="timeline-exp">
          {experiences.map((exp, index) => (
            <div key={index} className={`timeline-item-exp ${index % 2 === 0 ? 'left' : 'right'}`}>
              <div className="timeline-content-exp">
                <div className="date">{exp.period}</div>
                <h3>{exp.title}</h3>
                <h4>{exp.company}</h4>
                <ul>
                  {exp.responsibilities.map((resp, idx) => (
                    <li key={idx}>{resp}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
