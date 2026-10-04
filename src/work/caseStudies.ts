// Hilton
import hilton1 from '@/assets/workpics/hilton1.png'
import hiltongem2 from '@/assets/workpics/hiltongem2.png'
import hiltoncollage from '@/assets/workpics/hiltoncollage.png'
import hiltonchatbot from '@/assets/workpics/hiltonchatbot.png'
import hiltonquestions from '@/assets/workpics/hiltonquestions.png'

// Verizon
import verizon1 from '@/assets/workpics/verizon1.png'
import verizon2 from '@/assets/workpics/verizon2.png'
import verizon3 from '@/assets/workpics/verizon3.png'

// Nuvve
import nouvee1 from '@/assets/workpics/nouvee1.png'
import nouvee2 from '@/assets/workpics/nouvee2.png'
import nouvee3 from '@/assets/workpics/nouvee3.png'
import nouvee4 from '@/assets/workpics/nouvee4.png'
import nouvee5 from '@/assets/workpics/nouvee5.png'
import nouvee6 from '@/assets/workpics/nouvee6.png'
import nouvee7 from '@/assets/workpics/nouvee7.png'
import nouvee8 from '@/assets/workpics/nouvee8.png'
import nouvee9 from '@/assets/workpics/nouvee9.png'

// Gifting Registry
import gifting1 from '@/assets/workpics/gifting1.png'
import gifting2 from '@/assets/workpics/gifting2.png'
import gifting3 from '@/assets/workpics/gifting3.png'
import gifting4 from '@/assets/workpics/gifting4.png'
import gifting5 from '@/assets/workpics/gifting5.png'
import gifting6 from '@/assets/workpics/gifting6.png'

// Salon
import salon1 from '@/assets/workpics/salon1.png'
import salon2 from '@/assets/workpics/salon2.png'
import salon3 from '@/assets/workpics/salon3.png'
import salon4 from '@/assets/workpics/salon4.png'
import salon5 from '@/assets/workpics/salon5.png'
import salon6 from '@/assets/workpics/salon6.png'

// Gurukool
import gurukool1 from '@/assets/workpics/gurukool1.png'
import gurukool2 from '@/assets/workpics/gurukool2.png'
import gurukool3 from '@/assets/workpics/gurukool3.png'
import gurukool4 from '@/assets/workpics/gurukool4.png'
import gurukool5 from '@/assets/workpics/gurukool5.png'
import gurukool6 from '@/assets/workpics/gurukool6.png'
import gurukool7 from '@/assets/workpics/gurukool7.png'
import gurukool8 from '@/assets/workpics/gurukool8.png'
import gurukool9 from '@/assets/workpics/gurukool9.png'

// Namma Bus
import nammabus1 from '@/assets/workpics/nammabus1.png'
import nammabus2 from '@/assets/workpics/nammabus2.png'
import nammabus3 from '@/assets/workpics/nammabus3.png'
import nammabus4 from '@/assets/workpics/nammabus4.png'
import nammabus5 from '@/assets/workpics/nammabus5.png'
import nammabus6 from '@/assets/workpics/nammabus6.png'

// Park Here
import parkhere1 from '@/assets/workpics/parkhere1.png'
import parkhere2 from '@/assets/workpics/parkhere2.png'
import parkhere3 from '@/assets/workpics/parkhere3.png'
import parkhere4 from '@/assets/workpics/parkhere4.png'
import parkhere5 from '@/assets/workpics/parkhere5.png'
import parkhere6 from '@/assets/workpics/parkhere6.png'

export type CaseStudySection = {
  heading: string
  body: string
  image?: boolean | string // true = placeholder, string = real image path
}

export type CaseStudy = {
  id: number
  slug: string
  title: string
  category: string
  year: string
  tagline: string
  description: string
  overview: string
  role: string
  duration: string
  tools: string[]
  heroImage?: string // first image in the case study gallery
  moreImages?: string[] // extra screens shown at the end of the gallery
  sections: CaseStudySection[]
}

