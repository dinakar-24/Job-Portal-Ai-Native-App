
-- First drop the foreign key constraint on profiles.user_id so we can seed demo data
ALTER TABLE public.profiles DROP CONSTRAINT IF EXISTS profiles_user_id_fkey;

-- Insert 30 demo recruiter profiles (without auth.users dependency for demo purposes)
INSERT INTO profiles (id, user_id, name, email, user_type) VALUES
('11111111-1111-1111-1111-111111111101', '11111111-0000-0000-0000-000000000101', 'Priya Sharma', 'hr@tcs.com', 'recruiter'),
('11111111-1111-1111-1111-111111111102', '11111111-0000-0000-0000-000000000102', 'Rahul Verma', 'careers@infosys.com', 'recruiter'),
('11111111-1111-1111-1111-111111111103', '11111111-0000-0000-0000-000000000103', 'Anita Desai', 'jobs@wipro.com', 'recruiter'),
('11111111-1111-1111-1111-111111111104', '11111111-0000-0000-0000-000000000104', 'Vikram Singh', 'talent@hcltech.com', 'recruiter'),
('11111111-1111-1111-1111-111111111105', '11111111-0000-0000-0000-000000000105', 'Neha Gupta', 'recruit@techmahindra.com', 'recruiter'),
('11111111-1111-1111-1111-111111111106', '11111111-0000-0000-0000-000000000106', 'Amit Patel', 'hr@reliancejio.com', 'recruiter'),
('11111111-1111-1111-1111-111111111107', '11111111-0000-0000-0000-000000000107', 'Kavita Reddy', 'careers@flipkart.com', 'recruiter'),
('11111111-1111-1111-1111-111111111108', '11111111-0000-0000-0000-000000000108', 'Suresh Kumar', 'jobs@paytm.com', 'recruiter'),
('11111111-1111-1111-1111-111111111109', '11111111-0000-0000-0000-000000000109', 'Meera Nair', 'talent@zomato.com', 'recruiter'),
('11111111-1111-1111-1111-111111111110', '11111111-0000-0000-0000-000000000110', 'Rajesh Iyer', 'recruit@swiggy.com', 'recruiter'),
('11111111-1111-1111-1111-111111111111', '11111111-0000-0000-0000-000000000111', 'Deepa Menon', 'hr@ola.com', 'recruiter'),
('11111111-1111-1111-1111-111111111112', '11111111-0000-0000-0000-000000000112', 'Arun Joshi', 'careers@razorpay.com', 'recruiter'),
('11111111-1111-1111-1111-111111111113', '11111111-0000-0000-0000-000000000113', 'Sneha Pillai', 'jobs@phonepe.com', 'recruiter'),
('11111111-1111-1111-1111-111111111114', '11111111-0000-0000-0000-000000000114', 'Karthik Rajan', 'talent@dream11.com', 'recruiter'),
('11111111-1111-1111-1111-111111111115', '11111111-0000-0000-0000-000000000115', 'Pooja Saxena', 'recruit@cred.com', 'recruiter'),
('11111111-1111-1111-1111-111111111116', '11111111-0000-0000-0000-000000000116', 'Manish Agarwal', 'hr@byju.com', 'recruiter'),
('11111111-1111-1111-1111-111111111117', '11111111-0000-0000-0000-000000000117', 'Ritika Sharma', 'careers@unacademy.com', 'recruiter'),
('11111111-1111-1111-1111-111111111118', '11111111-0000-0000-0000-000000000118', 'Sanjay Mehta', 'jobs@zerodha.com', 'recruiter'),
('11111111-1111-1111-1111-111111111119', '11111111-0000-0000-0000-000000000119', 'Anjali Bose', 'talent@groww.com', 'recruiter'),
('11111111-1111-1111-1111-111111111120', '11111111-0000-0000-0000-000000000120', 'Vivek Kapoor', 'recruit@meesho.com', 'recruiter'),
('11111111-1111-1111-1111-111111111121', '11111111-0000-0000-0000-000000000121', 'Sunita Rao', 'hr@freshworks.com', 'recruiter'),
('11111111-1111-1111-1111-111111111122', '11111111-0000-0000-0000-000000000122', 'Gaurav Chandra', 'careers@zoho.com', 'recruiter'),
('11111111-1111-1111-1111-111111111123', '11111111-0000-0000-0000-000000000123', 'Lakshmi Prasad', 'jobs@mindtree.com', 'recruiter'),
('11111111-1111-1111-1111-111111111124', '11111111-0000-0000-0000-000000000124', 'Nitin Bansal', 'talent@ltimindtree.com', 'recruiter'),
('11111111-1111-1111-1111-111111111125', '11111111-0000-0000-0000-000000000125', 'Shweta Kulkarni', 'recruit@mphasis.com', 'recruiter'),
('11111111-1111-1111-1111-111111111126', '11111111-0000-0000-0000-000000000126', 'Prakash Hegde', 'hr@persistent.com', 'recruiter'),
('11111111-1111-1111-1111-111111111127', '11111111-0000-0000-0000-000000000127', 'Divya Menon', 'careers@coforge.com', 'recruiter'),
('11111111-1111-1111-1111-111111111128', '11111111-0000-0000-0000-000000000128', 'Ashok Srinivasan', 'jobs@ltts.com', 'recruiter'),
('11111111-1111-1111-1111-111111111129', '11111111-0000-0000-0000-000000000129', 'Rekha Krishnan', 'talent@cyient.com', 'recruiter'),
('11111111-1111-1111-1111-111111111130', '11111111-0000-0000-0000-000000000130', 'Hemant Jain', 'recruit@happiest.com', 'recruiter')
ON CONFLICT (id) DO NOTHING;

