// Job data - in a real app, this would come from an API
const jobsData = [
    {
        id: 1,
        title: "Senior Frontend Developer",
        company: "TechCorp Inc.",
        location: "New York",
        salary: "$120,000 - $150,000",
        experience: "Senior",
        category: "IT",
        description: "We are looking for a Senior Frontend Developer to join our dynamic team. You will be responsible for developing user-facing web applications using modern technologies.",
        fullDescription: "As a Senior Frontend Developer at TechCorp, you'll work on cutting-edge web applications using React, TypeScript, and modern CSS frameworks. You'll collaborate with UX designers and backend developers to create exceptional user experiences. Responsibilities include: Developing responsive web applications, Optimizing application performance, Mentoring junior developers, Participating in code reviews."
    },
    {
        id: 2,
        title: "UX/UI Designer",
        company: "DesignStudio",
        location: "San Francisco",
        salary: "$90,000 - $120,000",
        experience: "Mid-Level",
        category: "Design",
        description: "Join our creative team as a UX/UI Designer. Create beautiful and functional designs for web and mobile applications.",
        fullDescription: "DesignStudio is seeking a talented UX/UI Designer to create intuitive and visually appealing user interfaces. You'll work closely with product managers and developers to design user-centered solutions. Key responsibilities: Creating wireframes and prototypes, Conducting user research, Designing mobile and web interfaces, Collaborating with cross-functional teams."
    },
    {
        id: 3,
        title: "Full Stack Developer",
        company: "StartupXYZ",
        location: "Remote",
        salary: "$100,000 - $130,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Exciting opportunity for a Full Stack Developer to work on innovative products in a fast-paced startup environment.",
        fullDescription: "StartupXYZ is looking for a versatile Full Stack Developer to help build our next-generation platform. You'll work with both frontend and backend technologies to deliver end-to-end solutions. Technologies include: React, Node.js, PostgreSQL, AWS. Responsibilities: Developing full-stack web applications, Designing RESTful APIs, Implementing security best practices, Working in an agile environment."
    },
    {
        id: 4,
        title: "Marketing Manager",
        company: "BrandBoost",
        location: "London",
        salary: "$80,000 - $100,000",
        experience: "Senior",
        category: "Marketing",
        description: "Lead our marketing efforts and drive brand growth. Experience in digital marketing and campaign management required.",
        fullDescription: "BrandBoost is seeking an experienced Marketing Manager to lead our marketing initiatives and drive business growth. You'll be responsible for developing and executing comprehensive marketing strategies across multiple channels. Key duties include: Managing digital marketing campaigns, Analyzing marketing metrics, Leading a team of marketers, Developing content strategies."
    },
    {
        id: 5,
        title: "Data Analyst",
        company: "DataInsights",
        location: "Berlin",
        salary: "$70,000 - $90,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Analyze complex datasets and provide actionable insights. Strong SQL and Python skills required.",
        fullDescription: "DataInsights is looking for a skilled Data Analyst to help us extract valuable insights from large datasets. You'll work with various data sources and tools to support business decision-making. Responsibilities include: Analyzing business data, Creating dashboards and reports, Building data models, Presenting findings to stakeholders."
    },
    {
        id: 6,
        title: "Product Manager",
        company: "InnovateTech",
        location: "Tokyo",
        salary: "$110,000 - $140,000",
        experience: "Senior",
        category: "IT",
        description: "Drive product strategy and development. Experience in tech product management and agile methodologies preferred.",
        fullDescription: "InnovateTech is seeking a Product Manager to lead product development from conception to launch. You'll work closely with engineering, design, and business teams to deliver successful products. Key responsibilities: Defining product strategy, Managing product roadmap, Conducting market research, Working with agile development teams."
    },
    {
        id: 7,
        title: "Graphic Designer",
        company: "CreativeAgency",
        location: "New York",
        salary: "$60,000 - $80,000",
        experience: "Mid-Level",
        category: "Design",
        description: "Create stunning visual content for various media. Proficiency in Adobe Creative Suite required.",
        fullDescription: "CreativeAgency is looking for a talented Graphic Designer to create compelling visual content for our clients. You'll work on branding, marketing materials, and digital assets. Responsibilities include: Designing marketing materials, Creating brand identities, Developing digital graphics, Collaborating with creative teams."
    },
    {
        id: 8,
        title: "DevOps Engineer",
        company: "CloudTech",
        location: "San Francisco",
        salary: "$130,000 - $160,000",
        experience: "Senior",
        category: "IT",
        description: "Manage cloud infrastructure and CI/CD pipelines. Experience with AWS and Docker required.",
        fullDescription: "CloudTech is seeking a DevOps Engineer to manage our cloud infrastructure and development pipelines. You'll ensure reliable and scalable deployments. Key duties: Managing AWS infrastructure, Implementing CI/CD pipelines, Monitoring system performance, Automating deployment processes."
    },
    {
        id: 9,
        title: "Content Writer",
        company: "ContentHub",
        location: "Remote",
        salary: "$50,000 - $70,000",
        experience: "Mid-Level",
        category: "Marketing",
        description: "Create engaging content for blogs, websites, and social media. Excellent writing skills and SEO knowledge required.",
        fullDescription: "ContentHub is looking for a skilled Content Writer to create compelling content across various platforms. You'll work on blog posts, website copy, and social media content. Responsibilities: Writing SEO-optimized content, Creating content calendars, Researching industry topics, Editing and proofreading content."
    },
    {
        id: 10,
        title: "Financial Analyst",
        company: "FinanceCorp",
        location: "London",
        salary: "$75,000 - $95,000",
        experience: "Mid-Level",
        category: "Finance",
        description: "Analyze financial data and provide investment recommendations. CFA certification preferred.",
        fullDescription: "FinanceCorp is seeking a Financial Analyst to analyze financial data and support investment decisions. You'll work with various financial models and market data. Key responsibilities: Analyzing financial statements, Building financial models, Preparing investment reports, Conducting market research."
    },
    {
        id: 11,
        title: "Mobile App Developer",
        company: "AppWorks",
        location: "Berlin",
        salary: "$85,000 - $110,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Develop native mobile applications for iOS and Android. Experience with React Native preferred.",
        fullDescription: "AppWorks is looking for a Mobile App Developer to create innovative mobile applications. You'll work on both iOS and Android platforms using cross-platform technologies. Responsibilities: Developing mobile applications, Integrating APIs, Optimizing app performance, Testing and debugging apps."
    },
    {
        id: 12,
        title: "HR Manager",
        company: "PeopleFirst",
        location: "Tokyo",
        salary: "$70,000 - $90,000",
        experience: "Senior",
        category: "Healthcare",
        description: "Manage human resources operations and employee relations. Experience in HR management required.",
        fullDescription: "PeopleFirst is seeking an HR Manager to oversee our human resources operations. You'll manage recruitment, employee relations, and HR policies. Key duties: Managing recruitment processes, Developing HR policies, Handling employee relations, Conducting performance reviews."
    },
    {
        id: 13,
        title: "Software Tester",
        company: "QualityAssure",
        location: "New York",
        salary: "$65,000 - $85,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Test software applications and ensure quality. Experience with automated testing tools preferred.",
        fullDescription: "QualityAssure is looking for a Software Tester to ensure the quality of our software products. You'll perform various testing methodologies. Responsibilities: Writing test cases, Executing manual and automated tests, Reporting bugs, Working with development teams."
    },
    {
        id: 14,
        title: "Sales Representative",
        company: "SalesPro",
        location: "San Francisco",
        salary: "$55,000 - $75,000 + Commission",
        experience: "Mid-Level",
        category: "Marketing",
        description: "Drive sales and build client relationships. Experience in B2B sales preferred.",
        fullDescription: "SalesPro is seeking a motivated Sales Representative to drive our sales efforts. You'll work with clients to understand their needs and provide solutions. Key responsibilities: Prospecting and qualifying leads, Conducting sales presentations, Negotiating contracts, Managing client relationships."
    },
    {
        id: 15,
        title: "Junior Web Developer",
        company: "WebSolutions",
        location: "Remote",
        salary: "$45,000 - $60,000",
        experience: "Fresher",
        category: "IT",
        description: "Entry-level position for aspiring web developers. Basic knowledge of HTML, CSS, and JavaScript required.",
        fullDescription: "WebSolutions is offering an excellent opportunity for a Junior Web Developer to start their career. You'll work on various web projects under guidance. Responsibilities: Developing simple websites, Learning new technologies, Participating in code reviews, Assisting senior developers."
    },
    {
        id: 16,
        title: "Backend Developer",
        company: "ServerTech",
        location: "Seattle",
        salary: "$110,000 - $140,000",
        experience: "Senior",
        category: "IT",
        description: "Build robust backend systems and APIs. Experience with Node.js and databases required.",
        fullDescription: "ServerTech is looking for a Backend Developer to design and implement server-side logic. You'll work on scalable APIs and database architectures. Responsibilities: Designing RESTful APIs, Managing databases, Implementing security measures, Optimizing server performance."
    },
    {
        id: 17,
        title: "Data Scientist",
        company: "AI Solutions",
        location: "Boston",
        salary: "$120,000 - $160,000",
        experience: "Senior",
        category: "IT",
        description: "Apply machine learning and statistical analysis to solve complex business problems.",
        fullDescription: "AI Solutions seeks a Data Scientist to develop predictive models and analyze large datasets. You'll work on cutting-edge AI projects. Responsibilities: Building machine learning models, Analyzing data trends, Creating visualizations, Presenting insights to stakeholders."
    },
    {
        id: 18,
        title: "Cybersecurity Analyst",
        company: "SecureNet",
        location: "Washington DC",
        salary: "$95,000 - $125,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Protect systems and networks from cyber threats. Security certifications preferred.",
        fullDescription: "SecureNet is hiring a Cybersecurity Analyst to safeguard our digital assets. You'll monitor and respond to security incidents. Responsibilities: Monitoring security systems, Conducting vulnerability assessments, Implementing security policies, Responding to incidents."
    },
    {
        id: 19,
        title: "Business Analyst",
        company: "ConsultCorp",
        location: "Chicago",
        salary: "$80,000 - $105,000",
        experience: "Mid-Level",
        category: "Finance",
        description: "Analyze business processes and recommend improvements. Strong analytical skills required.",
        fullDescription: "ConsultCorp needs a Business Analyst to bridge the gap between business and technology. You'll analyze requirements and propose solutions. Responsibilities: Gathering requirements, Creating process flows, Conducting stakeholder interviews, Developing business cases."
    },
    {
        id: 20,
        title: "Cloud Architect",
        company: "CloudMasters",
        location: "Austin",
        salary: "$140,000 - $180,000",
        experience: "Senior",
        category: "IT",
        description: "Design and implement cloud infrastructure solutions. AWS/Azure certification required.",
        fullDescription: "CloudMasters is seeking a Cloud Architect to design scalable cloud solutions. You'll lead cloud migration projects. Responsibilities: Designing cloud architectures, Managing cloud resources, Ensuring security compliance, Optimizing cloud costs."
    },
    {
        id: 21,
        title: "Frontend Developer",
        company: "WebInnovate",
        location: "Miami",
        salary: "$85,000 - $115,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Create responsive and interactive user interfaces. React and Vue.js experience preferred.",
        fullDescription: "WebInnovate is looking for a Frontend Developer to build engaging user experiences. You'll work on modern web applications. Responsibilities: Developing responsive interfaces, Implementing interactive features, Optimizing performance, Collaborating with designers."
    },
    {
        id: 22,
        title: "Database Administrator",
        company: "DataCore",
        location: "Denver",
        salary: "$90,000 - $120,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Manage and optimize database systems. Experience with SQL and NoSQL databases required.",
        fullDescription: "DataCore needs a Database Administrator to maintain and optimize our database infrastructure. You'll ensure data integrity and performance. Responsibilities: Managing database servers, Optimizing queries, Implementing backup strategies, Monitoring database health."
    },
    {
        id: 23,
        title: "Systems Analyst",
        company: "TechSystems",
        location: "Atlanta",
        salary: "$75,000 - $100,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Analyze and improve IT systems and processes. Technical background required.",
        fullDescription: "TechSystems is hiring a Systems Analyst to evaluate and improve our IT infrastructure. You'll work on system optimization projects. Responsibilities: Analyzing system requirements, Designing solutions, Testing implementations, Documenting processes."
    },
    {
        id: 24,
        title: "Machine Learning Engineer",
        company: "ML Labs",
        location: "Palo Alto",
        salary: "$130,000 - $170,000",
        experience: "Senior",
        category: "IT",
        description: "Develop and deploy machine learning models. Python and TensorFlow experience required.",
        fullDescription: "ML Labs is seeking a Machine Learning Engineer to build AI-powered solutions. You'll work on advanced ML projects. Responsibilities: Developing ML models, Training algorithms, Deploying models to production, Monitoring model performance."
    },
    {
        id: 25,
        title: "Quality Assurance Engineer",
        company: "TestMasters",
        location: "Portland",
        salary: "$70,000 - $95,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Ensure software quality through comprehensive testing. Automation experience preferred.",
        fullDescription: "TestMasters needs a QA Engineer to maintain high software quality standards. You'll develop and execute test plans. Responsibilities: Writing test cases, Executing automated tests, Reporting defects, Collaborating with development teams."
    },
    {
        id: 26,
        title: "Network Engineer",
        company: "NetConnect",
        location: "Dallas",
        salary: "$85,000 - $115,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Design and maintain network infrastructure. Cisco certifications preferred.",
        fullDescription: "NetConnect is looking for a Network Engineer to manage our network infrastructure. You'll ensure reliable connectivity. Responsibilities: Configuring network devices, Troubleshooting issues, Implementing security measures, Monitoring network performance."
    },
    {
        id: 27,
        title: "Software Architect",
        company: "ArchTech",
        location: "San Diego",
        salary: "$150,000 - $200,000",
        experience: "Senior",
        category: "IT",
        description: "Design software architecture and technical solutions. Extensive development experience required.",
        fullDescription: "ArchTech seeks a Software Architect to design scalable software solutions. You'll influence company direction. Responsibilities: Designing system architecture, Evaluating technologies, Mentoring developers, Ensuring code quality."
    },
    {
        id: 28,
        title: "Technical Writer",
        company: "DocuTech",
        location: "Remote",
        salary: "$65,000 - $85,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Create technical documentation and user guides. Technical background preferred.",
        fullDescription: "DocuTech is hiring a Technical Writer to create clear documentation. You'll work with technical teams. Responsibilities: Writing user manuals, Creating API documentation, Developing tutorials, Maintaining knowledge base."
    },
    {
        id: 29,
        title: "Embedded Systems Engineer",
        company: "IoT Solutions",
        location: "Raleigh",
        salary: "$95,000 - $125,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Develop firmware for IoT devices. C/C++ and microcontroller experience required.",
        fullDescription: "IoT Solutions needs an Embedded Systems Engineer to develop IoT device firmware. You'll work on hardware-software integration. Responsibilities: Developing embedded software, Optimizing power consumption, Testing hardware interfaces, Debugging firmware."
    },
    {
        id: 30,
        title: "Scrum Master",
        company: "AgileWorks",
        location: "Minneapolis",
        salary: "$90,000 - $120,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Facilitate agile development processes. Scrum certification required.",
        fullDescription: "AgileWorks is seeking a Scrum Master to guide agile teams. You'll remove impediments and coach teams. Responsibilities: Facilitating ceremonies, Coaching team members, Removing obstacles, Promoting agile practices."
    },
    {
        id: 31,
        title: "React Developer",
        company: "ReactLabs",
        location: "Los Angeles",
        salary: "$100,000 - $135,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Build modern React applications. Redux and TypeScript experience preferred.",
        fullDescription: "ReactLabs is looking for a React Developer to create dynamic web applications. You'll work on complex user interfaces. Responsibilities: Developing React components, Managing state, Optimizing performance, Writing unit tests."
    },
    {
        id: 32,
        title: "Python Developer",
        company: "PythonPro",
        location: "Seattle",
        salary: "$95,000 - $125,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Develop Python applications and scripts. Django/Flask experience preferred.",
        fullDescription: "PythonPro needs a Python Developer to build backend services. You'll work on web applications and automation. Responsibilities: Developing Python applications, Designing APIs, Writing automated scripts, Database integration."
    },
    {
        id: 33,
        title: "Java Developer",
        company: "JavaTech",
        location: "New York",
        salary: "$105,000 - $140,000",
        experience: "Senior",
        category: "IT",
        description: "Build enterprise Java applications. Spring framework experience required.",
        fullDescription: "JavaTech is seeking a Java Developer for enterprise applications. You'll work on scalable backend systems. Responsibilities: Developing Java applications, Using Spring framework, Database design, Performance optimization."
    },
    {
        id: 34,
        title: "C# Developer",
        company: "DotNet Solutions",
        location: "Chicago",
        salary: "$90,000 - $120,000",
        experience: "Mid-Level",
        category: "IT",
        description: ".NET development experience required. ASP.NET MVC knowledge preferred.",
        fullDescription: "DotNet Solutions is hiring a C# Developer for web applications. You'll work on .NET projects. Responsibilities: Developing C# applications, Using ASP.NET, Database integration, Writing unit tests."
    },
    {
        id: 35,
        title: "Go Developer",
        company: "GoLang Inc",
        location: "San Francisco",
        salary: "$115,000 - $150,000",
        experience: "Senior",
        category: "IT",
        description: "Build high-performance backend services with Go. Microservices experience preferred.",
        fullDescription: "GoLang Inc seeks a Go Developer for backend services. You'll build scalable microservices. Responsibilities: Developing Go applications, Designing APIs, Implementing concurrency, Performance optimization."
    },
    {
        id: 36,
        title: "Ruby on Rails Developer",
        company: "RailsWorks",
        location: "Portland",
        salary: "$95,000 - $125,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Develop web applications using Ruby on Rails. MVC architecture experience required.",
        fullDescription: "RailsWorks is looking for a Rails Developer to build web applications. You'll work on full-stack projects. Responsibilities: Developing Rails applications, Database design, API development, Testing applications."
    },
    {
        id: 37,
        title: "PHP Developer",
        company: "PHPCorp",
        location: "Austin",
        salary: "$75,000 - $100,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Build dynamic websites with PHP. Laravel framework experience preferred.",
        fullDescription: "PHPCorp needs a PHP Developer for web development. You'll work on various PHP projects. Responsibilities: Developing PHP applications, Using Laravel framework, Database integration, Security implementation."
    },
    {
        id: 38,
        title: "Swift Developer",
        company: "iOS Masters",
        location: "Cupertino",
        salary: "$110,000 - $145,000",
        experience: "Senior",
        category: "IT",
        description: "Develop native iOS applications. SwiftUI and Combine experience preferred.",
        fullDescription: "iOS Masters is seeking a Swift Developer for iOS applications. You'll create innovative mobile apps. Responsibilities: Developing iOS applications, Using SwiftUI, Implementing features, App Store deployment."
    },
    {
        id: 39,
        title: "Android Developer",
        company: "AndroidPro",
        location: "Mountain View",
        salary: "$105,000 - $140,000",
        experience: "Senior",
        category: "IT",
        description: "Build Android applications. Kotlin and Jetpack experience required.",
        fullDescription: "AndroidPro is hiring an Android Developer for mobile applications. You'll work on Android projects. Responsibilities: Developing Android apps, Using Kotlin, Implementing UI/UX, Google Play deployment."
    },
    {
        id: 40,
        title: "Flutter Developer",
        company: "CrossPlatform Inc",
        location: "Remote",
        salary: "$90,000 - $120,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Develop cross-platform mobile apps with Flutter. Dart programming experience required.",
        fullDescription: "CrossPlatform Inc seeks a Flutter Developer for mobile applications. You'll build apps for iOS and Android. Responsibilities: Developing Flutter apps, Using Dart, Implementing UI, Publishing apps."
    },
    {
        id: 41,
        title: "Data Engineer",
        company: "DataFlow",
        location: "Boston",
        salary: "$110,000 - $145,000",
        experience: "Senior",
        category: "IT",
        description: "Build data pipelines and infrastructure. Big data technologies experience required.",
        fullDescription: "DataFlow is looking for a Data Engineer to build data infrastructure. You'll work with large datasets. Responsibilities: Building data pipelines, Managing data warehouses, Optimizing data flow, Ensuring data quality."
    },
    {
        id: 42,
        title: "Business Intelligence Analyst",
        company: "BIAnalytics",
        location: "New York",
        salary: "$85,000 - $115,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Create business intelligence reports and dashboards. Tableau/Power BI experience preferred.",
        fullDescription: "BIAnalytics needs a BI Analyst to create insightful reports. You'll work on business intelligence. Responsibilities: Creating dashboards, Analyzing data, Generating reports, Presenting findings."
    },
    {
        id: 43,
        title: "Quantitative Analyst",
        company: "QuantTech",
        location: "Chicago",
        salary: "$120,000 - $160,000",
        experience: "Senior",
        category: "Finance",
        description: "Develop quantitative models for financial analysis. Advanced mathematics background required.",
        fullDescription: "QuantTech is seeking a Quantitative Analyst for financial modeling. You'll develop trading strategies. Responsibilities: Building mathematical models, Analyzing financial data, Risk assessment, Algorithm development."
    },
    {
        id: 44,
        title: "Operations Analyst",
        company: "OpsInsight",
        location: "Atlanta",
        salary: "$70,000 - $95,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Analyze operational data and improve processes. SQL and Excel expertise required.",
        fullDescription: "OpsInsight is hiring an Operations Analyst to optimize operations. You'll analyze business processes. Responsibilities: Analyzing operational data, Identifying improvements, Creating reports, Implementing solutions."
    },
    {
        id: 45,
        title: "Marketing Analyst",
        company: "MarketMetrics",
        location: "Los Angeles",
        salary: "$75,000 - $100,000",
        experience: "Mid-Level",
        category: "Marketing",
        description: "Analyze marketing campaigns and consumer behavior. Google Analytics experience preferred.",
        fullDescription: "MarketMetrics needs a Marketing Analyst to evaluate campaigns. You'll work on marketing optimization. Responsibilities: Analyzing campaign data, Consumer behavior research, Creating reports, Recommending strategies."
    },
    {
        id: 46,
        title: "Financial Data Analyst",
        company: "FinData Corp",
        location: "New York",
        salary: "$80,000 - $110,000",
        experience: "Mid-Level",
        category: "Finance",
        description: "Analyze financial data and market trends. Bloomberg terminal experience preferred.",
        fullDescription: "FinData Corp is seeking a Financial Data Analyst for market analysis. You'll support investment decisions. Responsibilities: Analyzing financial data, Market research, Creating financial models, Preparing reports."
    },
    {
        id: 47,
        title: "Supply Chain Analyst",
        company: "LogiTech",
        location: "Detroit",
        salary: "$75,000 - $100,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Optimize supply chain operations. ERP system experience preferred.",
        fullDescription: "LogiTech needs a Supply Chain Analyst to optimize logistics. You'll analyze supply chain data. Responsibilities: Analyzing supply chain metrics, Inventory optimization, Process improvement, Forecasting demand."
    },
    {
        id: 48,
        title: "Healthcare Data Analyst",
        company: "HealthMetrics",
        location: "Boston",
        salary: "$85,000 - $115,000",
        experience: "Mid-Level",
        category: "Healthcare",
        description: "Analyze healthcare data and patient outcomes. HIPAA knowledge required.",
        fullDescription: "HealthMetrics is hiring a Healthcare Data Analyst for medical data analysis. You'll support healthcare decisions. Responsibilities: Analyzing patient data, Quality improvement, Regulatory compliance, Creating dashboards."
    },
    {
        id: 49,
        title: "Risk Analyst",
        company: "RiskSolutions",
        location: "Chicago",
        salary: "$90,000 - $120,000",
        experience: "Mid-Level",
        category: "Finance",
        description: "Assess and manage financial risks. Risk management certification preferred.",
        fullDescription: "RiskSolutions seeks a Risk Analyst for risk assessment. You'll evaluate financial exposures. Responsibilities: Risk modeling, Portfolio analysis, Regulatory compliance, Reporting risks."
    },
    {
        id: 50,
        title: "Fraud Analyst",
        company: "SecureFinance",
        location: "New York",
        salary: "$80,000 - $105,000",
        experience: "Mid-Level",
        category: "Finance",
        description: "Detect and prevent financial fraud. Data analysis and investigation skills required.",
        fullDescription: "SecureFinance is looking for a Fraud Analyst to detect fraudulent activities. You'll protect financial assets. Responsibilities: Analyzing transaction data, Investigating suspicious activities, Implementing fraud prevention, Reporting incidents."
    },
    {
        id: 51,
        title: "Junior Frontend Developer",
        company: "StartUpWeb",
        location: "Remote",
        salary: "$50,000 - $70,000",
        experience: "Fresher",
        category: "IT",
        description: "Learn and develop frontend skills. HTML, CSS, JavaScript knowledge required.",
        fullDescription: "StartUpWeb offers a Junior Frontend Developer position for fresh graduates. You'll learn modern web development. Responsibilities: Learning frontend technologies, Assisting senior developers, Building simple components, Participating in code reviews."
    },
    {
        id: 52,
        title: "Junior Backend Developer",
        company: "ServerStart",
        location: "Remote",
        salary: "$55,000 - $75,000",
        experience: "Fresher",
        category: "IT",
        description: "Entry-level backend development position. Basic programming knowledge required.",
        fullDescription: "ServerStart is hiring Junior Backend Developers to start their careers. You'll work on server-side development. Responsibilities: Learning backend technologies, Assisting with APIs, Database basics, Following best practices."
    },
    {
        id: 53,
        title: "Junior Data Analyst",
        company: "DataBegin",
        location: "Remote",
        salary: "$45,000 - $65,000",
        experience: "Fresher",
        category: "IT",
        description: "Entry-level data analysis position. Excel and basic statistics knowledge required.",
        fullDescription: "DataBegin offers Junior Data Analyst positions for fresh graduates. You'll learn data analysis skills. Responsibilities: Learning data tools, Basic data cleaning, Creating simple reports, Assisting senior analysts."
    },
    {
        id: 54,
        title: "Junior Software Engineer",
        company: "CodeStart",
        location: "Remote",
        salary: "$55,000 - $75,000",
        experience: "Fresher",
        category: "IT",
        description: "Fresh graduate software engineering position. Programming fundamentals required.",
        fullDescription: "CodeStart is looking for Junior Software Engineers to join our team. You'll work on various software projects. Responsibilities: Learning software development, Writing clean code, Testing applications, Following agile practices."
    },
    {
        id: 55,
        title: "Junior QA Engineer",
        company: "TestStart",
        location: "Remote",
        salary: "$50,000 - $70,000",
        experience: "Fresher",
        category: "IT",
        description: "Entry-level quality assurance position. Attention to detail required.",
        fullDescription: "TestStart offers Junior QA Engineer positions for fresh graduates. You'll learn testing methodologies. Responsibilities: Learning testing techniques, Writing test cases, Manual testing, Bug reporting."
    },
    {
        id: 56,
        title: "Junior DevOps Engineer",
        company: "DevOpsBegin",
        location: "Remote",
        salary: "$60,000 - $80,000",
        experience: "Fresher",
        category: "IT",
        description: "Entry-level DevOps position. Linux and scripting basics preferred.",
        fullDescription: "DevOpsBegin is hiring Junior DevOps Engineers to start their careers. You'll learn infrastructure automation. Responsibilities: Learning DevOps tools, Basic scripting, Server management, CI/CD basics."
    },
    {
        id: 57,
        title: "Junior Mobile Developer",
        company: "MobileStart",
        location: "Remote",
        salary: "$55,000 - $75,000",
        experience: "Fresher",
        category: "IT",
        description: "Fresh graduate mobile development position. Programming knowledge required.",
        fullDescription: "MobileStart offers Junior Mobile Developer positions. You'll learn mobile app development. Responsibilities: Learning mobile frameworks, Building simple apps, UI implementation, Testing on devices."
    },
    {
        id: 58,
        title: "Junior Cybersecurity Analyst",
        company: "SecureStart",
        location: "Remote",
        salary: "$55,000 - $75,000",
        experience: "Fresher",
        category: "IT",
        description: "Entry-level cybersecurity position. Basic IT knowledge required.",
        fullDescription: "SecureStart is looking for Junior Cybersecurity Analysts. You'll learn security fundamentals. Responsibilities: Learning security concepts, Basic vulnerability scanning, Security monitoring, Incident response basics."
    },
    {
        id: 59,
        title: "Junior Network Engineer",
        company: "NetStart",
        location: "Remote",
        salary: "$50,000 - $70,000",
        experience: "Fresher",
        category: "IT",
        description: "Entry-level networking position. Basic computer networking knowledge preferred.",
        fullDescription: "NetStart offers Junior Network Engineer positions. You'll learn network infrastructure. Responsibilities: Learning network fundamentals, Basic configuration, Troubleshooting basics, Network monitoring."
    },
    {
        id: 60,
        title: "Junior Database Administrator",
        company: "DBStart",
        location: "Remote",
        salary: "$55,000 - $75,000",
        experience: "Fresher",
        category: "IT",
        description: "Entry-level database administration position. SQL knowledge preferred.",
        fullDescription: "DBStart is hiring Junior Database Administrators. You'll learn database management. Responsibilities: Learning SQL, Basic database design, Backup procedures, Performance monitoring."
    },
    {
        id: 61,
        title: "Senior Software Engineer",
        company: "TechGiants",
        location: "San Francisco",
        salary: "$160,000 - $220,000",
        experience: "Senior",
        category: "IT",
        description: "Lead development of complex software systems. 8+ years experience required.",
        fullDescription: "TechGiants seeks a Senior Software Engineer to lead critical projects. You'll architect scalable solutions. Responsibilities: Leading development teams, System architecture design, Code review and mentoring, Performance optimization."
    },
    {
        id: 62,
        title: "Principal Engineer",
        company: "InnovateCorp",
        location: "Seattle",
        salary: "$180,000 - $250,000",
        experience: "Senior",
        category: "IT",
        description: "Technical leadership role. 10+ years experience and deep expertise required.",
        fullDescription: "InnovateCorp is looking for a Principal Engineer to provide technical leadership. You'll influence company direction. Responsibilities: Setting technical standards, Mentoring senior engineers, Strategic planning, Innovation leadership."
    },
    {
        id: 63,
        title: "Engineering Manager",
        company: "DevManage",
        location: "Austin",
        salary: "$140,000 - $190,000",
        experience: "Senior",
        category: "IT",
        description: "Manage engineering teams and projects. Leadership experience required.",
        fullDescription: "DevManage needs an Engineering Manager to lead development teams. You'll manage projects and people. Responsibilities: Team management, Project planning, Performance reviews, Stakeholder communication."
    },
    {
        id: 64,
        title: "Technical Lead",
        company: "LeadTech",
        location: "Boston",
        salary: "$130,000 - $170,000",
        experience: "Senior",
        category: "IT",
        description: "Lead technical implementation and guide development teams.",
        fullDescription: "LeadTech is seeking a Technical Lead for complex projects. You'll guide technical decisions. Responsibilities: Technical leadership, Architecture decisions, Code quality assurance, Team coordination."
    },
    {
        id: 65,
        title: "Senior Data Scientist",
        company: "DataMasters",
        location: "New York",
        salary: "$150,000 - $200,000",
        experience: "Senior",
        category: "IT",
        description: "Lead advanced analytics and machine learning projects. PhD preferred.",
        fullDescription: "DataMasters seeks a Senior Data Scientist for cutting-edge projects. You'll lead AI initiatives. Responsibilities: Leading ML projects, Advanced analytics, Team mentoring, Strategic planning."
    },
    {
        id: 66,
        title: "Senior DevOps Engineer",
        company: "CloudOps",
        location: "Remote",
        salary: "$140,000 - $180,000",
        experience: "Senior",
        category: "IT",
        description: "Architect and manage enterprise-scale cloud infrastructure.",
        fullDescription: "CloudOps is looking for a Senior DevOps Engineer for cloud architecture. You'll manage complex infrastructure. Responsibilities: Cloud architecture design, Infrastructure automation, Security implementation, Team leadership."
    },
    {
        id: 67,
        title: "Senior Security Engineer",
        company: "SecureTech",
        location: "Washington DC",
        salary: "$135,000 - $175,000",
        experience: "Senior",
        category: "IT",
        description: "Design and implement enterprise security solutions.",
        fullDescription: "SecureTech needs a Senior Security Engineer for security architecture. You'll protect enterprise assets. Responsibilities: Security architecture design, Risk assessment, Security policy development, Incident response leadership."
    },
    {
        id: 68,
        title: "Senior Product Manager",
        company: "ProductLead",
        location: "San Francisco",
        salary: "$150,000 - $200,000",
        experience: "Senior",
        category: "IT",
        description: "Lead product strategy and development for major products.",
        fullDescription: "ProductLead is seeking a Senior Product Manager for flagship products. You'll drive product vision. Responsibilities: Product strategy development, Cross-functional leadership, Market analysis, Roadmap planning."
    },
    {
        id: 69,
        title: "Senior Business Analyst",
        company: "BizAnalytics",
        location: "Chicago",
        salary: "$110,000 - $145,000",
        experience: "Senior",
        category: "Finance",
        description: "Lead business analysis initiatives and strategic projects.",
        fullDescription: "BizAnalytics needs a Senior Business Analyst for complex projects. You'll lead analysis efforts. Responsibilities: Strategic analysis, Process optimization, Stakeholder management, Change management."
    },
    {
        id: 70,
        title: "Senior Financial Analyst",
        company: "FinCorp",
        location: "New York",
        salary: "$120,000 - $160,000",
        experience: "Senior",
        category: "Finance",
        description: "Lead financial analysis and strategic financial planning.",
        fullDescription: "FinCorp is looking for a Senior Financial Analyst for strategic planning. You'll lead financial analysis. Responsibilities: Financial modeling, Investment analysis, Strategic planning, Risk management."
    },
    {
        id: 71,
        title: "Angular Developer",
        company: "AngularPro",
        location: "Dallas",
        salary: "$95,000 - $125,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Develop complex Angular applications. RxJS and NgRx experience preferred.",
        fullDescription: "AngularPro is seeking an Angular Developer for enterprise applications. You'll build scalable web apps. Responsibilities: Developing Angular applications, State management, Performance optimization, Testing Angular apps."
    },
    {
        id: 72,
        title: "Vue.js Developer",
        company: "VueTech",
        location: "Portland",
        salary: "$90,000 - $120,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Build modern web applications with Vue.js. Vuex and Nuxt.js experience preferred.",
        fullDescription: "VueTech needs a Vue.js Developer for web applications. You'll work on modern frontend projects. Responsibilities: Developing Vue applications, Component architecture, State management, SSR implementation."
    },
    {
        id: 73,
        title: "Node.js Developer",
        company: "NodeMasters",
        location: "Austin",
        salary: "$100,000 - $135,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Develop scalable backend services with Node.js. Express.js experience required.",
        fullDescription: "NodeMasters is looking for a Node.js Developer for backend services. You'll build APIs and microservices. Responsibilities: Developing Node.js applications, API design, Database integration, Performance optimization."
    },
    {
        id: 74,
        title: "Django Developer",
        company: "DjangoPro",
        location: "Seattle",
        salary: "$95,000 - $125,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Build web applications with Django. REST framework experience preferred.",
        fullDescription: "DjangoPro seeks a Django Developer for web applications. You'll work on Python backend projects. Responsibilities: Developing Django applications, API development, Database design, Security implementation."
    },
    {
        id: 75,
        title: "Spring Boot Developer",
        company: "SpringTech",
        location: "New York",
        salary: "$110,000 - $145,000",
        experience: "Senior",
        category: "IT",
        description: "Develop enterprise applications with Spring Boot. Microservices experience preferred.",
        fullDescription: "SpringTech is hiring a Spring Boot Developer for enterprise solutions. You'll build scalable applications. Responsibilities: Developing Spring Boot apps, Microservices architecture, Database integration, API development."
    },
    {
        id: 76,
        title: "ASP.NET Developer",
        company: "DotNetPro",
        location: "Chicago",
        salary: "$100,000 - $135,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Build web applications with ASP.NET. MVC and Web API experience required.",
        fullDescription: "DotNetPro needs an ASP.NET Developer for web applications. You'll work on .NET projects. Responsibilities: Developing ASP.NET applications, Web API development, Database integration, Security implementation."
    },
    {
        id: 77,
        title: "Kubernetes Engineer",
        company: "K8sCloud",
        location: "San Francisco",
        salary: "$130,000 - $170,000",
        experience: "Senior",
        category: "IT",
        description: "Manage Kubernetes clusters and container orchestration.",
        fullDescription: "K8sCloud is seeking a Kubernetes Engineer for container orchestration. You'll manage cloud infrastructure. Responsibilities: Kubernetes cluster management, Container orchestration, CI/CD pipelines, Monitoring and logging."
    },
    {
        id: 78,
        title: "AWS Solutions Architect",
        company: "AWSPro",
        location: "Seattle",
        salary: "$140,000 - $185,000",
        experience: "Senior",
        category: "IT",
        description: "Design and implement AWS cloud solutions. AWS certifications required.",
        fullDescription: "AWSPro needs an AWS Solutions Architect for cloud architecture. You'll design scalable solutions. Responsibilities: AWS architecture design, Cloud migration, Cost optimization, Security implementation."
    },
    {
        id: 79,
        title: "Azure Cloud Engineer",
        company: "AzureTech",
        location: "Redmond",
        salary: "$135,000 - $175,000",
        experience: "Senior",
        category: "IT",
        description: "Design and manage Azure cloud infrastructure. Azure certifications preferred.",
        fullDescription: "AzureTech is looking for an Azure Cloud Engineer for cloud solutions. You'll manage Azure infrastructure. Responsibilities: Azure resource management, Cloud architecture, Security implementation, Cost optimization."
    },
    {
        id: 80,
        title: "GCP Cloud Architect",
        company: "GoogleCloud Pro",
        location: "Mountain View",
        salary: "$145,000 - $190,000",
        experience: "Senior",
        category: "IT",
        description: "Architect Google Cloud Platform solutions. GCP certifications required.",
        fullDescription: "GoogleCloud Pro seeks a GCP Cloud Architect for cloud solutions. You'll design GCP architectures. Responsibilities: GCP architecture design, Cloud migration, Big data solutions, AI/ML on GCP."
    },
    {
        id: 81,
        title: "Site Reliability Engineer",
        company: "ReliableTech",
        location: "Remote",
        salary: "$125,000 - $165,000",
        experience: "Senior",
        category: "IT",
        description: "Ensure system reliability and performance. SRE experience required.",
        fullDescription: "ReliableTech is hiring a Site Reliability Engineer for system reliability. You'll maintain high availability. Responsibilities: System monitoring, Incident response, Performance optimization, Automation development."
    },
    {
        id: 82,
        title: "Platform Engineer",
        company: "PlatformTech",
        location: "Austin",
        salary: "$120,000 - $160,000",
        experience: "Senior",
        category: "IT",
        description: "Build and maintain development platforms and tools.",
        fullDescription: "PlatformTech needs a Platform Engineer for developer tooling. You'll build internal platforms. Responsibilities: Platform development, Tool creation, Developer experience, Infrastructure automation."
    },
    {
        id: 83,
        title: "Security Operations Center Analyst",
        company: "SOCPro",
        location: "Washington DC",
        salary: "$85,000 - $115,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Monitor and respond to security incidents in SOC environment.",
        fullDescription: "SOCPro is seeking a SOC Analyst for security monitoring. You'll protect against cyber threats. Responsibilities: Security monitoring, Incident response, Threat analysis, Security tool management."
    },
    {
        id: 84,
        title: "Penetration Tester",
        company: "PentestPro",
        location: "Las Vegas",
        salary: "$100,000 - $135,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Conduct penetration testing and vulnerability assessments. CEH certification preferred.",
        fullDescription: "PentestPro needs a Penetration Tester for security assessments. You'll identify vulnerabilities. Responsibilities: Penetration testing, Vulnerability assessment, Security reporting, Remediation guidance."
    },
    {
        id: 85,
        title: "Blockchain Developer",
        company: "BlockChainTech",
        location: "New York",
        salary: "$120,000 - $160,000",
        experience: "Senior",
        category: "IT",
        description: "Develop blockchain applications and smart contracts. Solidity experience required.",
        fullDescription: "BlockChainTech is looking for a Blockchain Developer for decentralized applications. You'll build blockchain solutions. Responsibilities: Smart contract development, DApp development, Blockchain integration, Security auditing."
    },
    {
        id: 86,
        title: "AI/ML Engineer",
        company: "AI Solutions",
        location: "San Francisco",
        salary: "$135,000 - $180,000",
        experience: "Senior",
        category: "IT",
        description: "Build and deploy AI/ML models at scale. Deep learning experience required.",
        fullDescription: "AI Solutions seeks an AI/ML Engineer for scalable ML solutions. You'll deploy AI systems. Responsibilities: ML model development, Model deployment, Performance optimization, MLOps implementation."
    },
    {
        id: 87,
        title: "Computer Vision Engineer",
        company: "VisionTech",
        location: "Boston",
        salary: "$125,000 - $165,000",
        experience: "Senior",
        category: "IT",
        description: "Develop computer vision applications. OpenCV and deep learning experience required.",
        fullDescription: "VisionTech is hiring a Computer Vision Engineer for image processing. You'll build vision systems. Responsibilities: Computer vision algorithms, Image processing, Deep learning models, Real-time processing."
    },
    {
        id: 88,
        title: "NLP Engineer",
        company: "LanguageTech",
        location: "Seattle",
        salary: "$130,000 - $170,000",
        experience: "Senior",
        category: "IT",
        description: "Build natural language processing applications. NLP libraries experience required.",
        fullDescription: "LanguageTech needs an NLP Engineer for language processing. You'll develop NLP solutions. Responsibilities: NLP model development, Text processing, Language understanding, Chatbot development."
    },
    {
        id: 89,
        title: "Data Warehouse Engineer",
        company: "DWPro",
        location: "Chicago",
        salary: "$115,000 - $150,000",
        experience: "Senior",
        category: "IT",
        description: "Design and manage data warehouse solutions. ETL experience required.",
        fullDescription: "DWPro is seeking a Data Warehouse Engineer for data infrastructure. You'll build data warehouses. Responsibilities: Data warehouse design, ETL pipeline development, Data modeling, Performance optimization."
    },
    {
        id: 90,
        title: "Big Data Engineer",
        company: "BigData Corp",
        location: "Palo Alto",
        salary: "$125,000 - $165,000",
        experience: "Senior",
        category: "IT",
        description: "Process and analyze large-scale data. Hadoop/Spark experience required.",
        fullDescription: "BigData Corp needs a Big Data Engineer for large-scale data processing. You'll handle massive datasets. Responsibilities: Big data pipeline development, Distributed computing, Data lake management, Real-time processing."
    },
    {
        id: 91,
        title: "ETL Developer",
        company: "ETLTech",
        location: "Atlanta",
        salary: "$95,000 - $125,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Develop ETL processes for data integration. SQL and Python experience required.",
        fullDescription: "ETLTech is looking for an ETL Developer for data pipelines. You'll build data integration solutions. Responsibilities: ETL process development, Data transformation, Quality assurance, Performance monitoring."
    },
    {
        id: 92,
        title: "Tableau Developer",
        company: "VizPro",
        location: "New York",
        salary: "$90,000 - $120,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Create interactive dashboards and visualizations. Tableau certification preferred.",
        fullDescription: "VizPro needs a Tableau Developer for data visualization. You'll create insightful dashboards. Responsibilities: Dashboard development, Data visualization, User experience design, Performance optimization."
    },
    {
        id: 93,
        title: "Power BI Developer",
        company: "BIViz",
        location: "Seattle",
        salary: "$85,000 - $115,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Develop Power BI reports and dashboards. DAX experience required.",
        fullDescription: "BIViz is seeking a Power BI Developer for business intelligence. You'll create BI solutions. Responsibilities: Power BI report development, DAX formulas, Data modeling, Dashboard design."
    },
    {
        id: 94,
        title: "SAP Consultant",
        company: "SAPPro",
        location: "Chicago",
        salary: "$110,000 - $145,000",
        experience: "Senior",
        category: "IT",
        description: "Implement and support SAP solutions. SAP certification preferred.",
        fullDescription: "SAPPro needs an SAP Consultant for ERP implementations. You'll configure SAP systems. Responsibilities: SAP configuration, Business process mapping, User training, System support."
    },
    {
        id: 95,
        title: "Oracle DBA",
        company: "OracleTech",
        location: "Austin",
        salary: "$105,000 - $140,000",
        experience: "Senior",
        category: "IT",
        description: "Manage Oracle databases. Oracle certification required.",
        fullDescription: "OracleTech is seeking an Oracle DBA for database management. You'll maintain Oracle databases. Responsibilities: Database administration, Performance tuning, Backup and recovery, Security management."
    },
    {
        id: 96,
        title: "SQL Server DBA",
        company: "SQLTech",
        location: "Dallas",
        salary: "$95,000 - $125,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Manage SQL Server databases. T-SQL experience required.",
        fullDescription: "SQLTech needs a SQL Server DBA for database administration. You'll manage SQL Server instances. Responsibilities: Database maintenance, Query optimization, Security implementation, High availability setup."
    },
    {
        id: 97,
        title: "MongoDB Developer",
        company: "NoSQL Pro",
        location: "San Francisco",
        salary: "$100,000 - $135,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Develop applications with MongoDB. NoSQL experience required.",
        fullDescription: "NoSQL Pro is seeking a MongoDB Developer for document databases. You'll design NoSQL solutions. Responsibilities: MongoDB schema design, Query optimization, Aggregation pipelines, Performance monitoring."
    },
    {
        id: 98,
        title: "Redis Developer",
        company: "CacheTech",
        location: "Portland",
        salary: "$105,000 - $140,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Implement Redis for caching and data structures. Redis experience required.",
        fullDescription: "CacheTech needs a Redis Developer for caching solutions. You'll optimize data access. Responsibilities: Redis configuration, Data structure design, Performance optimization, Cluster management."
    },
    {
        id: 99,
        title: "Elasticsearch Engineer",
        company: "SearchTech",
        location: "Boston",
        salary: "$110,000 - $145,000",
        experience: "Senior",
        category: "IT",
        description: "Build search solutions with Elasticsearch. ELK stack experience preferred.",
        fullDescription: "SearchTech is looking for an Elasticsearch Engineer for search infrastructure. You'll build search systems. Responsibilities: Elasticsearch configuration, Search optimization, Log analysis, Kibana dashboards."
    },
    {
        id: 100,
        title: "Jenkins Engineer",
        company: "CI/CD Pro",
        location: "Seattle",
        salary: "$105,000 - $140,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Manage Jenkins CI/CD pipelines. Pipeline scripting experience required.",
        fullDescription: "CI/CD Pro needs a Jenkins Engineer for automation. You'll maintain CI/CD infrastructure. Responsibilities: Pipeline development, Jenkins configuration, Build optimization, Integration testing."
    },
    {
        id: 101,
        title: "Docker Engineer",
        company: "ContainerTech",
        location: "San Francisco",
        salary: "$115,000 - $150,000",
        experience: "Senior",
        category: "IT",
        description: "Containerize applications and manage Docker infrastructure.",
        fullDescription: "ContainerTech is seeking a Docker Engineer for containerization. You'll manage container infrastructure. Responsibilities: Docker image creation, Container orchestration, Security scanning, Performance optimization."
    },
    {
        id: 102,
        title: "Terraform Engineer",
        company: "InfraCode",
        location: "Austin",
        salary: "$120,000 - $160,000",
        experience: "Senior",
        category: "IT",
        description: "Manage infrastructure as code with Terraform. Cloud experience required.",
        fullDescription: "InfraCode needs a Terraform Engineer for infrastructure automation. You'll manage cloud resources. Responsibilities: Terraform module development, Infrastructure planning, State management, Policy implementation."
    },
    {
        id: 103,
        title: "Ansible Engineer",
        company: "AutoTech",
        location: "Remote",
        salary: "$105,000 - $140,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Automate infrastructure with Ansible. Configuration management experience required.",
        fullDescription: "AutoTech is looking for an Ansible Engineer for automation. You'll automate deployments. Responsibilities: Ansible playbook development, Configuration management, Infrastructure automation, Security hardening."
    },
    {
        id: 104,
        title: "Prometheus Engineer",
        company: "MonitorTech",
        location: "New York",
        salary: "$110,000 - $145,000",
        experience: "Senior",
        category: "IT",
        description: "Implement monitoring solutions with Prometheus. Grafana experience preferred.",
        fullDescription: "MonitorTech needs a Prometheus Engineer for monitoring. You'll set up observability. Responsibilities: Prometheus configuration, Alerting rules, Grafana dashboards, Metrics collection."
    },
    {
        id: 105,
        title: "Grafana Developer",
        company: "DashTech",
        location: "Boston",
        salary: "$95,000 - $125,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Create monitoring dashboards with Grafana. Visualization experience required.",
        fullDescription: "DashTech is seeking a Grafana Developer for dashboards. You'll create monitoring visualizations. Responsibilities: Dashboard development, Data source integration, Alert configuration, User experience design."
    },
    {
        id: 106,
        title: "Splunk Engineer",
        company: "LogTech",
        location: "Washington DC",
        salary: "$115,000 - $150,000",
        experience: "Senior",
        category: "IT",
        description: "Manage Splunk for log analysis and SIEM. Splunk certification preferred.",
        fullDescription: "LogTech needs a Splunk Engineer for log management. You'll analyze security events. Responsibilities: Splunk configuration, Log parsing, Dashboard creation, Security monitoring."
    },
    {
        id: 107,
        title: "Nagios Engineer",
        company: "MonitorPro",
        location: "Atlanta",
        salary: "$90,000 - $120,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Configure Nagios for system monitoring. Network monitoring experience preferred.",
        fullDescription: "MonitorPro is looking for a Nagios Engineer for monitoring. You'll monitor infrastructure. Responsibilities: Nagios configuration, Plugin development, Alert management, Performance monitoring."
    },
    {
        id: 108,
        title: "New Relic Engineer",
        company: "APMTech",
        location: "San Francisco",
        salary: "$105,000 - $140,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Implement APM with New Relic. Application performance monitoring experience required.",
        fullDescription: "APMTech needs a New Relic Engineer for application monitoring. You'll monitor application performance. Responsibilities: New Relic configuration, Performance analysis, Alert setup, Troubleshooting."
    },
    {
        id: 109,
        title: "ServiceNow Developer",
        company: "WorkflowTech",
        location: "Chicago",
        salary: "$100,000 - $135,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Develop workflows and applications in ServiceNow. ITSM experience preferred.",
        fullDescription: "WorkflowTech is seeking a ServiceNow Developer for workflow automation. You'll customize ServiceNow. Responsibilities: Workflow development, Form design, Integration development, User experience enhancement."
    },
    {
        id: 110,
        title: "Salesforce Developer",
        company: "SFDC Pro",
        location: "San Francisco",
        salary: "$110,000 - $145,000",
        experience: "Senior",
        category: "IT",
        description: "Develop custom solutions on Salesforce platform. Apex and Lightning experience required.",
        fullDescription: "SFDC Pro needs a Salesforce Developer for CRM solutions. You'll customize Salesforce. Responsibilities: Apex development, Lightning component development, Integration development, Data modeling."
    },
    {
        id: 111,
        title: "MuleSoft Developer",
        company: "IntegrationTech",
        location: "Austin",
        salary: "$105,000 - $140,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Build integration solutions with MuleSoft. API management experience preferred.",
        fullDescription: "IntegrationTech is looking for a MuleSoft Developer for integrations. You'll build API solutions. Responsibilities: MuleSoft flow development, API design, Data transformation, Error handling."
    },
    {
        id: 112,
        title: "Apache Kafka Engineer",
        company: "StreamTech",
        location: "New York",
        salary: "$120,000 - $160,000",
        experience: "Senior",
        category: "IT",
        description: "Build streaming data pipelines with Kafka. Event-driven architecture experience required.",
        fullDescription: "StreamTech needs an Apache Kafka Engineer for data streaming. You'll build real-time pipelines. Responsibilities: Kafka cluster management, Stream processing, Schema registry, Performance optimization."
    },
    {
        id: 113,
        title: "RabbitMQ Engineer",
        company: "MessageTech",
        location: "Seattle",
        salary: "$100,000 - $135,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Implement message queuing with RabbitMQ. Message broker experience required.",
        fullDescription: "MessageTech is seeking a RabbitMQ Engineer for messaging. You'll manage message queues. Responsibilities: RabbitMQ configuration, Message routing, Performance monitoring, High availability setup."
    },
    {
        id: 114,
        title: "Apache Spark Developer",
        company: "SparkTech",
        location: "Palo Alto",
        salary: "$125,000 - $165,000",
        experience: "Senior",
        category: "IT",
        description: "Develop big data applications with Apache Spark. Scala/Python experience required.",
        fullDescription: "SparkTech is looking for an Apache Spark Developer for big data. You'll process large datasets. Responsibilities: Spark application development, Data processing pipelines, Performance optimization, Cluster management."
    },
    {
        id: 115,
        title: "Hadoop Developer",
        company: "HadoopPro",
        location: "San Francisco",
        salary: "$115,000 - $150,000",
        experience: "Senior",
        category: "IT",
        description: "Build big data solutions with Hadoop ecosystem. MapReduce experience required.",
        fullDescription: "HadoopPro needs a Hadoop Developer for big data solutions. You'll work with Hadoop ecosystem. Responsibilities: MapReduce development, HDFS management, Hive/Pig scripting, Data processing."
    },
    {
        id: 116,
        title: "Airflow Engineer",
        company: "WorkflowPro",
        location: "Remote",
        salary: "$110,000 - $145,000",
        experience: "Senior",
        category: "IT",
        description: "Build data pipelines with Apache Airflow. Workflow orchestration experience required.",
        fullDescription: "WorkflowPro is seeking an Airflow Engineer for data orchestration. You'll manage complex workflows. Responsibilities: DAG development, Task scheduling, Monitoring and alerting, Performance optimization."
    },
    {
        id: 117,
        title: "Presto Engineer",
        company: "QueryTech",
        location: "Seattle",
        salary: "$120,000 - $160,000",
        experience: "Senior",
        category: "IT",
        description: "Optimize query performance with Presto. Distributed SQL experience required.",
        fullDescription: "QueryTech needs a Presto Engineer for fast analytics. You'll optimize query performance. Responsibilities: Presto cluster management, Query optimization, Performance tuning, Integration development."
    },
    {
        id: 118,
        title: "ClickHouse Engineer",
        company: "FastDB",
        location: "New York",
        salary: "$115,000 - $150,000",
        experience: "Senior",
        category: "IT",
        description: "Manage ClickHouse for analytical workloads. OLAP experience preferred.",
        fullDescription: "FastDB is looking for a ClickHouse Engineer for analytics. You'll manage analytical databases. Responsibilities: ClickHouse optimization, Schema design, Query performance, Data ingestion."
    },
    {
        id: 119,
        title: "TimescaleDB Engineer",
        company: "TimeSeries Pro",
        location: "Boston",
        salary: "$105,000 - $140,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Manage time-series data with TimescaleDB. PostgreSQL experience required.",
        fullDescription: "TimeSeries Pro needs a TimescaleDB Engineer for time-series data. You'll handle temporal data. Responsibilities: TimescaleDB configuration, Time-series optimization, Data retention policies, Query optimization."
    },
    {
        id: 120,
        title: "PostgreSQL DBA",
        company: "PGTech",
        location: "San Francisco",
        salary: "$110,000 - $145,000",
        experience: "Senior",
        category: "IT",
        description: "Manage PostgreSQL databases. Advanced SQL experience required.",
        fullDescription: "PGTech is seeking a PostgreSQL DBA for database management. You'll maintain PostgreSQL instances. Responsibilities: Database administration, Performance tuning, Backup strategies, Security management."
    },
    {
        id: 121,
        title: "MySQL DBA",
        company: "MySQL Pro",
        location: "Austin",
        salary: "$95,000 - $125,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Manage MySQL databases. Replication experience preferred.",
        fullDescription: "MySQL Pro needs a MySQL DBA for database administration. You'll manage MySQL servers. Responsibilities: MySQL configuration, Replication setup, Performance optimization, Backup and recovery."
    },
    {
        id: 122,
        title: "Cassandra Engineer",
        company: "NoSQL Tech",
        location: "Seattle",
        salary: "$115,000 - $150,000",
        experience: "Senior",
        category: "IT",
        description: "Manage Cassandra clusters for high availability. NoSQL experience required.",
        fullDescription: "NoSQL Tech is looking for a Cassandra Engineer for distributed databases. You'll manage Cassandra. Responsibilities: Cluster management, Data modeling, Performance tuning, Backup strategies."
    },
    {
        id: 123,
        title: "Couchbase Engineer",
        company: "DocDB Pro",
        location: "Mountain View",
        salary: "$110,000 - $145,000",
        experience: "Senior",
        category: "IT",
        description: "Develop applications with Couchbase. Document database experience required.",
        fullDescription: "DocDB Pro needs a Couchbase Engineer for NoSQL solutions. You'll work with document databases. Responsibilities: Couchbase development, N1QL queries, Performance optimization, Cluster management."
    },
    {
        id: 124,
        title: "Neo4j Developer",
        company: "GraphTech",
        location: "New York",
        salary: "$105,000 - $140,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Build graph database applications with Neo4j. Cypher experience required.",
        fullDescription: "GraphTech is seeking a Neo4j Developer for graph databases. You'll model complex relationships. Responsibilities: Graph data modeling, Cypher query development, Performance optimization, Data visualization."
    },
    {
        id: 125,
        title: "ArangoDB Engineer",
        company: "MultiModel DB",
        location: "Berlin",
        salary: "$100,000 - $135,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Develop multi-model database solutions with ArangoDB.",
        fullDescription: "MultiModel DB needs an ArangoDB Engineer for versatile databases. You'll work with multiple data models. Responsibilities: Multi-model development, AQL queries, Performance tuning, Data integration."
    },
    {
        id: 126,
        title: "Firebase Developer",
        company: "MobileCloud",
        location: "San Francisco",
        salary: "$95,000 - $125,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Build mobile and web apps with Firebase. NoSQL and real-time experience preferred.",
        fullDescription: "MobileCloud is looking for a Firebase Developer for cloud apps. You'll use Firebase services. Responsibilities: Firebase integration, Real-time features, Authentication setup, Cloud functions development."
    },
    {
        id: 127,
        title: "AWS Lambda Developer",
        company: "Serverless Pro",
        location: "Seattle",
        salary: "$110,000 - $145,000",
        experience: "Senior",
        category: "IT",
        description: "Develop serverless applications with AWS Lambda. Microservices experience required.",
        fullDescription: "Serverless Pro needs an AWS Lambda Developer for serverless solutions. You'll build event-driven apps. Responsibilities: Lambda function development, API Gateway integration, Event sourcing, Performance optimization."
    },
    {
        id: 128,
        title: "Azure Functions Developer",
        company: "Serverless Azure",
        location: "Redmond",
        salary: "$105,000 - $140,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Build serverless solutions with Azure Functions. C# experience preferred.",
        fullDescription: "Serverless Azure is seeking an Azure Functions Developer for cloud solutions. You'll create serverless apps. Responsibilities: Function development, Durable functions, Integration with Azure services, Monitoring setup."
    },
    {
        id: 129,
        title: "Google Cloud Functions Developer",
        company: "GCP Serverless",
        location: "Mountain View",
        salary: "$115,000 - $150,000",
        experience: "Senior",
        category: "IT",
        description: "Develop serverless applications on Google Cloud Platform.",
        fullDescription: "GCP Serverless needs a Google Cloud Functions Developer for serverless apps. You'll use GCP services. Responsibilities: Cloud function development, Event-driven architecture, Integration with GCP services, Performance monitoring."
    },
    {
        id: 130,
        title: "Vercel Developer",
        company: "Frontend Deploy",
        location: "Remote",
        salary: "$90,000 - $120,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Deploy and manage applications on Vercel platform. Next.js experience preferred.",
        fullDescription: "Frontend Deploy is looking for a Vercel Developer for deployment solutions. You'll optimize deployments. Responsibilities: Vercel configuration, Performance optimization, CI/CD setup, Monitoring and analytics."
    },
    {
        id: 131,
        title: "Netlify Developer",
        company: "Jamstack Pro",
        location: "Remote",
        salary: "$85,000 - $115,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Build and deploy Jamstack applications on Netlify.",
        fullDescription: "Jamstack Pro needs a Netlify Developer for static sites. You'll work with modern web technologies. Responsibilities: Netlify configuration, Build optimization, Form handling, Edge function development."
    },
    {
        id: 132,
        title: "Heroku Engineer",
        company: "PaaS Pro",
        location: "San Francisco",
        salary: "$95,000 - $125,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Deploy and manage applications on Heroku platform.",
        fullDescription: "PaaS Pro is seeking a Heroku Engineer for application deployment. You'll manage Heroku apps. Responsibilities: Heroku configuration, Add-on management, Performance monitoring, Scaling strategies."
    },
    {
        id: 133,
        title: "DigitalOcean Engineer",
        company: "CloudSimple",
        location: "New York",
        salary: "$90,000 - $120,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Manage cloud infrastructure on DigitalOcean. DevOps experience preferred.",
        fullDescription: "CloudSimple needs a DigitalOcean Engineer for cloud infrastructure. You'll manage DO resources. Responsibilities: Droplet management, Kubernetes on DO, Networking setup, Security configuration."
    },
    {
        id: 134,
        title: "Linode Engineer",
        company: "Akamai Cloud",
        location: "Philadelphia",
        salary: "$85,000 - $115,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Manage cloud infrastructure on Linode (Akamai). Linux experience required.",
        fullDescription: "Akamai Cloud is looking for a Linode Engineer for cloud management. You'll handle infrastructure. Responsibilities: Linode configuration, Server management, Backup strategies, Performance optimization."
    },
    {
        id: 135,
        title: "Vultr Engineer",
        company: "CloudFast",
        location: "Miami",
        salary: "$80,000 - $110,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Manage cloud infrastructure on Vultr. Cloud computing experience required.",
        fullDescription: "CloudFast needs a Vultr Engineer for cloud solutions. You'll manage Vultr infrastructure. Responsibilities: Instance management, Network configuration, Security setup, Cost optimization."
    },
    {
        id: 136,
        title: "OVH Cloud Engineer",
        company: "European Cloud",
        location: "Paris",
        salary: "$85,000 - $115,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Manage cloud infrastructure on OVH. European cloud experience preferred.",
        fullDescription: "European Cloud is seeking an OVH Cloud Engineer for European infrastructure. You'll manage OVH services. Responsibilities: OVH service management, European compliance, Performance monitoring, Cost management."
    },
    {
        id: 137,
        title: "UpCloud Engineer",
        company: "Nordic Cloud",
        location: "Helsinki",
        salary: "$90,000 - $120,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Manage cloud infrastructure on UpCloud. Nordic region experience preferred.",
        fullDescription: "Nordic Cloud needs an UpCloud Engineer for Nordic infrastructure. You'll manage UpCloud resources. Responsibilities: Cloud resource management, Nordic compliance, High availability, Performance optimization."
    },
    {
        id: 138,
        title: "Hetzner Cloud Engineer",
        company: "German Cloud",
        location: "Berlin",
        salary: "$85,000 - $115,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Manage cloud infrastructure on Hetzner. German market experience preferred.",
        fullDescription: "German Cloud is looking for a Hetzner Cloud Engineer for German infrastructure. You'll manage Hetzner services. Responsibilities: Hetzner service management, German compliance, Cost optimization, Performance monitoring."
    },
    {
        id: 139,
        title: "Scaleway Engineer",
        company: "French Cloud",
        location: "Paris",
        salary: "$80,000 - $110,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Manage cloud infrastructure on Scaleway. French cloud experience preferred.",
        fullDescription: "French Cloud needs a Scaleway Engineer for French infrastructure. You'll manage Scaleway resources. Responsibilities: Scaleway service management, French compliance, Resource optimization, Monitoring setup."
    },
    {
        id: 140,
        title: "Alibaba Cloud Engineer",
        company: "Asia Cloud",
        location: "Singapore",
        salary: "$95,000 - $125,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Manage cloud infrastructure on Alibaba Cloud. Asia-Pacific experience preferred.",
        fullDescription: "Asia Cloud is seeking an Alibaba Cloud Engineer for Asian infrastructure. You'll manage Alibaba services. Responsibilities: Alibaba service management, Asia-Pacific compliance, CDN optimization, Performance monitoring."
    },
    {
        id: 141,
        title: "Tencent Cloud Engineer",
        company: "China Cloud",
        location: "Beijing",
        salary: "$90,000 - $120,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Manage cloud infrastructure on Tencent Cloud. Chinese market experience preferred.",
        fullDescription: "China Cloud needs a Tencent Cloud Engineer for Chinese infrastructure. You'll manage Tencent services. Responsibilities: Tencent service management, Chinese compliance, CDN optimization, Performance monitoring."
    },
    {
        id: 142,
        title: "Huawei Cloud Engineer",
        company: "Huawei Tech",
        location: "Shenzhen",
        salary: "$95,000 - $125,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Manage cloud infrastructure on Huawei Cloud. Enterprise cloud experience required.",
        fullDescription: "Huawei Tech is looking for a Huawei Cloud Engineer for enterprise solutions. You'll manage Huawei Cloud. Responsibilities: Huawei service management, Enterprise integration, Security compliance, Performance optimization."
    },
    {
        id: 143,
        title: "IBM Cloud Engineer",
        company: "IBM Cloud Pro",
        location: "Armonk",
        salary: "$105,000 - $140,000",
        experience: "Senior",
        category: "IT",
        description: "Manage cloud infrastructure on IBM Cloud. Enterprise experience preferred.",
        fullDescription: "IBM Cloud Pro needs an IBM Cloud Engineer for enterprise cloud. You'll manage IBM services. Responsibilities: IBM Cloud management, Enterprise integration, Watson AI integration, Security compliance."
    },
    {
        id: 144,
        title: "Oracle Cloud Engineer",
        company: "Oracle Cloud",
        location: "Redwood City",
        salary: "$110,000 - $145,000",
        experience: "Senior",
        category: "IT",
        description: "Manage cloud infrastructure on Oracle Cloud. Database experience preferred.",
        fullDescription: "Oracle Cloud is seeking an Oracle Cloud Engineer for cloud solutions. You'll manage Oracle Cloud. Responsibilities: Oracle Cloud management, Database integration, Autonomous services, Cost optimization."
    },
    {
        id: 145,
        title: "Rackspace Cloud Engineer",
        company: "Managed Cloud",
        location: "San Antonio",
        salary: "$95,000 - $125,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Manage managed cloud infrastructure on Rackspace.",
        fullDescription: "Managed Cloud needs a Rackspace Cloud Engineer for managed services. You'll handle managed infrastructure. Responsibilities: Rackspace service management, Managed hosting, Performance monitoring, Customer support."
    },
    {
        id: 146,
        title: "Liquid Web Engineer",
        company: "Premium Hosting",
        location: "Lansing",
        salary: "$85,000 - $115,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Manage premium hosting infrastructure on Liquid Web.",
        fullDescription: "Premium Hosting is looking for a Liquid Web Engineer for premium hosting. You'll manage high-end hosting. Responsibilities: Liquid Web management, Premium support, Performance optimization, Security hardening."
    },
    {
        id: 147,
        title: "SiteGround Engineer",
        company: "WordPress Hosting",
        location: "Sofia",
        salary: "$75,000 - $100,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Manage WordPress hosting infrastructure on SiteGround.",
        fullDescription: "WordPress Hosting needs a SiteGround Engineer for WordPress hosting. You'll optimize WordPress performance. Responsibilities: SiteGround management, WordPress optimization, CDN management, Security monitoring."
    },
    {
        id: 148,
        title: "WP Engine Engineer",
        company: "Managed WordPress",
        location: "Austin",
        salary: "$85,000 - $115,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Manage managed WordPress hosting on WP Engine.",
        fullDescription: "Managed WordPress is seeking a WP Engine Engineer for WordPress management. You'll handle WordPress hosting. Responsibilities: WP Engine management, WordPress security, Performance optimization, Customer support."
    },
    {
        id: 149,
        title: "Kinsta Engineer",
        company: "Premium WordPress",
        location: "Remote",
        salary: "$90,000 - $120,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Manage premium WordPress hosting on Kinsta.",
        fullDescription: "Premium WordPress needs a Kinsta Engineer for premium WordPress hosting. You'll manage Kinsta infrastructure. Responsibilities: Kinsta management, WordPress optimization, Google Cloud integration, Performance monitoring."
    },
    {
        id: 150,
        title: "Flywheel Engineer",
        company: "Designer WordPress",
        location: "Omaha",
        salary: "$75,000 - $100,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Manage designer-focused WordPress hosting on Flywheel.",
        fullDescription: "Designer WordPress is looking for a Flywheel Engineer for creative WordPress hosting. You'll support designers. Responsibilities: Flywheel management, Designer support, WordPress customization, Performance optimization."
    },
    {
        id: 151,
        title: "Software Engineer",
        company: "Infosys",
        location: "Bangalore",
        salary: "₹8,00,000 - ₹12,00,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Join Infosys as a Software Engineer and work on cutting-edge technologies in Bangalore.",
        fullDescription: "Infosys is looking for talented Software Engineers to join our development team in Bangalore. You'll work on enterprise applications using Java, Python, and cloud technologies. Responsibilities: Developing scalable software solutions, Code reviews and testing, Client interaction, Agile development practices."
    },
    {
        id: 152,
        title: "Data Scientist",
        company: "TCS (Tata Consultancy Services)",
        location: "Mumbai",
        salary: "₹10,00,000 - ₹15,00,000",
        experience: "Senior",
        category: "IT",
        description: "Lead data science initiatives at TCS in Mumbai with advanced analytics projects.",
        fullDescription: "TCS is seeking experienced Data Scientists to work on machine learning and AI projects in Mumbai. You'll analyze large datasets and build predictive models. Technologies: Python, R, TensorFlow, SQL. Responsibilities: Building ML models, Data analysis and visualization, Presenting insights to stakeholders, Research and development."
    },
    {
        id: 153,
        title: "UX Designer",
        company: "Flipkart",
        location: "Bangalore",
        salary: "₹12,00,000 - ₹18,00,000",
        experience: "Mid-Level",
        category: "Design",
        description: "Create amazing user experiences for millions of Flipkart users in Bangalore.",
        fullDescription: "Flipkart is looking for creative UX Designers to enhance our e-commerce platform. You'll design intuitive interfaces for web and mobile apps. Responsibilities: User research and analysis, Wireframing and prototyping, A/B testing, Cross-functional collaboration with product and engineering teams."
    },
    {
        id: 154,
        title: "DevOps Engineer",
        company: "Wipro",
        location: "Hyderabad",
        salary: "₹9,00,000 - ₹14,00,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Manage cloud infrastructure and CI/CD pipelines at Wipro in Hyderabad.",
        fullDescription: "Wipro is hiring DevOps Engineers to streamline our development and deployment processes in Hyderabad. You'll work with AWS, Docker, and Kubernetes. Responsibilities: Infrastructure automation, CI/CD pipeline management, Monitoring and logging, Security implementation, Performance optimization."
    },
    {
        id: 155,
        title: "Digital Marketing Manager",
        company: "Ola",
        location: "Gurgaon",
        salary: "₹8,00,000 - ₹13,00,000",
        experience: "Senior",
        category: "Marketing",
        description: "Drive digital marketing campaigns for Ola's mobility solutions in Gurgaon.",
        fullDescription: "Ola is seeking a Digital Marketing Manager to lead our online marketing efforts in Gurgaon. You'll manage campaigns across social media, search, and display. Responsibilities: Campaign strategy and execution, Performance analysis, Budget management, Team leadership, Content creation oversight."
    },
    {
        id: 156,
        title: "Full Stack Developer",
        company: "Paytm",
        location: "Noida",
        salary: "₹10,00,000 - ₹16,00,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Build scalable fintech applications at Paytm in Noida.",
        fullDescription: "Paytm is looking for Full Stack Developers to work on our payment and fintech platform in Noida. Technologies include React, Node.js, and microservices. Responsibilities: Frontend and backend development, API design, Database optimization, Security implementation, Mobile app development."
    },
    {
        id: 157,
        title: "Product Manager",
        company: "Swiggy",
        location: "Bangalore",
        salary: "₹15,00,000 - ₹25,00,000",
        experience: "Senior",
        category: "Product",
        description: "Lead product development for food delivery innovation at Swiggy.",
        fullDescription: "Swiggy is hiring Product Managers to drive our food delivery platform innovation in Bangalore. You'll work with engineering, design, and business teams. Responsibilities: Product strategy, Feature prioritization, User research, Data analysis, Cross-functional leadership, Launch management."
    },
    {
        id: 158,
        title: "Cybersecurity Analyst",
        company: "HCL Technologies",
        location: "Chennai",
        salary: "₹7,00,000 - ₹11,00,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Protect digital assets and ensure security compliance at HCL in Chennai.",
        fullDescription: "HCL Technologies is seeking Cybersecurity Analysts to strengthen our security posture in Chennai. You'll monitor threats and implement security measures. Responsibilities: Threat detection and response, Security audits, Compliance management, Incident investigation, Security tool administration."
    },
    {
        id: 159,
        title: "Business Analyst",
        company: "ICICI Bank",
        location: "Mumbai",
        salary: "₹8,00,000 - ₹12,00,000",
        experience: "Mid-Level",
        category: "Finance",
        description: "Analyze business requirements and drive digital transformation at ICICI Bank.",
        fullDescription: "ICICI Bank is looking for Business Analysts to support our digital banking initiatives in Mumbai. You'll bridge business and technology teams. Responsibilities: Requirement gathering, Process analysis, Solution design, Testing coordination, User training, Change management."
    },
    {
        id: 160,
        title: "Mobile App Developer",
        company: "Zomato",
        location: "Gurgaon",
        salary: "₹9,00,000 - ₹14,00,000",
        experience: "Mid-Level",
        category: "IT",
        description: "Develop innovative mobile experiences for food discovery at Zomato.",
        fullDescription: "Zomato is hiring Mobile App Developers to enhance our food delivery and discovery app in Gurgaon. Technologies: React Native, Flutter, iOS/Android native. Responsibilities: App development and maintenance, Performance optimization, API integration, Testing and debugging, Feature implementation."
    }
];