export const caseStudies: CaseStudy[] = [
  {
    id: 1,
    slug: 'hilton-gem-platform',
    title: 'Hilton Worldwide - GEM Platform',
    category: 'Enterprise UX',
    year: '2019',
    tagline: 'Reducing friction for support agents on a legacy enterprise tool.',
    description:
        "Redesigned Hilton's internal GEM platform - the tool customer care agents rely on every day - to cut onboarding time and reduce friction in daily workflows, while working within Hilton's Salesforce Lightning system in a fast-paced Agile environment.",
    overview: `The GEM platform sat at the heart of Hilton's customer care operations - a legacy internal tool used daily by support agents across the globe. Seasoned agents had adapted to its limitations over time, but the platform was unintuitive, hard to navigate, and made onboarding new team members a real challenge.

I worked within Hilton's Salesforce Lightning system, playing a key role in sprint planning and execution as part of an Agile team. As a major contributor across sprint-based projects, I collaborated closely with cross-functional teams to keep delivery aligned with business objectives, in a fast-paced, iterative environment where timely, high-quality results mattered.

Note: Due to the proprietary nature of GEM and its role as an internal Hilton tool, I'm unable to share specific screens or detailed visuals here - I'd be happy to walk through the process, challenges, and solutions in a one-on-one conversation. In the meantime, I've included other design work I contributed to on Hilton's public-facing websites below, which reflects the same approach to UX and cross-functional collaboration.`,
    role: 'UX Architect',
    duration: 'Multi-year engagement',
    tools: ['Salesforce Lightning', 'Figma', 'Sketch', 'Agile'],
    heroImage: hiltongem2,
    sections: [
      {
        heading: 'Work Process',
        body: `The challenge was reimagining GEM to serve a modern, diverse workforce - one that needed speed, clarity, flexibility, and a seamless experience whether agents worked from a global support center or remotely.

Our goal was to transform GEM into a user-first, scalable solution that made Hilton's support processes smoother and more accessible, without disrupting the workflows agents already relied on. We focused on a modern, intuitive UI that required minimal training, streamlined workflows for both experienced and newly onboarded agents, and accessibility and consistency across devices and geographies. This was about more than upgrading software - it was about empowering agents to deliver world-class service with confidence.`,
        image: hilton1,
      },
      {
        heading: 'Approach',
        body: `To validate our work, we moved beyond design reviews and took prototypes directly into the field, shadowing agents as they used early versions of the new platform in real-world scenarios. This hands-on approach let us observe how agents naturally interacted with the updated interface, identify pain points and areas that needed clarity, and provide immediate, contextual guidance while gathering real-time feedback.

Spending time with agents gave us a deeper understanding of their routines, expectations, and unspoken needs - what functionality they prioritized, and where they hesitated or struggled. That feedback loop let us refine UI elements for clarity, reorder tasks to match their mental models, and add micro-interactions and cues that made the tool easier to use.`,
        image: hiltoncollage,
      },
      {
        heading: 'Outcome',
        body: `This iterative process improved adoption of the new system and built a stronger sense of trust and collaboration between the design team and the agents we were building for. The final product was more intuitive, more accessible, and genuinely tailored to the realities of Hilton's customer care operations.`,
      },
    ],
  },
  {
    id: 2,
    slug: 'hilton-support-email',
    title: 'Hilton Worldwide - Customer Support Pages & Email',
    category: 'Product Design',
    year: '2024',
    tagline: 'Rebuilding Hilton\u2019s public support experience around real user behavior.',
    description:
        "Used search data and heatmapping to rebuild Hilton's public-facing support pages, and designed a post-call email survey that fed real-time feedback straight into the customer support workflow.",
    overview: `Through in-depth user research and behavioral analysis, we set out to understand what truly matters to Hilton's public-facing audience. This meant analyzing search data to uncover what users were looking for, who they were, when they engaged, and - most importantly - why they came to the site in the first place.

We ran heatmapping studies on the legacy website to observe interaction patterns, identify content blind spots, and highlight areas of friction or disengagement. These insights let us see both what users struggled to find and what they instinctively gravitated toward.

Armed with that data, we restructured the content architecture and redesigned the interface to prioritize high-demand information in a more accessible, intuitive format - creating a digital experience that was cleaner and genuinely aligned with real user needs and behaviors.`,
    role: 'Product Designer',
    duration: '6 months',
    tools: ['Figma', 'Principle', 'Notion', 'UserTesting'],
    heroImage: hiltonquestions,
    sections: [
      {
        heading: 'Post-Call Email Survey',
        body: `Alongside the core page redesign, I took the initiative to design and implement a post-call survey, delivered by email to customers immediately after their interaction with the support team. This survey was strategically integrated with a third-party survey platform, letting us gather real-time feedback on the customer experience.

By linking survey results directly to the platform, we were able to analyze data seamlessly and gain actionable insight into user satisfaction and service quality. This didn't just refine the support process - it made every call a chance for continuous improvement.`,
        image: hiltonchatbot,
      },
      {
        heading: 'Outcome',
        body: `\u2022 Reduced call time by at least 35%, enabling agents to assist more customers in less time
\u2022 Streamlined workflows, significantly cutting down manual note-taking and simplifying daily tasks
\u2022 Enhanced ease of use, improving agent efficiency and reducing everyday friction
\u2022 Agents found the revamped platform noticeably more intuitive and user-friendly
\u2022 New features integrated seamlessly, without disrupting existing workflows`,
      },
      {
        heading: 'Highlight',
        body: `One of the most significant highlights of this project was the comparison feature redesign. By simplifying it and making it highly intuitive, we reduced agents' workload on that task by nearly 95% - a change that also drove a 28% increase in usage of the feature, showing just how much a focused UX fix can move the needle on both efficiency and adoption.`,
        image: true,
      },
    ],
  },
  {
    id: 3,
    slug: 'verizon-sase',
    title: 'Verizon - SASE SHyN & CAMP (Unmanaged)',
    category: 'UX Research & Design',
    year: '',
    tagline: 'Designing enterprise network tooling for a highly technical audience.',
    description:
        "Designed two connected enterprise products for Verizon's business customers - a network management platform and a cloud-native security service - learning networking fundamentals from scratch along the way.",
    overview: `Verizon, a leading global provider of telecommunications and network solutions, serves a wide range of enterprise clients, helping organizations manage complex networks and secure modern applications. On the business side, Verizon focuses on delivering scalable, reliable, and secure digital solutions that improve operational efficiency and customer experience.

The company developed two key solutions for enterprise customers. The Enterprise Network Management App is a centralized platform for large organizations to monitor, manage, and optimize their network systems, providing real-time insights, device management, and tools to quickly identify and resolve issues. Unmanaged Services is a cloud-native SaaS platform that simplifies deploying, securing, and managing distributed applications across data centers, public clouds, and edge locations - consolidating load balancing, WAF, bot mitigation, API security, and DDoS protection into a single, centrally managed solution.

Together, these solutions support Verizon's enterprise clients by enhancing network visibility, operational efficiency, and application security, in line with Verizon's goal of delivering high-value, scalable technology.`,
    role: 'UX Designer',
    duration: '',
    tools: ['Figma', 'Dovetail', 'Optimal Workshop', 'Lookback'],
    heroImage: verizon1,
    sections: [
      {
        heading: 'The Challenge',
        body: `This was my first time designing for network management systems, and the domain felt completely new - initially like "Greek and Latin." I had to quickly learn networking basics, including how enterprises use networks daily, which required guidance from my manager, reading books like Networking for Dummies, and taking online courses.

Beyond the learning curve, I had to identify the core users - enterprise IT teams and network admins - and understand their workflows and priorities despite the technical complexity. The app was built for highly technical users, so designing an intuitive experience while respecting advanced requirements was genuinely difficult, and bridging the gap between complex network operations and a clear, usable interface required careful research, iteration, and validation, all while keeping the design aligned with Verizon's business goals.`,
        image: verizon2,
      },
      {
        heading: 'Note',
        body: `Due to NDA and confidentiality constraints, I'm unable to showcase detailed case study information, final designs, or high-fidelity screens from this project. To give a sense of my approach, I've included a curated selection of early-stage sketches and low-fidelity wireframes - artifacts that highlight my problem-solving process, ideation, and the foundational thinking behind the overall experience.`,
        image: verizon3,
      },
    ],
  },
  {
    id: 4,
    slug: 'nuvve-fleet',
    title: 'Nuvve Corp - FleetBox & Fleet Manager',
    category: 'Visual Design',
    year: '',
    tagline: 'User-friendly tools for EV fleet operators and drivers.',
    description:
        "Designed a mobile driver app and a desktop/iPad fleet management platform to help EV fleet operators and drivers monitor, manage, and optimize vehicle-grid energy operations at scale.",
    overview: `The Nuvve suite of applications was designed to support efficient and sustainable fleet energy management for commercial vehicles, focused on creating user-friendly digital tools for both fleet operators and drivers to monitor, manage, and optimize electric vehicle (EV) operations.

FleetBox is a mobile app built for drivers as their personal vehicle companion, letting them track assigned vehicles, view charging schedules, monitor battery levels, and stay informed about routes and charging station updates - simplifying day-to-day vehicle management and coordination. Fleet Manager, a desktop and iPad application, is a comprehensive platform for fleet operators and administrators overseeing large-scale EV fleets, with tools for monitoring vehicle performance, scheduling charging sessions, analyzing energy consumption, and managing costs across responsive, real-time interfaces.

Together, these applications aim to make EV fleet management more intuitive, efficient, and sustainable, aligning with Nuvve's mission to accelerate clean energy adoption through intelligent vehicle-grid integration.`,
    role: 'UX/Visual Designer',
    duration: '',
    tools: ['Illustrator', 'Figma', 'After Effects', 'InDesign'],
    heroImage: nouvee1,
    moreImages: [nouvee5, nouvee6, nouvee7, nouvee8, nouvee9],
    sections: [
      {
        heading: 'The Challenge',
        body: `Working in the EV and fleet energy management space was a new experience, requiring a quick grasp of technical concepts like charging infrastructure, vehicle-grid integration, and fleet operations. Designing for two distinct user types - fleet managers and drivers - meant balancing functionality with simplicity, since each group had very different goals, workflows, and technical comfort levels.

Translating real-time energy, charging, and fleet data into clear, actionable visuals demanded careful information hierarchy and a lot of iterative testing, while keeping the experience seamless across mobile, tablet, and desktop platforms. Direct access to drivers and operators during research was limited by scheduling and operational constraints, so I relied on proxy insights and iterative validation - all while designing for fleets of varying sizes and vehicle types.`,
        image: nouvee2,
      },
      {
        heading: 'Design Process',
        body: `For FleetBox, I worked closely with the CX Director to gather user data and understand real-world needs, conducting field studies and driver interviews to observe workflows and uncover pain points. I started with extensive sketches and low-fidelity wireframes, iterating rapidly across multiple solutions, and maintained daily discussions with the CX Director and an offshore developer to keep implementation accurate. Key contributions included redesigning the onboarding screens for a smoother first impression, optimizing navigation to reduce friction, sharpening the visual design with new interactive features, and adding dark mode across mobile and desktop.

For Fleet Manager, I started from scratch - collaborating with CX Directors to understand truck and bus driver needs, then designing a high-level dashboard giving managers quick access to fleet counts, battery levels, charging status, and vehicle-to-grid contributions. I built visual scheduling tools, including a calendar view, along with features to calculate travel distance based on battery levels and plan trips around energy and cost efficiency. Throughout, I worked with offshore developers and reviewed regularly with Tech and CX Directors to align on functionality and usability, with a focus on clear visual hierarchy, intuitive iconography, and accessible, responsive design.`,
        image: nouvee3,
      },
      {
        heading: 'Learnings & Outcomes',
        body: `Working on the Nuvve projects gave me valuable exposure to designing within a highly technical, sustainability-focused domain - learning how to translate complex EV and energy management concepts into interfaces usable by both technical and non-technical audiences. Collaborating closely with cross-functional teams reinforced how much domain research, clear communication, and iterative validation matter when tackling specialized industries.

Through continuous testing and refinement, the designs struck a balance between functionality and simplicity, letting fleet managers efficiently oversee operations while drivers could easily access essential information on the go. While no app-specific metrics were publicly disclosed, broader business indicators show meaningful growth - Nuvve increased its managed capacity by roughly 39% to 24.2 MW in 2023, and later introduced AI features into FleetBox to further boost efficiency and cost savings, part of a broader shift toward data-driven, scalable fleet-management tools that my design work helped support.`,
      },
      {
        heading: 'Note',
        body: `Due to the proprietary nature of the FleetBox and Fleet Manager platforms, I'm unable to share specific screens or detailed visuals from these apps. In the meantime, I've included preliminary sketches and conceptual diagrams used during internal discussions, which reflect my approach to user experience, iterative design, and cross-functional collaboration.`,
        image: nouvee4,
      },
    ],
  },
  {
    id: 5,
    slug: 'gifting-registry-app',
    title: 'Gifting Registry App',
    category: 'Product Design',
    year: '',
    tagline: 'Introducing gift registries to a market where asking for gifts felt taboo.',
    description:
        "Designed an end-to-end gifting and registry app for the Indian market, navigating cultural norms around asking for gifts while building a platform for registries, group contributions, and direct-send gifting.",
    overview: `This gifting app reimagines how people give and receive - whether users are planning a celebration, exploring gift ideas, or simply browsing for inspiration. With custom gift registries, users can create, personalize, and manage wish lists, add items from a wide range of products, browse public registries for inspiration, or contribute directly to someone's dream gift through group contributions.

The app goes beyond traditional gifting: even without a registry, users can send a gift directly to someone's doorstep with a personalized message. Integrated with ecommerce platforms, it also doubles as a smart shopping portal, letting people shop across categories, save favorites, and check out seamlessly - whether gifting alone or with a group.

Note: This was a freelance project, so my role was focused on designing the user experience and delivering final design assets - I wasn't involved in implementation or post-launch phases, so I don't have visibility into further outcomes.`,
    role: 'UX Designer (Freelance)',
    duration: '',
    tools: ['Figma', 'User Research', 'Card Sorting'],
    heroImage: gifting1,
    moreImages: [gifting4, gifting5, gifting6],
    sections: [
      {
        heading: 'The Challenge',
        body: `When I first began working on this app, gift registries were still a fairly new concept in India. The idea of expressing what you'd like to receive clashed with deep-rooted cultural norms, where even subtly asking for gifts was often seen as inappropriate - something that wasn't supposed to be spoken out loud. Navigating that cultural nuance became one of the most challenging, yet enlightening, parts of building the platform. It wasn't just about creating a product - it was about gently shifting a mindset while still honoring tradition.`,
        image: gifting2,
      },
      {
        heading: 'Approach',
        body: `Faced with those cultural challenges, I looked beyond India for insight - studying case studies and immersing myself in how registry platforms functioned in other countries, downloading and dissecting global apps for their flows and value propositions. Conversations with friends across different cultures offered perspectives no textbook could. Established platforms like Target and Amazon became silent mentors, offering a roadmap not just for functionality but for understanding human behavior around gifting.

The real weight of this project was in tailoring it specifically for the Indian audience. Introducing a new concept isn't just about building a product - it's about creating a shift in perception. Getting users to not just try the experience, but to trust it and make it part of their lives, was the real challenge, and where the heart of this work lived.`,
        image: gifting3,
      },
      {
        heading: 'Outcome',
        body: `I conducted detailed user research through card-sorting exercises and one-on-one conversations to gather honest feedback on usability and emotional response. 73% of participants responded positively to the concept, with many saying they'd be happy to use a registry feature for its practicality. Users noted it would eliminate the pressure of guessing what to gift, help avoid repeated or generic gifts, and save money and effort since gifts would be genuinely wanted.

The feedback confirmed that the registry wasn't just a modern feature - it was a quiet solution to a common problem, blending tradition with smart, practical innovation.`,
      },
    ],
  },
  {
    id: 6,
    slug: 'salon-app',
    title: 'Salon App - Beauty & Wellness Booking Platform',
    category: 'Product Design',
    year: '',
    tagline: 'A one-stop booking experience for salon and wellness services.',
    description:
        "Designed a comprehensive booking platform that let customers browse, compare, and book beauty and wellness services in one place, launching into a market with very few dedicated salon-booking apps.",
    overview: `The Salon App is a comprehensive digital platform designed to simplify and enhance the salon experience. It lets customers easily browse, select, and book a wide range of beauty and wellness services - from haircuts and hair care to skin and body treatments - all in one place.

Users can create personalized profiles to manage preferences, explore different stylists and service options, and view detailed treatment descriptions. The app's intuitive interface makes it easy to compare styles, check availability, and book with preferred professionals, while monthly updates and personalized recommendations keep users informed about promotions, new services, and stylist availability. Designed with both functionality and aesthetics in mind, the goal was a seamless, visually appealing experience bridging clients and salon services.`,
    role: 'UX Designer (Freelance)',
    duration: '',
    tools: ['Figma', 'Surveys', 'Usability Testing'],
    heroImage: salon1,
    moreImages: [salon4, salon5, salon6],
    sections: [
      {
        heading: 'The Challenge',
        body: `Several key constraints shaped the design process. We had limited access to franchise salons, making it difficult to conduct in-depth case studies, so we gathered insight from smaller local salons and online sources instead. Collecting user data was also tricky, since many participants were hesitant to share personal details - we adapted with anonymous surveys and casual interviews.

The client brief was vague, offering little direction on goals or priorities, which made defining scope difficult until regular discussions and feedback sessions helped clarify expectations. Getting diverse user feedback took extra effort due to availability issues, which meant leaning on iterative testing and multiple rounds of design refinement.`,
        image: salon2,
      },
      {
        heading: 'Approach',
        body: `I adopted a flexible, iterative approach centered on understanding users, defining clarity, and refining through feedback. The process began with secondary research and competitor analysis to fill gaps left by limited salon access, drawing on online reviews, local salon visits, and beauty service forums to build an initial picture of user expectations.

To work around privacy concerns, I ran anonymous surveys and informal interviews focused on behavior patterns and booking preferences rather than personal details, which encouraged more honest feedback. Given the unclear brief, I facilitated frequent check-ins to refine scope and align on direction, then moved through low- to mid-fidelity wireframes, gathering feedback from test users and continuously refining the interface and flow.`,
        image: salon3,
      },
      {
        heading: 'Outcome',
        body: `According to the development team, the Salon App achieved strong early traction during its initial rollout, standing out as one of the very few dedicated salon-booking apps available in the market at the time. Based on data shared by the developers, around 8.3% of local salons in the pilot region adopted the app within the first six months, roughly 80% of users returned for a second booking within three months, and the app captured about 1.7% of the regional salon-service app market in its first year.

I personally didn't have direct access to these analytics, as they were managed by the technical team, but the figures reflect a promising early entrant in a growing digital salon services market.`,
      },
    ],
  },
  {
    id: 7,
    slug: 'gurukool-learning-app',
    title: 'Gurukool - Interactive Gaming & Learning',
    category: 'EdTech UX',
    year: '',
    tagline: 'Turning studying into a game-based experience for K-10 students.',
    description:
        "Designed an iPad-first educational platform that turns studying into a game-based experience for elementary and middle school students, while balancing the needs of students, parents, teachers, and investors.",
    overview: `Gurukool is an iPad-first educational platform designed for students up to 10th grade, with a primary focus on elementary and middle school learners. The goal was to transform traditional studying into an engaging, game-based experience, where students could connect with classmates, take quizzes, track scores, and foster healthy competition through leaderboards.

The product was also positioned to ease parental concerns around screen time by reframing it as a productive, skill-building activity. In parallel, the longer-term vision was to integrate the app into school ecosystems as a supplementary learning tool aligned with academic curricula.`,
    role: 'UX Designer (Freelance)',
    duration: '',
    tools: ['Figma', 'User Research', 'Wireframing'],
    heroImage: gurukool1,
    moreImages: [gurukool4, gurukool5, gurukool6, gurukool7, gurukool8, gurukool9],
    sections: [
      {
        heading: 'The Challenge',
        body: `Designing for a young and diverse user group brought several unique challenges: balancing the needs of students (end users), parents (decision-makers), and teachers (curriculum stakeholders); creating an experience that resonates across a wide age range, from early learners to middle schoolers; and working with few comparable products to benchmark against, which meant defining patterns from first principles.

On top of that, I had to keep a group of 8 investors aligned with visibility into every design decision, while ensuring the experience stayed genuinely relevant to real school curricula rather than just being "fun."`,
        image: gurukool2,
      },
      {
        heading: 'Approach',
        body: `My role as a freelance UX Designer involved leading the end-to-end process. I started with research-driven groundwork - extensive research with students, parents, and teachers to understand learning behaviors, motivations, and expectations, with teacher input especially critical for aligning features with syllabus requirements.

From there I defined key user journeys balancing engagement (gamification, competition) with educational outcomes (quizzes, progress tracking), then moved through an iterative design process - starting with low-fidelity wireframes to establish structure before progressively refining into detailed designs. I presented weekly updates to investors to keep everyone aligned, and post-design, we engaged directly with schools, pitching the concept to teachers and principals to explore adoption.`,
        image: gurukool3,
      },
      {
        heading: 'Outcome',
        body: `The project delivered a comprehensive UX design system and product experience tailored for young learners, creating a gamified learning environment that balanced fun, competition, and educational value. It established a strong foundation for potential school integration and curriculum alignment.

Beyond the deliverables, the work gave me deep insight into designing for children, parents, and educators simultaneously, and strengthened my ability to communicate design decisions to diverse stakeholders, including investors and academic institutions.

Note: As this was a freelance engagement, visibility into post-design development and launch outcomes was limited.`,
      },
    ],
  },
  {
    id: 8,
    slug: 'namma-bus-tracking-app',
    title: 'Namma Bus - Bus Tracking App',
    category: 'Public Transit UX',
    year: '',
    tagline: 'Making public transit reliable enough to compete with private vehicles.',
    description:
        "Designed a real-time bus tracking concept for Bangalore's public transit system, researching across corporate professionals and daily wage workers to make commuting more reliable and shift people away from private vehicles.",
    overview: `Namma Bus was a government-initiated concept aimed at improving daily public transportation in Bangalore. The app focused on making bus commuting more reliable, efficient, and appealing - encouraging a shift from private vehicles to public transport.

The core idea was real-time bus tracking, helping users plan journeys, reduce wait times, and get to work on schedule. Beyond convenience, the initiative supported broader goals like reducing traffic congestion, fuel consumption, and environmental impact, in service of a more sustainable urban lifestyle.`,
    role: 'UX Designer (Freelance)',
    duration: '',
    tools: ['Figma', 'Field Research', 'Personas'],
    heroImage: nammabus1,
    moreImages: [nammabus4, nammabus5, nammabus6],
    sections: [
      {
        heading: 'The Challenge',
        body: `This project involved complex, real-world constraints and a highly diverse user base - from encouraging behavior change away from private vehicles, to designing for a wide spectrum of users spanning corporate professionals to daily wage workers. Building trust and confidence in real-time tracking accuracy was essential, as was introducing concepts like digital ticketing to users unfamiliar with digital payments.

The project also had to address existing pain points like unpredictability and overcrowding in current bus systems, all while staying sensitive to the varying mindsets, habits, and access to technology across such a wide range of user groups.`,
        image: nammabus2,
      },
      {
        heading: 'Approach',
        body: `As the lead UX designer, I focused heavily on real-world user behavior, conducting in-depth interviews across a wide demographic - from corporate employees in leadership roles to daily wage workers. This surfaced key behavioral insights around how people currently used, or avoided, buses, identifying barriers like time uncertainty and lack of transparency.

I tested the idea of real-time tracking and digital ticketing to gauge comfort levels, especially among those newer to digital ecosystems, and built detailed personas representing different socio-economic groups to capture their motivations and daily routines. From there, I designed intuitive flows for bus tracking, route visibility, and potential ticketing, keeping accessibility and simplicity at the core, and continuously validated concepts through iterative user feedback.`,
        image: nammabus3,
      },
      {
        heading: 'Outcome',
        body: `The project delivered a user-centered, real-time bus tracking experience tailored for a genuinely diverse urban population, identifying key barriers and motivators influencing public transport adoption. The final solutions balanced functionality, accessibility, and ease of use across varying digital literacy levels.

Beyond the deliverables, this work built strong empathy for users across socio-economic backgrounds, shaping more inclusive design decisions, and contributed to a solution aligned with sustainability goals around reducing traffic, fuel consumption, and pollution.

Note: This was a freelance engagement focused on the design phase - post-design development and implementation outcomes were outside my scope.`,
      },
    ],
  },
  {
    id: 9,
    slug: 'park-here-app',
    title: 'Park Here - Parking App',
    category: 'Product Design',
    year: '',
    tagline: 'Helping drivers find parking, and owners monetize their spots.',
    description:
        "Designed a two-sided parking marketplace, connecting drivers looking for available spots with owners managing and monetizing their parking inventory, in a market with almost no local benchmarks.",
    overview: `Park Here was designed to simplify the everyday challenge of finding parking in busy urban environments. The app let users quickly locate available parking spots based on their current location, with detailed information like availability, pricing, and duration limits.

At the time, this was a relatively new concept, aimed at improving convenience for city commuters and shoppers while also creating opportunities for parking space owners to better manage and monetize their inventory.`,
    role: 'UX Designer (Freelance)',
    duration: '',
    tools: ['Figma', 'Global Case Studies', 'User Interviews'],
    heroImage: parkhere1,
    moreImages: [parkhere4, parkhere5, parkhere6],
    sections: [
      {
        heading: 'The Challenge',
        body: `This project involved both technical and UX challenges: limited availability of precise, real-time mapping and parking data made accuracy difficult, and GPS and location services weren't always dependable, which hurt user trust. Exploring hardware integration, like barcode scanners and on-ground systems, added technical complexity.

The product also needed dual-segment design for both four-wheeler and two-wheeler parking, and had to balance a genuine two-sided marketplace - drivers looking for parking on one side, and owners with business and revenue concerns on the other - with minimal existing local benchmarks to lean on.`,
        image: parkhere2,
      },
      {
        heading: 'Approach',
        body: `I focused on building a strong research-backed foundation, starting with a global case study analysis of parking solutions used internationally to understand existing patterns and gaps. User research with frequent shoppers and city commuters surfaced real-world parking challenges in high-traffic areas, while conversations with parking space owners revealed their operational and financial expectations.

I explored differences in parking behavior for cars versus two-wheelers to design inclusive, practical solutions, then created intuitive flows for discovering, selecting, and understanding parking options - focused on clarity, speed, and ease of use, designed for all OS to maximize accessibility. I delivered comprehensive design specs, including color systems and front-end guidelines (HTML/CSS), to support development.`,
        image: parkhere3,
      },
      {
        heading: 'Outcome',
        body: `The project delivered a location-based parking discovery experience tailored for busy urban users, establishing a foundation for a two-sided ecosystem that benefits both drivers and parking space owners. The result was a clean, intuitive cross-platform experience focused on usability and quick decision-making.

This work also gave me hands-on experience navigating technical constraints like mapping limitations and hardware integrations, and strengthened my ability to design solutions in early-stage, high-uncertainty environments.

Note: This was a freelance engagement focused on the design and discovery phase - post-design development and implementation outcomes were outside my scope.`,
      },
    ],
  },
  {
    id: 10,
    slug: 'vibe-check-event-booking',
    title: 'Vibe Check - Event Booking App',
    category: 'Case Study',
    year: '',
    tagline: 'An end-to-end event booking case study built for an interview process.',
    description:
        "A self-directed UX case study designing an event booking app from the ground up - covering research, information architecture, flows, and final UI as part of an interview process.",
    overview: `Vibe Check was completed as part of a case study for an interview process, where I designed an event booking app end-to-end, delivering a full UX study along with detailed design artifacts. The goal was to demonstrate a complete design process - from research and problem framing through to a polished, ready-to-build interface - within the compressed timeline of an interview exercise.`,
    role: 'UX Designer',
    duration: '',
    tools: ['Figma', 'UX Research'],
    sections: [
      {
        heading: 'Overview',
        body: `A self-directed case study built to demonstrate end-to-end process - research, information architecture, user flows, and final UI - for an event discovery and booking experience, covering how users find events, evaluate them, and complete a booking with minimal friction.`,
        image: true,
      },
    ],
  },
]

export const caseStudiesBySlug = Object.fromEntries(
    caseStudies.map((study) => [study.slug, study]),
) as Record<string, CaseStudy>