-- Insert 30 companies with logos (using logo.clearbit.com for real company logos)
INSERT INTO companies (id, recruiter_id, name, description, logo_url, website) VALUES
('22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111101', 'Tata Consultancy Services', 'Leading global IT services, consulting and business solutions organization', 'https://logo.clearbit.com/tcs.com', 'https://www.tcs.com'),
('22222222-2222-2222-2222-222222222202', '11111111-1111-1111-1111-111111111102', 'Infosys', 'Global leader in next-generation digital services and consulting', 'https://logo.clearbit.com/infosys.com', 'https://www.infosys.com'),
('22222222-2222-2222-2222-222222222203', '11111111-1111-1111-1111-111111111103', 'Wipro', 'Leading technology services and consulting company', 'https://logo.clearbit.com/wipro.com', 'https://www.wipro.com'),
('22222222-2222-2222-2222-222222222204', '11111111-1111-1111-1111-111111111104', 'HCL Technologies', 'Global technology company delivering industry-leading capabilities', 'https://logo.clearbit.com/hcltech.com', 'https://www.hcltech.com'),
('22222222-2222-2222-2222-222222222205', '11111111-1111-1111-1111-111111111105', 'Tech Mahindra', 'Digital transformation, consulting, and business re-engineering services', 'https://logo.clearbit.com/techmahindra.com', 'https://www.techmahindra.com'),
('22222222-2222-2222-2222-222222222206', '11111111-1111-1111-1111-111111111106', 'Reliance Jio', 'India''s largest telecom and digital services company', 'https://logo.clearbit.com/jio.com', 'https://www.jio.com'),
('22222222-2222-2222-2222-222222222207', '11111111-1111-1111-1111-111111111107', 'Flipkart', 'India''s leading e-commerce marketplace', 'https://logo.clearbit.com/flipkart.com', 'https://www.flipkart.com'),
('22222222-2222-2222-2222-222222222208', '11111111-1111-1111-1111-111111111108', 'Paytm', 'India''s leading digital payments and financial services company', 'https://logo.clearbit.com/paytm.com', 'https://www.paytm.com'),
('22222222-2222-2222-2222-222222222209', '11111111-1111-1111-1111-111111111109', 'Zomato', 'Food delivery and restaurant discovery platform', 'https://logo.clearbit.com/zomato.com', 'https://www.zomato.com'),
('22222222-2222-2222-2222-222222222210', '11111111-1111-1111-1111-111111111110', 'Swiggy', 'India''s leading on-demand delivery platform', 'https://logo.clearbit.com/swiggy.com', 'https://www.swiggy.com'),
('22222222-2222-2222-2222-222222222211', '11111111-1111-1111-1111-111111111111', 'Ola', 'India''s largest mobility platform', 'https://logo.clearbit.com/olacabs.com', 'https://www.olacabs.com'),
('22222222-2222-2222-2222-222222222212', '11111111-1111-1111-1111-111111111112', 'Razorpay', 'Full-stack payments and banking platform', 'https://logo.clearbit.com/razorpay.com', 'https://www.razorpay.com'),
('22222222-2222-2222-2222-222222222213', '11111111-1111-1111-1111-111111111113', 'PhonePe', 'India''s leading fintech platform', 'https://logo.clearbit.com/phonepe.com', 'https://www.phonepe.com'),
('22222222-2222-2222-2222-222222222214', '11111111-1111-1111-1111-111111111114', 'Dream11', 'India''s biggest fantasy sports platform', 'https://logo.clearbit.com/dream11.com', 'https://www.dream11.com'),
('22222222-2222-2222-2222-222222222215', '11111111-1111-1111-1111-111111111115', 'CRED', 'Members-only credit card bill payment platform', 'https://logo.clearbit.com/cred.club', 'https://www.cred.club'),
('22222222-2222-2222-2222-222222222216', '11111111-1111-1111-1111-111111111116', 'BYJU''S', 'India''s largest ed-tech company', 'https://logo.clearbit.com/byjus.com', 'https://www.byjus.com'),
('22222222-2222-2222-2222-222222222217', '11111111-1111-1111-1111-111111111117', 'Unacademy', 'India''s largest learning platform', 'https://logo.clearbit.com/unacademy.com', 'https://www.unacademy.com'),
('22222222-2222-2222-2222-222222222218', '11111111-1111-1111-1111-111111111118', 'Zerodha', 'India''s largest stock broker', 'https://logo.clearbit.com/zerodha.com', 'https://www.zerodha.com'),
('22222222-2222-2222-2222-222222222219', '11111111-1111-1111-1111-111111111119', 'Groww', 'India''s fastest-growing investment platform', 'https://logo.clearbit.com/groww.in', 'https://www.groww.in'),
('22222222-2222-2222-2222-222222222220', '11111111-1111-1111-1111-111111111120', 'Meesho', 'India''s fastest-growing e-commerce company', 'https://logo.clearbit.com/meesho.com', 'https://www.meesho.com'),
('22222222-2222-2222-2222-222222222221', '11111111-1111-1111-1111-111111111121', 'Freshworks', 'Cloud-based software for businesses', 'https://logo.clearbit.com/freshworks.com', 'https://www.freshworks.com'),
('22222222-2222-2222-2222-222222222222', '11111111-1111-1111-1111-111111111122', 'Zoho', 'Cloud software suite and SaaS applications', 'https://logo.clearbit.com/zoho.com', 'https://www.zoho.com'),
('22222222-2222-2222-2222-222222222223', '11111111-1111-1111-1111-111111111123', 'Mindtree', 'Global technology consulting and services company', 'https://logo.clearbit.com/mindtree.com', 'https://www.mindtree.com'),
('22222222-2222-2222-2222-222222222224', '11111111-1111-1111-1111-111111111124', 'LTIMindtree', 'Global technology consulting and digital solutions company', 'https://logo.clearbit.com/ltimindtree.com', 'https://www.ltimindtree.com'),
('22222222-2222-2222-2222-222222222225', '11111111-1111-1111-1111-111111111125', 'Mphasis', 'Applied technology services company', 'https://logo.clearbit.com/mphasis.com', 'https://www.mphasis.com'),
('22222222-2222-2222-2222-222222222226', '11111111-1111-1111-1111-111111111126', 'Persistent Systems', 'Digital engineering and enterprise modernization', 'https://logo.clearbit.com/persistent.com', 'https://www.persistent.com'),
('22222222-2222-2222-2222-222222222227', '11111111-1111-1111-1111-111111111127', 'Coforge', 'Global digital services and solutions provider', 'https://logo.clearbit.com/coforge.com', 'https://www.coforge.com'),
('22222222-2222-2222-2222-222222222228', '11111111-1111-1111-1111-111111111128', 'L&T Technology Services', 'Engineering and R&D services company', 'https://logo.clearbit.com/ltts.com', 'https://www.ltts.com'),
('22222222-2222-2222-2222-222222222229', '11111111-1111-1111-1111-111111111129', 'Cyient', 'Engineering, manufacturing and digital technology solutions', 'https://logo.clearbit.com/cyient.com', 'https://www.cyient.com'),
('22222222-2222-2222-2222-222222222230', '11111111-1111-1111-1111-111111111130', 'Happiest Minds', 'Digital transformation IT consulting company', 'https://logo.clearbit.com/happiestminds.com', 'https://www.happiestminds.com')
ON CONFLICT (id) DO NOTHING;