// DOM Elements
const jobsContainer = document.getElementById('jobsContainer');
const loadingSkeleton = document.getElementById('loadingSkeleton');
const pagination = document.getElementById('pagination');
const jobCount = document.getElementById('jobCount');
const jobModal = document.getElementById('jobModal');
const modalContent = document.getElementById('modalContent');
const closeModal = document.getElementById('closeModal');
const themeToggle = document.getElementById('themeToggle');
const hamburger = document.getElementById('hamburger');

// State
let currentPage = 1;
const jobsPerPage = 6;
let filteredJobs = [...jobsData];
let savedJobs = new Set(JSON.parse(localStorage.getItem('savedJobs') || '[]'));

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    showLoadingSkeleton();
    setTimeout(() => {
        renderJobs();
        renderPagination();
        updateJobCount();
        animateCounters();
    }, 1000);

    setupEventListeners();
    setupSmoothScrolling();
});

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    document.getElementById('searchBtn').addEventListener('click', handleSearch);
    document.getElementById('jobSearch').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });

    // Filter functionality
    document.getElementById('filterTitle').addEventListener('input', applyFilters);
    document.getElementById('filterLocation').addEventListener('change', applyFilters);
    document.getElementById('filterCategory').addEventListener('change', applyFilters);
    document.getElementById('filterExperience').addEventListener('change', applyFilters);
    document.getElementById('clearFilters').addEventListener('click', clearFilters);

    // Modal functionality
    closeModal.addEventListener('click', closeJobModal);
    window.addEventListener('click', (e) => {
        if (e.target === jobModal) closeJobModal();
    });

    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);

    // Mobile menu
    hamburger.addEventListener('click', toggleMobileMenu);

    // Save job functionality (event delegation)
    jobsContainer.addEventListener('click', handleJobActions);
}

