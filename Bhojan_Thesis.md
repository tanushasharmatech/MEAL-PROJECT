# Thesis Title: Design and Development of "Bhojan": A Dynamic Regional Indian Meal Subscription and Analytics Platform

## 1. Abstract
The rapid digitization of the food service industry has transformed how consumers discover and order food. However, platforms dedicated to authentic, region-specific traditional meals, particularly Indian cuisine, remain limited. This thesis presents the design, development, and implementation of "Bhojan," a comprehensive web-based food subscription platform. Built utilizing modern web technologies including Next.js, React, and Prisma, Bhojan offers a personalized, dynamic meal planning experience focusing on regional Indian thalis and dishes. The platform incorporates advanced search and filtering algorithms to cater to diverse dietary preferences. Furthermore, a novel data science and analytics module is integrated to monitor real-time user feedback, predict meal popularity trends, and analyze sentiment. This thesis details the entire software development lifecycle of Bhojan, from problem definition and system architecture to implementation and testing. The resulting platform not only provides a seamless user experience for meal scheduling and subscription management but also equips administrators with actionable data-driven insights to optimize menu offerings and improve customer satisfaction.

## Executive Summary
The Bhojan project addresses the growing demand for authentic, regional Indian meal subscriptions by offering a dynamic, user-centric web platform. Developed using a modern technology stack—including React.js, Next.js, and Prisma ORM—the application streamlines the entire customer journey from personalized weekly meal planning to automated subscription billing. A key differentiator of the Bhojan platform is its integrated data science and analytics module. This module captures real-time customer feedback, processes it using sentiment analysis algorithms, and visualizes meal popularity trends on an interactive dashboard. By bridging the gap between traditional culinary offerings and data-driven operational intelligence, Bhojan provides a scalable solution that enhances customer satisfaction while empowering administrators with actionable insights to continuously optimize menus and business strategies.

## 2. Introduction
### Objective and Scope of the Project
**Objective:** 
The primary objective of this project is to develop "Bhojan," a responsive and interactive food subscription platform that connects users with authentic regional Indian meals. The project aims to provide a dynamic meal planning flow where users can build their own weekly meal schedules, seamlessly transition to subscription plan selection, and submit real-time feedback. Additionally, the project aims to implement an analytics dashboard that leverages data science to track meal trends, user sentiment, and operational metrics.

**Scope:**
The scope of this project encompasses the frontend and backend development of the Bhojan application. 
- **Frontend:** Developed using Next.js and React, featuring a responsive UI, dynamic search/filtering for cuisines, a dynamic weekly meal planner, and an interactive analytics dashboard using Recharts.
- **Backend:** Powered by Next.js serverless functions and Prisma ORM for robust database management.
- **Data Analytics:** Implementation of a real-time feedback loop where customer reviews are stored and dynamically analyzed for sentiment and issue frequency.
- **Limitations:** The current scope focuses on the software platform and data analytics. Physical logistics of food preparation and delivery are simulated for the purpose of this project.

## Chapter 2 - Background
The food service industry has traditionally been dominated by on-demand delivery models which cater to occasional dining rather than daily sustenance. However, there is a growing demographic of individuals—such as students and working professionals living away from home—who require consistent, affordable, and authentic home-style regional meals. This recurring need has paved the way for subscription-based meal platforms. Concurrently, the technological landscape has evolved, with frameworks like Next.js enabling highly performant, dynamic web applications, and tools like Prisma and Recharts allowing for seamless data management and visualization. This project lies at the intersection of these culinary demands and modern technological capabilities, aiming to provide a data-driven solution for regional Indian meal subscriptions.

## 3. Literature Review / Theoretical Background
The evolution of food delivery platforms has shifted from simple directory listings to complex, algorithm-driven subscription models. Traditional platforms like UberEats or Zomato focus on on-demand delivery from various restaurants. In contrast, subscription-based models (e.g., HelloFresh, Blue Apron) focus on recurring deliveries of meal kits or pre-cooked meals. 
- **Modern Web Architecture:** The shift towards server-side rendering (SSR) and static site generation (SSG) using frameworks like Next.js has vastly improved the performance and SEO of web applications compared to traditional Single Page Applications (SPAs).
- **Data-Driven Decision Making:** The integration of real-time analytics in e-commerce allows for immediate course correction. Sentiment analysis of user reviews provides qualitative insights converted into quantitative metrics.
- **Regional Indian Cuisine:** The complexity and diversity of Indian regional cuisines (e.g., Gujarati Thali, South Indian Meals, Punjabi cuisine) require sophisticated filtering and categorization mechanisms not typically found in generic food delivery apps.

## 4. Problem Definition
Currently, individuals living away from their home regions struggle to find affordable, authentic, and high-quality regional Indian meals on a consistent basis. On-demand delivery apps are often too expensive for daily use, and existing meal subscription services lack the granularity to offer authentic, customizable regional thalis. Furthermore, food service providers often lack the analytical tools to understand shifting consumer preferences and to measure user satisfaction in real-time. 