-- Insert jobs with INR salaries, requirements, and descriptions
INSERT INTO jobs (id, company_id, title, description, location, job_type, salary_min, salary_max, requirements, status) VALUES
-- TCS Jobs
('33333333-3333-3333-3333-333333333301', '22222222-2222-2222-2222-222222222201', 'Senior Software Engineer', 'Design and develop scalable software solutions. Lead technical discussions and mentor junior developers. Collaborate with cross-functional teams to deliver high-quality products.', 'Mumbai, Maharashtra', 'Full-time', 1200000, 2000000, ARRAY['5+ years experience in Java/Python', 'Strong knowledge of microservices architecture', 'Experience with AWS/Azure cloud platforms', 'Excellent problem-solving skills', 'Bachelor''s degree in Computer Science'], 'active'),
('33333333-3333-3333-3333-333333333302', '22222222-2222-2222-2222-222222222201', 'DevOps Engineer', 'Implement and maintain CI/CD pipelines. Manage cloud infrastructure and ensure system reliability. Automate deployment processes and monitor system performance.', 'Bengaluru, Karnataka', 'Full-time', 1000000, 1800000, ARRAY['3+ years DevOps experience', 'Expertise in Docker and Kubernetes', 'Knowledge of Terraform/Ansible', 'Experience with Jenkins/GitLab CI', 'Strong Linux administration skills'], 'active'),