// Handle search
function handleSearch() {
    const searchTerm = document.getElementById('jobSearch').value.toLowerCase();
    const locationTerm = document.getElementById('locationSearch').value.toLowerCase();

    filteredJobs = jobsData.filter(job => {
        const matchesSearch = job.title.toLowerCase().includes(searchTerm) ||
                             job.company.toLowerCase().includes(searchTerm) ||
                             job.description.toLowerCase().includes(searchTerm);
        const matchesLocation = !locationTerm || job.location.toLowerCase().includes(locationTerm);
        return matchesSearch && matchesLocation;
    });

    currentPage = 1;
    renderJobs();
    renderPagination();
    updateJobCount();
}

// Apply filters
function applyFilters() {
    const titleFilter = document.getElementById('filterTitle').value.toLowerCase();
    const locationFilter = document.getElementById('filterLocation').value;
    const categoryFilter = document.getElementById('filterCategory').value;
    const experienceFilter = document.getElementById('filterExperience').value;

    filteredJobs = jobsData.filter(job => {
        const matchesTitle = !titleFilter || job.title.toLowerCase().includes(titleFilter);
        const matchesLocation = !locationFilter || job.location === locationFilter;
        const matchesCategory = !categoryFilter || job.category === categoryFilter;
        const matchesExperience = !experienceFilter || job.experience === experienceFilter;
        return matchesTitle && matchesLocation && matchesCategory && matchesExperience;
    });

    currentPage = 1;
    renderJobs();
    renderPagination();
    updateJobCount();
}