**Problem Statement:** To design and implement a scalable, user-centric food subscription platform that offers dynamic, customizable regional Indian meal planning, coupled with a robust analytics engine to drive data-informed menu optimization and customer satisfaction improvements.

## 5. System Analysis and Design
### ER Diagram (ERD)
The database structure (managed via Prisma) consists of several interconnected entities:
- **User:** `id`, `name`, `email`, `passwordHash`, `subscriptionStatus`, `createdAt`
- **Meal:** `id`, `name`, `region` (e.g., North, South, West, East), `type` (Veg/Non-Veg), `price`, `description`, `nutritionalInfo`
- **SubscriptionPlan:** `id`, `name`, `durationInDays`, `price`, `mealsPerDay`
- **UserSchedule:** `id`, `userId`, `date`, `mealId`, `deliveryStatus`
- **Review/Feedback:** `id`, `userId`, `mealId`, `rating`, `comment`, `sentimentScore`, `createdAt`

*(Note: In the final printed thesis, insert a graphical ER Diagram here illustrating the one-to-many relationships between Users, Subscriptions, Schedules, and Reviews).*

### Data Flow Diagram (DFD)
- **Level 0 DFD (Context Diagram):** The User interacts with the Bhojan System to input meal preferences, select subscription plans, and submit reviews. The Administrator interacts with the Bhojan System to manage menus and view the analytics dashboard.
- **Level 1 DFD:**
  1. **User Authentication:** Validates user credentials and generates session tokens.
  2. **Meal Planning Module:** Processes search/filter queries, retrieves meal data, and updates the user's weekly schedule.
  3. **Subscription Processing:** Handles plan selection, price calculation (including any dynamic discounts), and updates the user's subscription status.
  4. **Analytics Engine:** Ingests reviews, calculates sentiment and issue frequency, aggregates meal popularity, and serves data to the admin dashboard.

## 6. Methodology
### Algorithm / Model Used
- **Dynamic Search & Filtering Algorithm:** Implemented on the frontend/backend to rapidly filter meals based on complex parameters (Region, Dietary Restriction, Spice Level, Caloric range).
- **Sentiment Analysis Logic:** A backend algorithm that processes the text of user reviews, matching keywords against a predefined lexicon to calculate an aggregated positive, negative, or neutral sentiment score.
- **Trend Prediction Model:** A rudimentary predictive model that analyzes historical order frequencies and recent review scores to forecast the popularity of specific regional dishes for the upcoming week.

### Hardware & Software Requirements
**Software Requirements:**
- **Frontend:** HTML5, CSS3, JavaScript (ES6+), React.js, Next.js, Tailwind CSS (or standard CSS), Recharts.
- **Backend:** Node.js, Next.js API Routes.
- **Database:** PostgreSQL or MySQL (managed via Prisma ORM).
- **Version Control & Execution:** Git, Node Package Manager (npm).

**Hardware Requirements (Development Environment):**
- Processor: Intel Core i5 or equivalent (Minimum).
- RAM: 8GB (Minimum), 16GB (Recommended).
- Storage: 256GB SSD.

## 7. Implementation
### Process Involved
The implementation followed an Agile methodology, broken down into iterative sprints:
1. **Foundation:** Setup of the Next.js environment, Prisma schema definition, and database connection.
2. **Core Features:** Development of the regional Indian Thali components, dynamic meal planner interface, and state management for user selections.
3. **Checkout Flow:** Implementation of the subscription plan selection, integrating cost reduction logic, and finalizing the user schedule in the database.
4. **Analytics Integration:** Building the data science module. Creating Next.js API routes to process Prisma records and utilizing Recharts to render the real-time analytics dashboard on the frontend.
5. **Feedback Loop:** Implementing the user review form and the backend logic to dynamically update the analytics dashboard based on fresh data.

### Input and Output Screen Design
- **Home/Landing Page:** Showcases high-quality imagery of Indian thalis, value propositions, and dynamic highlights driven by the analytics engine.
- **Meal Planner Screen (Input):** An interactive weekly calendar grid. Users drag-and-drop or select meals from a side-panel filtered by regional cuisine.
- **Subscription Screen (Input):** Display of available plans (Weekly, Monthly) with dynamically calculated prices based on the selected meal schedule.
- **Dashboard Screen (Output):** Admin view featuring Line Charts (Meal Trends), Bar Charts (Popularity Predictions), and Pie Charts (Sentiment Analysis), built using Recharts.

## 8. Testing and Validation
### Testing Methodology
- **Unit Testing:** Individual components (e.g., the Thali component, the price calculation function) were tested for expected rendering and output logic.
- **Integration Testing:** Ensuring the Next.js API routes correctly read and write to the Prisma database, particularly verifying that submitting a review accurately updates the analytics payload.
- **User Acceptance Testing (UAT):** Simulating real user flows—from account creation, to building a week's meal plan, to subscribing, and leaving feedback.
- **Performance Testing:** Monitoring the load times of the analytics dashboard to ensure the database queries for sentiment calculation remain performant under load.