-- Infosys Jobs
('33333333-3333-3333-3333-333333333303', '22222222-2222-2222-2222-222222222202', 'Data Scientist', 'Build machine learning models to solve business problems. Analyze large datasets and extract actionable insights. Present findings to stakeholders and drive data-driven decisions.', 'Pune, Maharashtra', 'Full-time', 1500000, 2500000, ARRAY['MS/PhD in Data Science or related field', 'Proficiency in Python and R', 'Experience with TensorFlow/PyTorch', 'Strong statistical analysis skills', 'Experience with big data technologies'], 'active'),
('33333333-3333-3333-3333-333333333304', '22222222-2222-2222-2222-222222222202', 'Business Analyst', 'Gather and document business requirements. Work with stakeholders to define project scope. Create detailed functional specifications and user stories.', 'Hyderabad, Telangana', 'Full-time', 800000, 1400000, ARRAY['3+ years BA experience', 'Strong communication skills', 'Experience with Agile/Scrum', 'Proficiency in JIRA and Confluence', 'Domain knowledge in BFSI preferred'], 'active'),

-- Wipro Jobs
('33333333-3333-3333-3333-333333333305', '22222222-2222-2222-2222-222222222203', 'Full Stack Developer', 'Develop end-to-end web applications using modern frameworks. Collaborate with UX designers to implement responsive interfaces. Optimize application performance and security.', 'Chennai, Tamil Nadu', 'Full-time', 900000, 1600000, ARRAY['4+ years full stack experience', 'Expertise in React/Angular and Node.js', 'Experience with MongoDB/PostgreSQL', 'Knowledge of RESTful API design', 'Familiarity with Git and agile practices'], 'active'),
('33333333-3333-3333-3333-333333333306', '22222222-2222-2222-2222-222222222203', 'Cloud Architect', 'Design and implement cloud-native solutions. Lead cloud migration projects and ensure best practices. Optimize cloud costs and improve system scalability.', 'Bengaluru, Karnataka', 'Full-time', 2000000, 3500000, ARRAY['8+ years IT experience with 4+ in cloud', 'AWS/Azure/GCP certifications', 'Experience with serverless architecture', 'Strong knowledge of cloud security', 'Excellent leadership and communication'], 'active'),