// Clear filters
function clearFilters() {
    document.getElementById('filterTitle').value = '';
    document.getElementById('filterLocation').value = '';
    document.getElementById('filterCategory').value = '';
    document.getElementById('filterExperience').value = '';
    filteredJobs = [...jobsData];
    currentPage = 1;
    renderJobs();
    renderPagination();
    updateJobCount();
}

// Render jobs
function renderJobs() {
    const startIndex = (currentPage - 1) * jobsPerPage;
    const endIndex = startIndex + jobsPerPage;
    const jobsToShow = filteredJobs.slice(startIndex, endIndex);

    jobsContainer.innerHTML = '';

    if (jobsToShow.length === 0) {
        jobsContainer.innerHTML = '<p style="text-align: center; grid-column: 1 / -1; color: var(--text-light);">No jobs found matching your criteria.</p>';
        return;
    }

    jobsToShow.forEach((job, index) => {
        const jobCard = createJobCard(job);
        jobsContainer.appendChild(jobCard);

        // Stagger animation
        setTimeout(() => {
            jobCard.style.animation = 'stagger 0.5s ease-out forwards';
        }, index * 100);
    });
}

// Create job card
function createJobCard(job) {
    const card = document.createElement('div');
    card.className = 'job-card';
    card.innerHTML = `
        <div class="job-card-header">
            <div>
                <h3 class="job-title">${job.title}</h3>
                <p class="company-name">${job.company}</p>
            </div>
        </div>
        <div class="job-meta">
            <span>📍 ${job.location}</span>
            <span>💰 ${job.salary}</span>
            <span>👥 ${job.experience}</span>
        </div>
        <span class="job-category">${job.category}</span>
        <p class="job-description">${job.description}</p>
        <div class="job-actions">
            <button class="btn btn-primary" onclick="openJobModal(${job.id})">View Details</button>
            <button class="btn btn-secondary save-btn ${savedJobs.has(job.id) ? 'saved' : ''}" data-job-id="${job.id}">
                ${savedJobs.has(job.id) ? '❤️ Saved' : '🤍 Save Job'}
            </button>
        </div>
    `;
    return card;
}