### Test Reports
*(Note: In the final document, include tables detailing specific test cases, expected outcomes, actual outcomes, and pass/fail status. Example: Test Case #01 - Verify Weekly Plan Discount calculation -> Expected: 10% off -> Actual: 10% off -> Status: Pass).*

## 9. System Maintenance and Evaluation
System maintenance for Bhojan involves:
- **Database Migration:** Utilizing Prisma migrations to handle any future changes to the database schema safely.
- **Dependency Updates:** Regular `npm audit` and package updates to ensure the Next.js, React, and Prisma libraries are secure and performant.
- **Evaluation:** Continuous monitoring of the application's performance using standard web vitals. The analytics dashboard itself serves as a tool for evaluating the business logic and user satisfaction.

## 10. Cost and Benefit Analysis
**Costs:**
- Server hosting and database hosting (e.g., Vercel, AWS, or Supabase).
- Development time and resources.
- Domain name and SSL certificate.

**Benefits:**
- **Tangible:** Direct revenue from subscriptions, automated order management reducing administrative overhead.
- **Intangible:** Enhanced customer satisfaction through personalized meal planning, data-driven insights leading to reduced food waste, and improved brand loyalty through the offering of authentic regional cuisines.

## 11. User / Operational Manual
### Security Aspects
- User passwords are cryptographically hashed before being stored in the database.
- Next.js API routes are protected against unauthorized access; admin endpoints require specific authorization tokens.
- SQL injection prevention is inherently handled by the Prisma ORM.

### Backup
- The database hosting provider manages automated daily backups of the Prisma schema and all records, ensuring data recovery in case of catastrophic failure.

### Access Control
- **Customer Role:** Can view menus, manage their own schedule, purchase subscriptions, and submit reviews.
- **Admin Role:** Can view the real-time analytics dashboard, update meal offerings, and manage user accounts.

## 12. Conclusion
The "Bhojan" platform successfully addresses the gap in the market for a highly customizable, authentic regional Indian meal subscription service. By leveraging modern web technologies like Next.js and Prisma, the system delivers a fast, responsive user experience. The integration of a dynamic meal planner empowers users, while the real-time analytics and data science dashboard provides critical operational intelligence. The project demonstrates the powerful intersection of modern full-stack web development and applied data analytics in the food service industry.

## 13. Future Scope
While the current iteration of Bhojan is robust, future enhancements could include:
- **Machine Learning Integration:** Upgrading the rudimentary trend prediction model to a fully fledged Machine Learning model (e.g., using Python/TensorFlow) for highly accurate demand forecasting and personalized meal recommendations.
- **Mobile Application:** Developing a cross-platform mobile application using React Native to capture the mobile market segment.
- **Logistics Tracking:** Integrating third-party delivery APIs (like Google Maps API) for real-time order tracking.
- **Nutritional API Integration:** Connecting to external databases to automatically calculate and display hyper-accurate macronutrient profiles for custom thali combinations.

## 14. References
1. Next.js Documentation. Vercel. https://nextjs.org/docs
2. React Documentation. Meta. https://react.dev/
3. Prisma ORM Documentation. Prisma. https://www.prisma.io/docs
4. Recharts: A composable charting library built on React components. https://recharts.org/
5. Tailwind CSS Documentation. Tailwind Labs. https://tailwindcss.com/docs
6. IMARC Group (2024). "India Online Food Delivery Market: Industry Trends, Share, Size, Growth, Opportunity and Forecast 2024-2032." https://www.imarcgroup.com/india-online-food-delivery-market
7. Liu, B. (2020). "Sentiment Analysis: Mining Opinions, Sentiments, and Emotions." Cambridge University Press.
8. Trattner, C., & Elsweiler, D. (2017). "Food Recommender Systems: Important Determinants, State of the Art, and Mobile Applications." arXiv:1711.02760.
9. RedSeer Strategy Consultants. "The Rise of Specialized Food Subscriptions and Regional Cuisines in India's FoodTech Sector."
10. Martin, R. C. (2017). "Clean Architecture: A Craftsman's Guide to Software Structure and Design." Prentice Hall.
11. Pressman, R. S., & Maxim, B. R. (2014). "Software Engineering: A Practitioner's Approach." McGraw-Hill Education.
12. Tufte, E. R. (2001). "The Visual Display of Quantitative Information." Graphics Press.

## 15. Appendix
### Code Sheets / Printouts
*(Note for User: In this section, you should copy and paste critical snippets of your source code. Recommended files to include:)*
1. `src/app/page.tsx` (Main landing page structure)
2. `schema.prisma` (Database design)
3. The API route for fetching analytics (e.g., `src/app/api/analytics/route.ts`)
4. The Dynamic Meal Planner component (e.g., `src/components/MealPlanner.tsx`)
5. The Analytics Dashboard component utilizing Recharts.