-- HCL Technologies Jobs
('33333333-3333-3333-3333-333333333307', '22222222-2222-2222-2222-222222222204', 'SAP Consultant', 'Implement and customize SAP modules for enterprise clients. Provide technical support and training to end users. Drive process improvements through SAP solutions.', 'Noida, Uttar Pradesh', 'Full-time', 1400000, 2200000, ARRAY['5+ years SAP experience', 'Expertise in SAP S/4HANA', 'Knowledge of ABAP programming', 'SAP certification preferred', 'Strong client-facing skills'], 'active'),
('33333333-3333-3333-3333-333333333308', '22222222-2222-2222-2222-222222222204', 'Cybersecurity Analyst', 'Monitor and analyze security threats. Implement security measures and incident response. Conduct vulnerability assessments and penetration testing.', 'Gurugram, Haryana', 'Full-time', 1100000, 1900000, ARRAY['3+ years cybersecurity experience', 'CISSP/CEH certification', 'Knowledge of SIEM tools', 'Experience with firewall and IDS/IPS', 'Understanding of compliance frameworks'], 'active'),

-- Tech Mahindra Jobs
('33333333-3333-3333-3333-333333333309', '22222222-2222-2222-2222-222222222205', 'AI/ML Engineer', 'Develop and deploy machine learning models in production. Build NLP and computer vision solutions. Optimize model performance and scalability.', 'Bengaluru, Karnataka', 'Full-time', 1600000, 2800000, ARRAY['4+ years ML experience', 'Strong Python programming skills', 'Experience with deep learning frameworks', 'Knowledge of MLOps practices', 'Published research papers preferred'], 'active'),

-- Reliance Jio Jobs
('33333333-3333-3333-3333-333333333310', '22222222-2222-2222-2222-222222222206', 'Network Engineer', 'Design and maintain telecom network infrastructure. Troubleshoot network issues and optimize performance. Implement 5G network solutions.', 'Mumbai, Maharashtra', 'Full-time', 1000000, 1700000, ARRAY['5+ years telecom experience', 'CCNA/CCNP certification', 'Experience with 4G/5G technologies', 'Knowledge of network protocols', 'Strong analytical skills'], 'active'),

-- Flipkart Jobs
('33333333-3333-3333-3333-333333333311', '22222222-2222-2222-2222-222222222207', 'Product Manager', 'Define product vision and roadmap. Work with engineering and design teams. Analyze market trends and customer feedback to drive product improvements.', 'Bengaluru, Karnataka', 'Full-time', 2500000, 4000000, ARRAY['5+ years product management experience', 'MBA from premier institute preferred', 'Strong analytical and data skills', 'E-commerce domain experience', 'Excellent stakeholder management'], 'active'),
('33333333-3333-3333-3333-333333333312', '22222222-2222-2222-2222-222222222207', 'Backend Engineer', 'Build scalable backend systems handling millions of requests. Design distributed systems and microservices. Ensure high availability and performance.', 'Bengaluru, Karnataka', 'Full-time', 1800000, 3200000, ARRAY['4+ years backend development', 'Expertise in Java/Golang', 'Experience with distributed systems', 'Knowledge of caching and messaging', 'Strong DSA fundamentals'], 'active'),

-- Paytm Jobs
('33333333-3333-3333-3333-333333333313', '22222222-2222-2222-2222-222222222208', 'Payments Engineer', 'Build and maintain payment processing systems. Integrate with banking APIs and payment gateways. Ensure PCI-DSS compliance and security.', 'Noida, Uttar Pradesh', 'Full-time', 1400000, 2400000, ARRAY['3+ years fintech experience', 'Knowledge of payment protocols', 'Experience with UPI/IMPS/NEFT', 'Understanding of security standards', 'Strong problem-solving skills'], 'active'),

-- Zomato Jobs
('33333333-3333-3333-3333-333333333314', '22222222-2222-2222-2222-222222222209', 'Mobile Developer - Android', 'Develop and maintain the Zomato Android app. Implement new features and improve app performance. Collaborate with cross-functional teams for product delivery.', 'Gurugram, Haryana', 'Full-time', 1500000, 2600000, ARRAY['4+ years Android development', 'Expertise in Kotlin and Java', 'Experience with MVVM architecture', 'Knowledge of Android Jetpack', 'Published apps on Play Store'], 'active'),