// Handle job actions (save/unsave)
function handleJobActions(e) {
    if (e.target.classList.contains('save-btn')) {
        const jobId = parseInt(e.target.dataset.jobId);
        if (savedJobs.has(jobId)) {
            savedJobs.delete(jobId);
            e.target.textContent = '🤍 Save Job';
            e.target.classList.remove('saved');
        } else {
            savedJobs.add(jobId);
            e.target.textContent = '❤️ Saved';
            e.target.classList.add('saved');
        }
        localStorage.setItem('savedJobs', JSON.stringify([...savedJobs]));
    }
}

// Render pagination
function renderPagination() {
    const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);
    pagination.innerHTML = '';

    if (totalPages <= 1) return;

    // Previous button
    if (currentPage > 1) {
        const prevBtn = createPageButton('‹', currentPage - 1);
        pagination.appendChild(prevBtn);
    }

    // Page numbers
    const startPage = Math.max(1, currentPage - 2);
    const endPage = Math.min(totalPages, currentPage + 2);

    if (startPage > 1) {
        pagination.appendChild(createPageButton('1', 1));
        if (startPage > 2) {
            const ellipsis = document.createElement('span');
            ellipsis.textContent = '...';
            ellipsis.style.margin = '0 5px';
            pagination.appendChild(ellipsis);
        }
    }

    for (let i = startPage; i <= endPage; i++) {
        const pageBtn = createPageButton(i.toString(), i);
        if (i === currentPage) pageBtn.classList.add('active');
        pagination.appendChild(pageBtn);
    }

    if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
            const ellipsis = document.createElement('span');
            ellipsis.textContent = '...';
            ellipsis.style.margin = '0 5px';
            pagination.appendChild(ellipsis);
        }
        pagination.appendChild(createPageButton(totalPages.toString(), totalPages));
    }

    // Next button
    if (currentPage < totalPages) {
        const nextBtn = createPageButton('›', currentPage + 1);
        pagination.appendChild(nextBtn);
    }
}

// Create page button
function createPageButton(text, page) {
    const btn = document.createElement('button');
    btn.className = 'page-btn';
    btn.textContent = text;
    btn.addEventListener('click', () => {
        currentPage = page;
        renderJobs();
        renderPagination();
        window.scrollTo({ top: document.querySelector('.jobs-section').offsetTop - 100, behavior: 'smooth' });
    });
    return btn;
}

// Update job count
function updateJobCount() {
    jobCount.textContent = `Showing ${filteredJobs.length} job${filteredJobs.length !== 1 ? 's' : ''}`;
}

// Open job modal
function openJobModal(jobId) {
    const job = jobsData.find(j => j.id === jobId);
    if (!job) return;

    modalContent.innerHTML = `
        <h2>${job.title}</h2>
        <p style="color: var(--text-light); margin-bottom: 20px;">${job.company} • ${job.location}</p>
        <div style="display: flex; gap: 20px; margin-bottom: 20px; flex-wrap: wrap;">
            <span style="background: var(--primary-color); color: white; padding: 5px 10px; border-radius: 4px;">${job.category}</span>
            <span>💰 ${job.salary}</span>
            <span>👥 ${job.experience}</span>
        </div>
        <h3>Job Description</h3>
        <p style="line-height: 1.6; margin-bottom: 30px;">${job.fullDescription}</p>
        <button class="btn btn-primary" style="width: 100%;">Apply Now</button>
    `;

    jobModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close job modal
function closeJobModal() {
    jobModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Toggle theme
function toggleTheme() {
    document.documentElement.setAttribute('data-theme',
        document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'
    );
    localStorage.setItem('theme', document.documentElement.getAttribute('data-theme'));
}

// Load saved theme
if (localStorage.getItem('theme') === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
}

// Toggle mobile menu
function toggleMobileMenu() {
    const mobileMenu = document.querySelector('.mobile-menu') || createMobileMenu();
    mobileMenu.classList.toggle('show');
}

// Create mobile menu
function createMobileMenu() {
    const mobileMenu = document.createElement('div');
    mobileMenu.className = 'mobile-menu';
    mobileMenu.innerHTML = `
        <a href="#home">Home</a>
        <a href="#jobs">Jobs</a>
        <a href="#testimonials">Testimonials</a>
        <a href="#contact">Contact</a>
    `;
    document.body.appendChild(mobileMenu);
    return mobileMenu;
}

// Show loading skeleton
function showLoadingSkeleton() {
    loadingSkeleton.style.display = 'grid';
    for (let i = 0; i < 6; i++) {
        const skeletonCard = document.createElement('div');
        skeletonCard.className = 'skeleton-card';
        skeletonCard.innerHTML = `
            <div class="skeleton-line" style="width: 80%;"></div>
            <div class="skeleton-line" style="width: 60%;"></div>
            <div class="skeleton-line" style="width: 70%;"></div>
            <div class="skeleton-line" style="width: 50%;"></div>
        `;
        loadingSkeleton.appendChild(skeletonCard);
    }
}

// Hide loading skeleton
function hideLoadingSkeleton() {
    loadingSkeleton.style.display = 'none';
}

// Animate counters
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
            }
        };

        updateCounter();
    });
}