-- Swiggy Jobs
('33333333-3333-3333-3333-333333333315', '22222222-2222-2222-2222-222222222210', 'Supply Chain Manager', 'Optimize logistics and delivery operations. Manage vendor relationships and inventory. Drive operational efficiency and cost reduction.', 'Bengaluru, Karnataka', 'Full-time', 1800000, 3000000, ARRAY['6+ years supply chain experience', 'MBA in Operations preferred', 'Experience in logistics/e-commerce', 'Strong analytical skills', 'Leadership and team management'], 'active'),

-- Ola Jobs
('33333333-3333-3333-3333-333333333316', '22222222-2222-2222-2222-222222222211', 'iOS Developer', 'Build and maintain Ola iOS applications. Implement smooth user experiences and optimize performance. Work on location-based services and mapping.', 'Bengaluru, Karnataka', 'Full-time', 1600000, 2800000, ARRAY['4+ years iOS development', 'Expertise in Swift and SwiftUI', 'Experience with Core Location', 'Knowledge of CI/CD for mobile', 'App Store submission experience'], 'active'),

-- Razorpay Jobs
('33333333-3333-3333-3333-333333333317', '22222222-2222-2222-2222-222222222212', 'Site Reliability Engineer', 'Ensure 99.99% uptime for payment systems. Build monitoring and alerting infrastructure. Automate operational tasks and incident response.', 'Bengaluru, Karnataka', 'Full-time', 2000000, 3500000, ARRAY['5+ years SRE experience', 'Strong Linux and networking skills', 'Experience with observability tools', 'Knowledge of incident management', 'Scripting in Python/Go'], 'active'),

-- PhonePe Jobs
('33333333-3333-3333-3333-333333333318', '22222222-2222-2222-2222-222222222213', 'Risk Analyst', 'Build fraud detection models and rules. Analyze transaction patterns for anomalies. Develop risk mitigation strategies for digital payments.', 'Bengaluru, Karnataka', 'Full-time', 1200000, 2000000, ARRAY['3+ years risk/fraud experience', 'Strong SQL and Python skills', 'Knowledge of ML for fraud detection', 'Understanding of payment systems', 'Analytical mindset'], 'active'),

-- Dream11 Jobs
('33333333-3333-3333-3333-333333333319', '22222222-2222-2222-2222-222222222214', 'Game Developer', 'Build engaging fantasy sports features. Optimize real-time game mechanics. Work on high-concurrency systems during live matches.', 'Mumbai, Maharashtra', 'Full-time', 1500000, 2800000, ARRAY['4+ years game development', 'Experience with Unity/real-time systems', 'Strong backend skills', 'Knowledge of sports domain', 'Experience handling high traffic'], 'active'),

-- CRED Jobs
('33333333-3333-3333-3333-333333333320', '22222222-2222-2222-2222-222222222215', 'UI/UX Designer', 'Design beautiful and intuitive user interfaces. Conduct user research and usability testing. Create design systems and component libraries.', 'Bengaluru, Karnataka', 'Full-time', 1400000, 2500000, ARRAY['4+ years UI/UX experience', 'Expertise in Figma/Sketch', 'Strong portfolio required', 'Experience with design systems', 'Understanding of mobile-first design'], 'active'),

-- BYJU''S Jobs
('33333333-3333-3333-3333-333333333321', '22222222-2222-2222-2222-222222222216', 'Content Developer', 'Create engaging educational content for K-12. Develop interactive learning modules. Work with subject matter experts on curriculum.', 'Bengaluru, Karnataka', 'Full-time', 600000, 1000000, ARRAY['2+ years content development', 'Strong subject knowledge', 'Experience with educational technology', 'Excellent written communication', 'Creative and analytical thinking'], 'active'),

-- Unacademy Jobs
('33333333-3333-3333-3333-333333333322', '22222222-2222-2222-2222-222222222217', 'Video Editor', 'Edit and produce high-quality educational videos. Work with educators to enhance content delivery. Manage post-production workflow.', 'Bengaluru, Karnataka', 'Full-time', 500000, 900000, ARRAY['2+ years video editing experience', 'Proficiency in Premiere Pro/Final Cut', 'Understanding of color grading', 'Knowledge of motion graphics', 'Ability to work under deadlines'], 'active'),