// Setup smooth scrolling
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
            // Close mobile menu if open
            const mobileMenu = document.querySelector('.mobile-menu');
            if (mobileMenu && mobileMenu.classList.contains('show')) {
                mobileMenu.classList.remove('show');
            }
        });
    });
}

// Hide loading skeleton after initial render
setTimeout(hideLoadingSkeleton, 1000);

// Tab functionality for testimonials
document.addEventListener('DOMContentLoaded', function() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons and panes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));

            // Add active class to clicked button
            this.classList.add('active');

            // Show corresponding tab pane
            const tabId = this.getAttribute('data-tab') + '-tab';
            document.getElementById(tabId).classList.add('active');
        });
    });
});

// Function to expand testimonial cards
function expandTestimonial(card) {
    const text = card.querySelector('.testimonial-text');
    const button = card.querySelector('.read-more-btn');

    if (card.classList.contains('expanded')) {
        // Collapse
        card.classList.remove('expanded');
        button.textContent = 'Read Full Story';
    } else {
        // Expand
        card.classList.add('expanded');
        button.textContent = 'Show Less';

        // Close other expanded cards
        document.querySelectorAll('.testimonial-card.expanded').forEach(expandedCard => {
            if (expandedCard !== card) {
                expandedCard.classList.remove('expanded');
                expandedCard.querySelector('.read-more-btn').textContent = 'Read Full Story';
            }
        });
    }
}