-- Zerodha Jobs
('33333333-3333-3333-3333-333333333323', '22222222-2222-2222-2222-222222222218', 'Trading Systems Developer', 'Build high-performance trading platforms. Develop real-time market data systems. Ensure ultra-low latency and reliability.', 'Bengaluru, Karnataka', 'Full-time', 2500000, 4500000, ARRAY['5+ years systems programming', 'Expertise in Go/Rust/C++', 'Knowledge of financial markets', 'Experience with low-latency systems', 'Understanding of trading protocols'], 'active'),

-- Groww Jobs
('33333333-3333-3333-3333-333333333324', '22222222-2222-2222-2222-222222222219', 'Frontend Engineer', 'Build responsive web applications for investment platform. Optimize performance and user experience. Implement complex financial visualizations.', 'Bengaluru, Karnataka', 'Full-time', 1400000, 2400000, ARRAY['3+ years frontend experience', 'Expertise in React/TypeScript', 'Knowledge of charting libraries', 'Experience with state management', 'Understanding of web performance'], 'active'),

-- Meesho Jobs
('33333333-3333-3333-3333-333333333325', '22222222-2222-2222-2222-222222222220', 'Growth Marketing Manager', 'Drive user acquisition and retention strategies. Manage digital marketing campaigns. Analyze metrics and optimize marketing spend.', 'Bengaluru, Karnataka', 'Full-time', 1600000, 2800000, ARRAY['5+ years digital marketing', 'Experience with performance marketing', 'Strong analytical skills', 'Knowledge of marketing automation', 'E-commerce experience preferred'], 'active'),

-- Freshworks Jobs
('33333333-3333-3333-3333-333333333326', '22222222-2222-2222-2222-222222222221', 'Technical Writer', 'Create comprehensive product documentation. Develop API documentation and developer guides. Maintain knowledge base and help center content.', 'Chennai, Tamil Nadu', 'Full-time', 800000, 1400000, ARRAY['3+ years technical writing', 'Experience with docs-as-code', 'Knowledge of API documentation', 'Strong technical understanding', 'Excellent written English'], 'active'),

-- Zoho Jobs
('33333333-3333-3333-3333-333333333327', '22222222-2222-2222-2222-222222222222', 'Software Developer', 'Build features for Zoho''s suite of products. Write clean, maintainable code. Participate in code reviews and technical discussions.', 'Chennai, Tamil Nadu', 'Full-time', 800000, 1500000, ARRAY['2+ years development experience', 'Strong Java/JavaScript skills', 'Knowledge of databases', 'Good problem-solving ability', 'Bachelor''s in CS/IT'], 'active'),

-- LTIMindtree Jobs  
('33333333-3333-3333-3333-333333333328', '22222222-2222-2222-2222-222222222224', 'Salesforce Developer', 'Develop custom Salesforce solutions. Implement integrations with third-party systems. Provide technical leadership on CRM projects.', 'Pune, Maharashtra', 'Full-time', 1200000, 2000000, ARRAY['4+ years Salesforce experience', 'Salesforce certifications required', 'Experience with Apex and Lightning', 'Knowledge of integration patterns', 'Strong communication skills'], 'active'),

-- Persistent Systems Jobs
('33333333-3333-3333-3333-333333333329', '22222222-2222-2222-2222-222222222226', 'QA Automation Engineer', 'Design and implement test automation frameworks. Create automated test suites for web and mobile. Drive quality improvements across teams.', 'Pune, Maharashtra', 'Full-time', 900000, 1600000, ARRAY['4+ years QA experience', 'Expertise in Selenium/Appium', 'Knowledge of CI/CD integration', 'Experience with API testing', 'ISTQB certification preferred'], 'active'),

-- Happiest Minds Jobs
('33333333-3333-3333-3333-333333333330', '22222222-2222-2222-2222-222222222230', 'Digital Marketing Specialist', 'Execute digital marketing campaigns. Manage SEO/SEM and social media marketing. Track and analyze campaign performance metrics.', 'Bengaluru, Karnataka', 'Full-time', 600000, 1100000, ARRAY['2+ years digital marketing', 'Google Ads certification', 'Experience with analytics tools', 'Knowledge of marketing automation', 'Strong communication skills'], 'active')
ON CONFLICT (id) DO NOTHING;
