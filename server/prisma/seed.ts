import { PrismaClient, EmploymentType, LocationType, ReactionType, Visibility } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...\n');

  // ─── Clean existing data ───────────────────────────────
  await prisma.$executeRawUnsafe(`
    DO $$ DECLARE r RECORD;
    BEGIN
      FOR r IN (SELECT tablename FROM pg_tables WHERE schemaname = 'public' AND tablename != '_prisma_migrations') LOOP
        EXECUTE 'TRUNCATE TABLE "' || r.tablename || '" CASCADE';
      END LOOP;
    END $$;
  `);
  console.log('✓ Cleared existing data');

  // ─── Password hash (shared for demo accounts) ─────────
  const passwordHash = await bcrypt.hash('Password123!', 12);

  // ═══════════════════════════════════════════════════════
  // 1. USERS & PROFILES
  // ═══════════════════════════════════════════════════════
  const alice = await prisma.user.create({
    data: {
      email: 'alice.johnson@proconnect.com',
      passwordHash,
      role: 'USER',
      status: 'ACTIVE',
      emailVerified: true,
      profile: {
        create: {
          firstName: 'Alice',
          lastName: 'Johnson',
          headline: 'Senior Full-Stack Engineer at TechNova | React · Node.js · Cloud Architecture',
          summary: 'Passionate software engineer with 8+ years of experience building scalable web applications. I specialize in React, Node.js, and cloud-native architectures. Currently leading a team of 5 engineers at TechNova, delivering products that serve 2M+ users.',
          location: 'San Francisco, CA',
          website: 'https://alicejohnson.dev',
          photoUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice',
          isOpenToWork: false,
          isHiring: true,
          profileScore: 92,
        },
      },
    },
  });

  const bob = await prisma.user.create({
    data: {
      email: 'bob.smith@proconnect.com',
      passwordHash,
      role: 'RECRUITER',
      status: 'ACTIVE',
      emailVerified: true,
      profile: {
        create: {
          firstName: 'Bob',
          lastName: 'Smith',
          headline: 'Technical Recruiter at Google | Helping engineers find their dream roles',
          summary: 'I connect talented engineers with world-class opportunities. With 10 years in tech recruiting, I understand what makes great engineering teams. Let\'s chat if you\'re exploring new opportunities!',
          location: 'Mountain View, CA',
          photoUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob',
          isHiring: true,
          profileScore: 88,
        },
      },
    },
  });

  const carol = await prisma.user.create({
    data: {
      email: 'carol.martinez@proconnect.com',
      passwordHash,
      role: 'USER',
      status: 'ACTIVE',
      emailVerified: true,
      profile: {
        create: {
          firstName: 'Carol',
          lastName: 'Martinez',
          headline: 'Product Designer at Figma | UX · Design Systems · Accessibility',
          summary: 'Design leader passionate about creating inclusive, delightful user experiences. I\'ve led design systems at two Fortune 500 companies and now focus on developer tools at Figma.',
          location: 'New York, NY',
          website: 'https://carolmartinez.design',
          photoUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Carol',
          isOpenToWork: true,
          profileScore: 85,
        },
      },
    },
  });

  const dave = await prisma.user.create({
    data: {
      email: 'dave.chen@proconnect.com',
      passwordHash,
      role: 'USER',
      status: 'ACTIVE',
      emailVerified: true,
      profile: {
        create: {
          firstName: 'Dave',
          lastName: 'Chen',
          headline: 'ML Engineer at OpenAI | AI/ML · Python · Deep Learning',
          summary: 'Machine learning engineer focused on large language models and generative AI. Previously at Meta AI Research. I enjoy mentoring aspiring ML engineers and speaking at conferences.',
          location: 'Seattle, WA',
          photoUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dave',
          profileScore: 90,
        },
      },
    },
  });

  const eva = await prisma.user.create({
    data: {
      email: 'eva.williams@proconnect.com',
      passwordHash,
      role: 'COMPANY_ADMIN',
      status: 'ACTIVE',
      emailVerified: true,
      profile: {
        create: {
          firstName: 'Eva',
          lastName: 'Williams',
          headline: 'CEO & Co-founder at CloudScale | Building the future of cloud infrastructure',
          summary: 'Serial entrepreneur with 3 successful exits. Currently building CloudScale, a next-gen cloud platform that makes infrastructure management as easy as drag-and-drop. YC W24 alum.',
          location: 'Austin, TX',
          website: 'https://cloudscale.io',
          photoUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Eva',
          isHiring: true,
          profileScore: 95,
        },
      },
    },
  });

  const frank = await prisma.user.create({
    data: {
      email: 'frank.kumar@proconnect.com',
      passwordHash,
      role: 'USER',
      status: 'ACTIVE',
      emailVerified: true,
      profile: {
        create: {
          firstName: 'Frank',
          lastName: 'Kumar',
          headline: 'DevOps Lead at Netflix | Kubernetes · AWS · Terraform · CI/CD',
          summary: 'Infrastructure and DevOps specialist with a passion for reliability engineering. I build systems that handle millions of requests per second. Speaker at KubeCon and AWS re:Invent.',
          location: 'Los Angeles, CA',
          photoUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Frank',
          profileScore: 87,
        },
      },
    },
  });

  console.log('✓ Created 6 users with profiles');

  // ═══════════════════════════════════════════════════════
  // 2. COMPANIES
  // ═══════════════════════════════════════════════════════
  const technova = await prisma.company.create({
    data: {
      name: 'TechNova',
      slug: 'technova',
      logoUrl: 'https://api.dicebear.com/7.x/identicon/svg?seed=TechNova',
      description: 'TechNova builds next-generation developer tools that empower engineering teams to ship faster. Our platform is used by 50,000+ developers worldwide.',
      industry: 'Technology',
      companySize: '201-500',
      website: 'https://technova.io',
      headquarters: 'San Francisco, CA',
      foundedYear: 2019,
      specialties: ['Developer Tools', 'Cloud Computing', 'API Management'],
    },
  });

  const cloudscale = await prisma.company.create({
    data: {
      name: 'CloudScale',
      slug: 'cloudscale',
      logoUrl: 'https://api.dicebear.com/7.x/identicon/svg?seed=CloudScale',
      description: 'CloudScale makes cloud infrastructure accessible to everyone. Our visual platform lets you deploy, manage, and scale applications without writing a single line of YAML.',
      industry: 'Cloud Infrastructure',
      companySize: '51-200',
      website: 'https://cloudscale.io',
      headquarters: 'Austin, TX',
      foundedYear: 2023,
      specialties: ['Cloud Computing', 'Infrastructure', 'DevOps'],
      adminUserId: eva.id,
    },
  });

  const nexusAI = await prisma.company.create({
    data: {
      name: 'NexusAI',
      slug: 'nexusai',
      logoUrl: 'https://api.dicebear.com/7.x/identicon/svg?seed=NexusAI',
      description: 'NexusAI delivers enterprise AI solutions that transform how businesses operate. From intelligent automation to predictive analytics, we help companies leverage the power of AI.',
      industry: 'Artificial Intelligence',
      companySize: '501-1000',
      website: 'https://nexusai.com',
      headquarters: 'Seattle, WA',
      foundedYear: 2020,
      specialties: ['Machine Learning', 'NLP', 'Computer Vision', 'Enterprise AI'],
    },
  });

  console.log('✓ Created 3 companies');

  // ═══════════════════════════════════════════════════════
  // 3. EXPERIENCES
  // ═══════════════════════════════════════════════════════
  await prisma.experience.createMany({
    data: [
      {
        userId: alice.id,
        companyId: technova.id,
        title: 'Senior Full-Stack Engineer',
        employmentType: 'FULL_TIME',
        location: 'San Francisco, CA',
        locationType: 'HYBRID',
        startDate: new Date('2022-03-01'),
        description: 'Leading a team of 5 engineers building the next generation of our developer platform. Reduced API latency by 40% and increased deployment frequency by 3x.',
      },
      {
        userId: alice.id,
        title: 'Full-Stack Engineer',
        employmentType: 'FULL_TIME',
        location: 'San Francisco, CA',
        locationType: 'ONSITE',
        startDate: new Date('2019-06-01'),
        endDate: new Date('2022-02-28'),
        description: 'Built microservices architecture handling 100K+ RPM. Implemented real-time collaboration features using WebSockets.',
      },
      {
        userId: bob.id,
        title: 'Technical Recruiter',
        employmentType: 'FULL_TIME',
        location: 'Mountain View, CA',
        locationType: 'HYBRID',
        startDate: new Date('2020-01-15'),
        description: 'Recruiting world-class engineers for Google Cloud and AI teams. Filled 150+ roles in 2024 with a 95% offer acceptance rate.',
      },
      {
        userId: carol.id,
        title: 'Senior Product Designer',
        employmentType: 'FULL_TIME',
        location: 'New York, NY',
        locationType: 'REMOTE',
        startDate: new Date('2021-09-01'),
        description: 'Leading the design system team at Figma. Created a component library used by 200+ designers and engineers.',
      },
      {
        userId: dave.id,
        title: 'ML Engineer',
        employmentType: 'FULL_TIME',
        location: 'Seattle, WA',
        locationType: 'HYBRID',
        startDate: new Date('2023-01-01'),
        description: 'Working on large language models and AI safety research. Contributing to foundational research on model alignment.',
      },
      {
        userId: dave.id,
        title: 'AI Research Engineer',
        employmentType: 'FULL_TIME',
        location: 'Menlo Park, CA',
        locationType: 'ONSITE',
        startDate: new Date('2020-06-01'),
        endDate: new Date('2022-12-31'),
        description: 'Developed novel approaches to few-shot learning. Published 4 papers at NeurIPS and ICML.',
      },
      {
        userId: eva.id,
        companyId: cloudscale.id,
        title: 'CEO & Co-founder',
        employmentType: 'FULL_TIME',
        location: 'Austin, TX',
        locationType: 'HYBRID',
        startDate: new Date('2023-01-01'),
        description: 'Building CloudScale from the ground up. Raised $25M Series A to revolutionize cloud infrastructure management.',
      },
      {
        userId: frank.id,
        title: 'DevOps Lead',
        employmentType: 'FULL_TIME',
        location: 'Los Angeles, CA',
        locationType: 'REMOTE',
        startDate: new Date('2021-04-01'),
        description: 'Leading the platform engineering team. Built CI/CD pipelines that reduced deployment time from hours to minutes.',
      },
    ],
  });
  console.log('✓ Created 8 experiences');

  // ═══════════════════════════════════════════════════════
  // 4. EDUCATION
  // ═══════════════════════════════════════════════════════
  await prisma.education.createMany({
    data: [
      {
        userId: alice.id,
        school: 'Stanford University',
        degree: "Master's",
        fieldOfStudy: 'Computer Science',
        startDate: new Date('2016-09-01'),
        endDate: new Date('2018-06-15'),
        description: 'Focus on distributed systems and software engineering.',
      },
      {
        userId: alice.id,
        school: 'UC Berkeley',
        degree: "Bachelor's",
        fieldOfStudy: 'Computer Science',
        startDate: new Date('2012-09-01'),
        endDate: new Date('2016-05-15'),
      },
      {
        userId: dave.id,
        school: 'MIT',
        degree: 'Ph.D.',
        fieldOfStudy: 'Machine Learning',
        startDate: new Date('2016-09-01'),
        endDate: new Date('2020-05-30'),
        description: 'Thesis: Novel Approaches to Few-Shot Learning in Neural Networks',
      },
      {
        userId: carol.id,
        school: 'Rhode Island School of Design',
        degree: "Bachelor's",
        fieldOfStudy: 'Industrial Design',
        startDate: new Date('2014-09-01'),
        endDate: new Date('2018-05-15'),
      },
      {
        userId: eva.id,
        school: 'Harvard Business School',
        degree: 'MBA',
        fieldOfStudy: 'Business Administration',
        startDate: new Date('2018-09-01'),
        endDate: new Date('2020-05-15'),
      },
      {
        userId: frank.id,
        school: 'Georgia Institute of Technology',
        degree: "Master's",
        fieldOfStudy: 'Computer Science',
        startDate: new Date('2017-09-01'),
        endDate: new Date('2019-05-15'),
        description: 'Specialization in systems and networking.',
      },
    ],
  });
  console.log('✓ Created 6 education records');

  // ═══════════════════════════════════════════════════════
  // 5. SKILLS
  // ═══════════════════════════════════════════════════════
  const skillNames = [
    { name: 'React', category: 'Frontend' },
    { name: 'Node.js', category: 'Backend' },
    { name: 'TypeScript', category: 'Languages' },
    { name: 'Python', category: 'Languages' },
    { name: 'AWS', category: 'Cloud' },
    { name: 'Docker', category: 'DevOps' },
    { name: 'Kubernetes', category: 'DevOps' },
    { name: 'PostgreSQL', category: 'Databases' },
    { name: 'Machine Learning', category: 'AI/ML' },
    { name: 'Figma', category: 'Design' },
    { name: 'UX Design', category: 'Design' },
    { name: 'Product Design', category: 'Design' },
    { name: 'System Design', category: 'Engineering' },
    { name: 'GraphQL', category: 'API' },
    { name: 'Terraform', category: 'DevOps' },
    { name: 'CI/CD', category: 'DevOps' },
    { name: 'Deep Learning', category: 'AI/ML' },
    { name: 'NLP', category: 'AI/ML' },
    { name: 'Go', category: 'Languages' },
    { name: 'Rust', category: 'Languages' },
    { name: 'Next.js', category: 'Frontend' },
    { name: 'Tailwind CSS', category: 'Frontend' },
    { name: 'Redis', category: 'Databases' },
    { name: 'MongoDB', category: 'Databases' },
    { name: 'Leadership', category: 'Soft Skills' },
    { name: 'Technical Recruiting', category: 'HR' },
    { name: 'Team Management', category: 'Soft Skills' },
    { name: 'Cloud Architecture', category: 'Cloud' },
    { name: 'Agile', category: 'Methodology' },
    { name: 'Design Systems', category: 'Design' },
  ];

  const skills: Record<string, any> = {};
  for (const s of skillNames) {
    skills[s.name] = await prisma.skill.create({ data: s });
  }
  console.log('✓ Created 30 skills');

  // ─── Assign skills to users ────────────────────────────
  const userSkills = [
    { userId: alice.id, skills: ['React', 'Node.js', 'TypeScript', 'AWS', 'PostgreSQL', 'System Design', 'GraphQL', 'Next.js', 'Docker'] },
    { userId: bob.id, skills: ['Technical Recruiting', 'Leadership', 'Team Management', 'Agile'] },
    { userId: carol.id, skills: ['Figma', 'UX Design', 'Product Design', 'Design Systems', 'Tailwind CSS'] },
    { userId: dave.id, skills: ['Python', 'Machine Learning', 'Deep Learning', 'NLP', 'TypeScript', 'PostgreSQL'] },
    { userId: eva.id, skills: ['Leadership', 'Cloud Architecture', 'AWS', 'Team Management', 'System Design'] },
    { userId: frank.id, skills: ['Kubernetes', 'Docker', 'Terraform', 'CI/CD', 'AWS', 'Go', 'Python', 'Redis'] },
  ];

  for (const us of userSkills) {
    for (const sName of us.skills) {
      await prisma.profileSkill.create({
        data: { userId: us.userId, skillId: skills[sName].id },
      });
    }
  }
  console.log('✓ Assigned skills to users');

  // ─── Endorsements ──────────────────────────────────────
  const aliceReactSkill = await prisma.profileSkill.findFirst({ where: { userId: alice.id, skillId: skills['React'].id } });
  const aliceTsSkill = await prisma.profileSkill.findFirst({ where: { userId: alice.id, skillId: skills['TypeScript'].id } });
  const daveMLSkill = await prisma.profileSkill.findFirst({ where: { userId: dave.id, skillId: skills['Machine Learning'].id } });

  if (aliceReactSkill && aliceTsSkill && daveMLSkill) {
    await prisma.endorsement.createMany({
      data: [
        { profileSkillId: aliceReactSkill.id, endorserId: carol.id },
        { profileSkillId: aliceReactSkill.id, endorserId: dave.id },
        { profileSkillId: aliceReactSkill.id, endorserId: frank.id },
        { profileSkillId: aliceTsSkill.id, endorserId: dave.id },
        { profileSkillId: aliceTsSkill.id, endorserId: frank.id },
        { profileSkillId: daveMLSkill.id, endorserId: alice.id },
        { profileSkillId: daveMLSkill.id, endorserId: eva.id },
      ],
    });
    // Update counts
    await prisma.profileSkill.update({ where: { id: aliceReactSkill.id }, data: { endorsementCount: 3 } });
    await prisma.profileSkill.update({ where: { id: aliceTsSkill.id }, data: { endorsementCount: 2 } });
    await prisma.profileSkill.update({ where: { id: daveMLSkill.id }, data: { endorsementCount: 2 } });
  }
  console.log('✓ Created endorsements');

  // ═══════════════════════════════════════════════════════
  // 6. CONNECTIONS
  // ═══════════════════════════════════════════════════════
  await prisma.connection.createMany({
    data: [
      { requesterId: alice.id, recipientId: bob.id, status: 'ACCEPTED', connectedAt: new Date('2024-01-15') },
      { requesterId: alice.id, recipientId: carol.id, status: 'ACCEPTED', connectedAt: new Date('2024-02-20') },
      { requesterId: alice.id, recipientId: dave.id, status: 'ACCEPTED', connectedAt: new Date('2024-03-10') },
      { requesterId: alice.id, recipientId: eva.id, status: 'ACCEPTED', connectedAt: new Date('2024-04-05') },
      { requesterId: alice.id, recipientId: frank.id, status: 'ACCEPTED', connectedAt: new Date('2024-05-12') },
      { requesterId: bob.id, recipientId: dave.id, status: 'ACCEPTED', connectedAt: new Date('2024-02-01') },
      { requesterId: bob.id, recipientId: eva.id, status: 'ACCEPTED', connectedAt: new Date('2024-03-15') },
      { requesterId: carol.id, recipientId: dave.id, status: 'ACCEPTED', connectedAt: new Date('2024-04-20') },
      { requesterId: carol.id, recipientId: eva.id, status: 'PENDING' },
      { requesterId: dave.id, recipientId: frank.id, status: 'ACCEPTED', connectedAt: new Date('2024-06-01') },
      { requesterId: eva.id, recipientId: frank.id, status: 'PENDING' },
    ],
  });
  console.log('✓ Created 11 connections (9 accepted, 2 pending)');

  // ═══════════════════════════════════════════════════════
  // 7. POSTS
  // ═══════════════════════════════════════════════════════
  const post1 = await prisma.post.create({
    data: {
      authorId: alice.id,
      content: `🚀 Thrilled to announce that our team at TechNova just launched our new API Gateway v3.0!\n\nAfter 6 months of hard work, we\'ve achieved:\n\n✅ 40% faster response times\n✅ Built-in rate limiting & caching\n✅ OpenAPI 3.1 auto-generation\n✅ WebSocket support out of the box\n\nThis was a true team effort. Huge shoutout to the entire platform engineering team! 🎉\n\n#DevTools #APIs #Engineering #Launch`,
      type: 'text',
      hashtags: ['DevTools', 'APIs', 'Engineering', 'Launch'],
      visibility: 'PUBLIC',
      likeCount: 47,
      commentCount: 12,
      shareCount: 8,
      viewCount: 2340,
    },
  });

  const post2 = await prisma.post.create({
    data: {
      authorId: dave.id,
      content: `Hot take: The best ML engineers aren't those who know the most complex models — they're the ones who know when a simple logistic regression is enough.\n\nI've seen too many teams reach for transformers when a decision tree would solve their problem in 1/100th of the time and cost.\n\nSimplicity is a feature, not a limitation.\n\nThoughts? 👇\n\n#MachineLearning #AI #DataScience`,
      type: 'text',
      hashtags: ['MachineLearning', 'AI', 'DataScience'],
      visibility: 'PUBLIC',
      likeCount: 128,
      commentCount: 34,
      shareCount: 22,
      viewCount: 8920,
    },
  });

  const post3 = await prisma.post.create({
    data: {
      authorId: carol.id,
      content: `Just published my new article on building accessible design systems! 📐\n\nKey takeaways:\n\n1️⃣ Color contrast isn't just a nice-to-have — it's essential\n2️⃣ Every interactive component needs keyboard navigation\n3️⃣ Screen reader testing should be in your QA checklist\n4️⃣ Design tokens make consistency effortless\n\nAccessibility isn't an afterthought — it's a feature that benefits ALL users.\n\nFull article in comments 👇\n\n#Design #Accessibility #DesignSystems #UX`,
      type: 'text',
      hashtags: ['Design', 'Accessibility', 'DesignSystems', 'UX'],
      visibility: 'PUBLIC',
      likeCount: 85,
      commentCount: 19,
      shareCount: 31,
      viewCount: 5670,
    },
  });

  const post4 = await prisma.post.create({
    data: {
      authorId: eva.id,
      content: `One year ago, CloudScale was just an idea on a napkin.\n\nToday, we serve 500+ companies and just closed our $25M Series A led by Sequoia.\n\nThe journey hasn't been easy — we pivoted twice, almost ran out of money once, and I've never been more exhausted or energized.\n\nTo every founder out there grinding: keep going. The compound effect of daily progress is real.\n\nThank you to our incredible team, investors, and customers. The best is yet to come! 🚀\n\n#Startup #Founders #CloudComputing #Fundraising`,
      type: 'text',
      hashtags: ['Startup', 'Founders', 'CloudComputing', 'Fundraising'],
      visibility: 'PUBLIC',
      likeCount: 312,
      commentCount: 67,
      shareCount: 45,
      viewCount: 15600,
    },
  });

  const post5 = await prisma.post.create({
    data: {
      authorId: frank.id,
      content: `My Kubernetes cost optimization checklist that saved us $200K/year:\n\n□ Right-size your pods (most are over-provisioned by 3x)\n□ Use spot/preemptible instances for stateless workloads\n□ Implement cluster autoscaler with aggressive scale-down\n□ Set resource requests AND limits\n□ Use VPA for automated right-sizing\n□ Review idle namespaces monthly\n□ Consider ARM-based nodes (30% cheaper on AWS)\n\nSave this for later! 📌\n\n#Kubernetes #DevOps #CloudCosts #AWS`,
      type: 'text',
      hashtags: ['Kubernetes', 'DevOps', 'CloudCosts', 'AWS'],
      visibility: 'PUBLIC',
      likeCount: 198,
      commentCount: 42,
      shareCount: 67,
      viewCount: 11200,
    },
  });

  const post6 = await prisma.post.create({
    data: {
      authorId: bob.id,
      content: `Hiring managers, let's talk about technical interviews.\n\nI've facilitated 500+ engineering interviews at Google and here's what actually predicts on-the-job success:\n\n✅ Problem decomposition skills\n✅ Clear communication while coding\n✅ Asking clarifying questions\n✅ Testing their own code\n✅ Discussing tradeoffs\n\n❌ Memorizing LeetCode solutions\n❌ Writing perfect syntax from memory\n❌ Solving in minimum time\n\nWe need to rethink how we evaluate talent.\n\n#Hiring #TechRecruiting #Interviews #Engineering`,
      type: 'text',
      hashtags: ['Hiring', 'TechRecruiting', 'Interviews', 'Engineering'],
      visibility: 'PUBLIC',
      likeCount: 234,
      commentCount: 89,
      shareCount: 56,
      viewCount: 18900,
    },
  });

  const post7 = await prisma.post.create({
    data: {
      authorId: alice.id,
      content: `TIL: React Server Components changed how I think about data fetching.\n\nBefore: useEffect → loading state → fetch → setState → re-render\nAfter: async component → data ready on first render\n\nNo loading spinners. No waterfalls. No client-side state management for server data.\n\nThe mental model shift is real, but once it clicks, you can't go back.\n\nAnyone else making the transition? How's it going for you?\n\n#React #NextJS #WebDev #Frontend`,
      type: 'text',
      hashtags: ['React', 'NextJS', 'WebDev', 'Frontend'],
      visibility: 'PUBLIC',
      likeCount: 76,
      commentCount: 23,
      shareCount: 11,
      viewCount: 4230,
    },
  });

  console.log('✓ Created 7 posts');

  // ─── Comments ──────────────────────────────────────────
  await prisma.comment.createMany({
    data: [
      { postId: post1.id, authorId: bob.id, content: 'Congrats on the launch! 🎉 The WebSocket support is a game-changer.' },
      { postId: post1.id, authorId: dave.id, content: 'Those performance numbers are impressive. What caching strategy did you use?' },
      { postId: post1.id, authorId: frank.id, content: 'Love the OpenAPI auto-generation feature. Will definitely try this out!' },
      { postId: post2.id, authorId: alice.id, content: 'Couldn\'t agree more! I\'ve seen teams spend months fine-tuning complex models when a simpler approach would\'ve worked from day one.' },
      { postId: post2.id, authorId: frank.id, content: 'This is so true. We replaced a deep learning pipeline with XGBoost and got almost the same accuracy at 1/50th the cost.' },
      { postId: post2.id, authorId: eva.id, content: 'Start simple, measure, iterate. The engineering principle that applies everywhere.' },
      { postId: post3.id, authorId: alice.id, content: 'Great article! The section on design tokens was particularly helpful.' },
      { postId: post3.id, authorId: bob.id, content: 'Shared this with our hiring team — we need more designers who think about accessibility from day one.' },
      { postId: post4.id, authorId: alice.id, content: 'Congratulations, Eva! 🎉 The growth has been incredible to watch.' },
      { postId: post4.id, authorId: bob.id, content: 'Well deserved! CloudScale has been on my radar for a while. Excited to see what\'s next.' },
      { postId: post4.id, authorId: dave.id, content: 'Amazing milestone! The pivot stories would make a great blog post 😄' },
      { postId: post5.id, authorId: alice.id, content: 'The ARM-based nodes tip alone could save us a lot. Thanks for sharing!' },
      { postId: post5.id, authorId: dave.id, content: 'Saved! We\'re running way too many idle dev namespaces.' },
      { postId: post6.id, authorId: alice.id, content: 'As someone who\'s been on both sides, I completely agree. The best candidates I\'ve worked with were great communicators.' },
      { postId: post6.id, authorId: carol.id, content: 'This applies to design interviews too. We need to evaluate real-world skills, not trivia.' },
      { postId: post6.id, authorId: dave.id, content: 'Love this perspective. Problem decomposition is underrated.' },
      { postId: post7.id, authorId: dave.id, content: 'RSC has been great for our dashboard. Server components + streaming = chef\'s kiss 🤌' },
      { postId: post7.id, authorId: frank.id, content: 'How does it handle real-time data? Still need client components for that right?' },
    ],
  });
  console.log('✓ Created 18 comments');

  // ─── Reactions ─────────────────────────────────────────
  await prisma.reaction.createMany({
    data: [
      { postId: post1.id, userId: bob.id, type: 'CELEBRATE' },
      { postId: post1.id, userId: carol.id, type: 'LIKE' },
      { postId: post1.id, userId: dave.id, type: 'INSIGHTFUL' },
      { postId: post1.id, userId: frank.id, type: 'LIKE' },
      { postId: post2.id, userId: alice.id, type: 'INSIGHTFUL' },
      { postId: post2.id, userId: frank.id, type: 'LIKE' },
      { postId: post2.id, userId: eva.id, type: 'INSIGHTFUL' },
      { postId: post3.id, userId: alice.id, type: 'LIKE' },
      { postId: post3.id, userId: bob.id, type: 'LIKE' },
      { postId: post3.id, userId: dave.id, type: 'INSIGHTFUL' },
      { postId: post4.id, userId: alice.id, type: 'CELEBRATE' },
      { postId: post4.id, userId: bob.id, type: 'CELEBRATE' },
      { postId: post4.id, userId: carol.id, type: 'LOVE' },
      { postId: post4.id, userId: dave.id, type: 'CELEBRATE' },
      { postId: post4.id, userId: frank.id, type: 'CELEBRATE' },
      { postId: post5.id, userId: alice.id, type: 'INSIGHTFUL' },
      { postId: post5.id, userId: dave.id, type: 'LIKE' },
      { postId: post5.id, userId: eva.id, type: 'INSIGHTFUL' },
      { postId: post6.id, userId: alice.id, type: 'INSIGHTFUL' },
      { postId: post6.id, userId: carol.id, type: 'LIKE' },
      { postId: post6.id, userId: dave.id, type: 'LIKE' },
      { postId: post6.id, userId: eva.id, type: 'INSIGHTFUL' },
      { postId: post7.id, userId: dave.id, type: 'LIKE' },
      { postId: post7.id, userId: frank.id, type: 'INSIGHTFUL' },
    ],
  });
  console.log('✓ Created 24 reactions');

  // ═══════════════════════════════════════════════════════
  // 8. JOBS
  // ═══════════════════════════════════════════════════════
  const job1 = await prisma.job.create({
    data: {
      companyId: technova.id,
      postedById: alice.id,
      title: 'Senior Frontend Engineer',
      description: `We're looking for a Senior Frontend Engineer to join our Platform team at TechNova.\n\nYou'll be responsible for:\n• Building and maintaining our React-based developer console\n• Designing and implementing complex data visualizations\n• Improving performance and accessibility across our web applications\n• Mentoring junior engineers and conducting code reviews\n\nRequirements:\n• 5+ years of experience with React and TypeScript\n• Strong understanding of web performance optimization\n• Experience with design systems and component libraries\n• Excellent communication and collaboration skills`,
      employmentType: 'FULL_TIME',
      seniorityLevel: 'Senior',
      location: 'San Francisco, CA',
      locationType: 'HYBRID',
      salaryMin: 180000,
      salaryMax: 240000,
      benefits: ['Health Insurance', '401k Match', 'Unlimited PTO', 'Remote Fridays', 'Learning Budget'],
      status: 'ACTIVE',
      easyApply: true,
      applicantCount: 34,
    },
  });

  const job2 = await prisma.job.create({
    data: {
      companyId: cloudscale.id,
      postedById: eva.id,
      title: 'Founding Backend Engineer',
      description: `Join CloudScale as a Founding Backend Engineer and help us build the future of cloud infrastructure.\n\nWhat you'll do:\n• Design and build core platform services in Go and Rust\n• Create APIs that are used by thousands of developers daily\n• Work directly with the founding team on product decisions\n• Shape our engineering culture and technical direction\n\nWhat we're looking for:\n• 3+ years building production backend systems\n• Experience with Go, Rust, or similar systems languages\n• Understanding of cloud infrastructure (AWS, GCP, or Azure)\n• Startup mindset — comfortable with ambiguity and fast iteration`,
      employmentType: 'FULL_TIME',
      seniorityLevel: 'Mid-Senior',
      location: 'Austin, TX',
      locationType: 'HYBRID',
      salaryMin: 160000,
      salaryMax: 220000,
      benefits: ['Equity Package', 'Health Insurance', 'Unlimited PTO', 'Home Office Budget', 'Conference Budget'],
      status: 'ACTIVE',
      easyApply: true,
      applicantCount: 52,
    },
  });

  const job3 = await prisma.job.create({
    data: {
      companyId: nexusAI.id,
      postedById: dave.id,
      title: 'ML Infrastructure Engineer',
      description: `NexusAI is hiring an ML Infrastructure Engineer to build the backbone of our AI platform.\n\nResponsibilities:\n• Build and optimize ML training and inference pipelines\n• Design scalable data processing systems for petabyte-scale datasets\n• Improve model serving latency and throughput\n• Collaborate with research scientists on production deployment\n\nRequirements:\n• 4+ years of experience in ML infrastructure or platform engineering\n• Strong Python skills and familiarity with PyTorch or TensorFlow\n• Experience with Kubernetes and containerized deployments\n• Knowledge of distributed systems and data engineering`,
      employmentType: 'FULL_TIME',
      seniorityLevel: 'Senior',
      location: 'Seattle, WA',
      locationType: 'REMOTE',
      salaryMin: 200000,
      salaryMax: 280000,
      benefits: ['Health Insurance', 'RSUs', 'Unlimited PTO', 'Wellness Stipend', 'Relocation Package'],
      status: 'ACTIVE',
      easyApply: true,
      applicantCount: 78,
    },
  });

  const job4 = await prisma.job.create({
    data: {
      companyId: technova.id,
      postedById: alice.id,
      title: 'Product Design Lead',
      description: `TechNova is looking for a Product Design Lead to own the design vision for our developer tools.\n\nYou will:\n• Lead a team of 3 product designers\n• Define and evolve our design system\n• Conduct user research and usability testing\n• Partner with engineering and PM on product strategy\n\nIdeal candidate:\n• 7+ years of product design experience\n• Experience leading design teams\n• Strong portfolio showcasing developer-focused tools\n• Deep understanding of accessibility and inclusive design`,
      employmentType: 'FULL_TIME',
      seniorityLevel: 'Lead',
      location: 'San Francisco, CA',
      locationType: 'REMOTE',
      salaryMin: 190000,
      salaryMax: 260000,
      benefits: ['Health Insurance', '401k Match', 'Unlimited PTO', 'Equipment Budget', 'Conference Budget'],
      status: 'ACTIVE',
      easyApply: true,
      applicantCount: 21,
    },
  });

  const job5 = await prisma.job.create({
    data: {
      companyId: cloudscale.id,
      postedById: eva.id,
      title: 'DevOps Engineer',
      description: `Help us keep CloudScale running at scale!\n\nResponsibilities:\n• Manage our AWS infrastructure using Terraform and Pulumi\n• Improve our CI/CD pipelines and deployment processes\n• Implement monitoring, alerting, and incident response\n• Optimize costs and improve reliability\n\nRequirements:\n• 3+ years of DevOps or SRE experience\n• Strong experience with AWS, Terraform, and Kubernetes\n• Familiarity with monitoring tools (Grafana, Prometheus, Datadog)\n• Experience with incident management best practices`,
      employmentType: 'FULL_TIME',
      seniorityLevel: 'Mid',
      location: 'Austin, TX',
      locationType: 'REMOTE',
      salaryMin: 140000,
      salaryMax: 190000,
      benefits: ['Equity Package', 'Health Insurance', 'Unlimited PTO', 'Home Office Budget'],
      status: 'ACTIVE',
      easyApply: true,
      applicantCount: 45,
    },
  });

  // ─── Job Skills ────────────────────────────────────────
  await prisma.jobSkill.createMany({
    data: [
      { jobId: job1.id, skillId: skills['React'].id, required: true },
      { jobId: job1.id, skillId: skills['TypeScript'].id, required: true },
      { jobId: job1.id, skillId: skills['Next.js'].id, required: false },
      { jobId: job1.id, skillId: skills['Tailwind CSS'].id, required: false },
      { jobId: job2.id, skillId: skills['Go'].id, required: true },
      { jobId: job2.id, skillId: skills['Rust'].id, required: false },
      { jobId: job2.id, skillId: skills['AWS'].id, required: true },
      { jobId: job2.id, skillId: skills['Docker'].id, required: true },
      { jobId: job3.id, skillId: skills['Python'].id, required: true },
      { jobId: job3.id, skillId: skills['Machine Learning'].id, required: true },
      { jobId: job3.id, skillId: skills['Kubernetes'].id, required: true },
      { jobId: job3.id, skillId: skills['Deep Learning'].id, required: false },
      { jobId: job4.id, skillId: skills['Figma'].id, required: true },
      { jobId: job4.id, skillId: skills['UX Design'].id, required: true },
      { jobId: job4.id, skillId: skills['Design Systems'].id, required: true },
      { jobId: job5.id, skillId: skills['AWS'].id, required: true },
      { jobId: job5.id, skillId: skills['Terraform'].id, required: true },
      { jobId: job5.id, skillId: skills['Kubernetes'].id, required: true },
      { jobId: job5.id, skillId: skills['CI/CD'].id, required: true },
    ],
  });
  console.log('✓ Created 5 jobs with skills');

  // ─── Job Applications ─────────────────────────────────
  await prisma.jobApplication.createMany({
    data: [
      { jobId: job1.id, applicantId: carol.id, status: 'SHORTLISTED', coverLetter: 'I bring a unique design + frontend perspective that would be valuable for your developer tools.' },
      { jobId: job2.id, applicantId: frank.id, status: 'INTERVIEWING', coverLetter: 'My background in infrastructure engineering aligns perfectly with CloudScale\'s mission.' },
      { jobId: job3.id, applicantId: dave.id, status: 'APPLIED', coverLetter: 'As an ML engineer at OpenAI, I understand the challenges of ML infrastructure at scale.' },
      { jobId: job5.id, applicantId: frank.id, status: 'APPLIED', coverLetter: 'DevOps is my passion. I\'d love to help CloudScale scale reliably.' },
    ],
  });
  console.log('✓ Created 4 job applications');

  // ═══════════════════════════════════════════════════════
  // 9. GROUPS
  // ═══════════════════════════════════════════════════════
  const group1 = await prisma.group.create({
    data: {
      name: 'React & Next.js Developers',
      slug: 'react-nextjs-developers',
      description: 'A community for React and Next.js developers to share knowledge, ask questions, and discuss the latest in the React ecosystem.',
      privacy: 'PUBLIC',
      industry: 'Technology',
      memberCount: 4,
      adminId: alice.id,
      members: {
        createMany: {
          data: [
            { userId: alice.id, role: 'ADMIN' },
            { userId: dave.id, role: 'MEMBER' },
            { userId: frank.id, role: 'MEMBER' },
            { userId: carol.id, role: 'MEMBER' },
          ],
        },
      },
    },
  });

  const group2 = await prisma.group.create({
    data: {
      name: 'AI/ML Engineers',
      slug: 'ai-ml-engineers',
      description: 'Discussion forum for AI and Machine Learning practitioners. Share research papers, industry news, and career advice.',
      privacy: 'PUBLIC',
      industry: 'Artificial Intelligence',
      memberCount: 3,
      adminId: dave.id,
      members: {
        createMany: {
          data: [
            { userId: dave.id, role: 'ADMIN' },
            { userId: alice.id, role: 'MEMBER' },
            { userId: eva.id, role: 'MEMBER' },
          ],
        },
      },
    },
  });

  const group3 = await prisma.group.create({
    data: {
      name: 'Startup Founders Network',
      slug: 'startup-founders-network',
      description: 'Connect with fellow startup founders. Share experiences, get advice on fundraising, hiring, and scaling your company.',
      privacy: 'PRIVATE',
      industry: 'Entrepreneurship',
      memberCount: 2,
      adminId: eva.id,
      members: {
        createMany: {
          data: [
            { userId: eva.id, role: 'ADMIN' },
            { userId: bob.id, role: 'MEMBER' },
          ],
        },
      },
    },
  });

  // ─── Group Events ──────────────────────────────────────
  await prisma.event.createMany({
    data: [
      {
        groupId: group1.id,
        title: 'React Server Components Deep Dive',
        description: 'An interactive workshop exploring React Server Components patterns and best practices. Bring your laptop!',
        type: 'virtual',
        meetingUrl: 'https://meet.proconnect.com/rsc-deep-dive',
        startTime: new Date('2026-03-15T18:00:00Z'),
        endTime: new Date('2026-03-15T20:00:00Z'),
        maxAttendees: 100,
      },
      {
        groupId: group2.id,
        title: 'Paper Reading: Attention Is All You Need (Revisited)',
        description: 'Revisiting the landmark transformer paper with fresh eyes. We\'ll discuss how the ideas have evolved and where we\'re heading next.',
        type: 'virtual',
        meetingUrl: 'https://meet.proconnect.com/paper-reading',
        startTime: new Date('2026-03-20T17:00:00Z'),
        endTime: new Date('2026-03-20T18:30:00Z'),
        maxAttendees: 50,
      },
      {
        groupId: group3.id,
        title: 'Fundraising 101: From Seed to Series A',
        description: 'Eva Williams (CEO, CloudScale) shares lessons learned from raising $25M. Interactive Q&A session included.',
        type: 'hybrid',
        location: 'WeWork Austin, TX',
        meetingUrl: 'https://meet.proconnect.com/fundraising-101',
        startTime: new Date('2026-04-01T16:00:00Z'),
        endTime: new Date('2026-04-01T18:00:00Z'),
        maxAttendees: 30,
      },
    ],
  });
  console.log('✓ Created 3 groups with events');

  // ═══════════════════════════════════════════════════════
  // 10. MESSAGING
  // ═══════════════════════════════════════════════════════
  const conv1 = await prisma.conversation.create({
    data: {
      type: 'direct',
      participants: {
        createMany: {
          data: [
            { userId: alice.id, role: 'member' },
            { userId: bob.id, role: 'member' },
          ],
        },
      },
    },
  });

  await prisma.message.createMany({
    data: [
      { conversationId: conv1.id, senderId: bob.id, content: 'Hey Alice! I saw your post about the API Gateway launch. Impressive work! 🚀', createdAt: new Date('2026-02-25T10:00:00Z') },
      { conversationId: conv1.id, senderId: alice.id, content: 'Thanks Bob! It was a huge team effort. Really proud of what we built.', createdAt: new Date('2026-02-25T10:05:00Z') },
      { conversationId: conv1.id, senderId: bob.id, content: 'I actually have a candidate who would be perfect for your team. Senior React engineer, 7 years experience, ex-Stripe.', createdAt: new Date('2026-02-25T10:08:00Z') },
      { conversationId: conv1.id, senderId: alice.id, content: 'Oh that sounds great! We\'re definitely hiring. Can you send me their profile?', createdAt: new Date('2026-02-25T10:12:00Z') },
      { conversationId: conv1.id, senderId: bob.id, content: 'Absolutely! I\'ll send the intro email later today. You\'ll love their portfolio.', createdAt: new Date('2026-02-25T10:15:00Z') },
    ],
  });

  const conv2 = await prisma.conversation.create({
    data: {
      type: 'direct',
      participants: {
        createMany: {
          data: [
            { userId: dave.id, role: 'member' },
            { userId: frank.id, role: 'member' },
          ],
        },
      },
    },
  });

  await prisma.message.createMany({
    data: [
      { conversationId: conv2.id, senderId: dave.id, content: 'Hey Frank, quick question about your K8s cost optimization post — how did you set up VPA with custom metrics?', createdAt: new Date('2026-02-26T14:00:00Z') },
      { conversationId: conv2.id, senderId: frank.id, content: 'Good question! We use a custom metrics adapter that feeds into VPA recommendations. I can share our Terraform modules if you\'re interested.', createdAt: new Date('2026-02-26T14:10:00Z') },
      { conversationId: conv2.id, senderId: dave.id, content: 'That would be amazing! We\'re running our ML training jobs on K8s and the costs are getting out of hand 😅', createdAt: new Date('2026-02-26T14:15:00Z') },
      { conversationId: conv2.id, senderId: frank.id, content: 'I\'ll put together a doc and share it with you. Also — have you looked into Karpenter? It\'s even better than cluster autoscaler for ML workloads.', createdAt: new Date('2026-02-26T14:20:00Z') },
    ],
  });

  console.log('✓ Created 2 conversations with 9 messages');

  // ═══════════════════════════════════════════════════════
  // 11. NOTIFICATIONS
  // ═══════════════════════════════════════════════════════
  await prisma.notification.createMany({
    data: [
      { userId: alice.id, type: 'POST_LIKE', actorId: bob.id, entityType: 'post', entityId: post1.id, title: 'Bob Smith celebrated your post', body: 'Your post about API Gateway v3.0 was celebrated', isRead: false },
      { userId: alice.id, type: 'POST_COMMENT', actorId: dave.id, entityType: 'post', entityId: post1.id, title: 'Dave Chen commented on your post', body: 'Those performance numbers are impressive...', isRead: false },
      { userId: alice.id, type: 'CONNECTION_REQUEST', actorId: carol.id, entityType: 'profile', entityId: carol.id, title: 'Carol Martinez wants to connect', body: 'Hi Alice, I loved your post about React Server Components!', isRead: true },
      { userId: alice.id, type: 'ENDORSEMENT', actorId: frank.id, entityType: 'skill', title: 'Frank Kumar endorsed you for React', body: 'Frank Kumar endorsed your React skill', isRead: false },
      { userId: alice.id, type: 'PROFILE_VIEW', entityType: 'profile', title: 'Your profile was viewed', body: '3 people viewed your profile this week', isRead: true },
      { userId: dave.id, type: 'POST_LIKE', actorId: alice.id, entityType: 'post', entityId: post2.id, title: 'Alice Johnson found your post insightful', isRead: false },
      { userId: dave.id, type: 'POST_COMMENT', actorId: frank.id, entityType: 'post', entityId: post2.id, title: 'Frank Kumar commented on your post', body: 'This is so true. We replaced a deep learning pipeline...', isRead: false },
      { userId: carol.id, type: 'POST_LIKE', actorId: alice.id, entityType: 'post', entityId: post3.id, title: 'Alice Johnson liked your post', isRead: true },
      { userId: carol.id, type: 'JOB_ALERT', entityType: 'job', entityId: job4.id, title: 'New job matches your profile', body: 'Product Design Lead at TechNova', isRead: false },
      { userId: eva.id, type: 'POST_LIKE', actorId: alice.id, entityType: 'post', entityId: post4.id, title: 'Alice Johnson celebrated your post', isRead: true },
      { userId: eva.id, type: 'CONNECTION_REQUEST', actorId: carol.id, entityType: 'profile', entityId: carol.id, title: 'Carol Martinez wants to connect', isRead: false },
      { userId: frank.id, type: 'POST_LIKE', actorId: alice.id, entityType: 'post', entityId: post5.id, title: 'Alice Johnson found your post insightful', isRead: false },
      { userId: frank.id, type: 'POST_COMMENT', actorId: dave.id, entityType: 'post', entityId: post5.id, title: 'Dave Chen commented on your post', body: 'Saved! We\'re running way too many idle dev namespaces.', isRead: true },
      { userId: bob.id, type: 'POST_LIKE', actorId: alice.id, entityType: 'post', entityId: post6.id, title: 'Alice Johnson found your post insightful', isRead: false },
      { userId: bob.id, type: 'POST_COMMENT', actorId: carol.id, entityType: 'post', entityId: post6.id, title: 'Carol Martinez commented on your post', body: 'This applies to design interviews too...', isRead: false },
    ],
  });
  console.log('✓ Created 15 notifications');

  // ═══════════════════════════════════════════════════════
  // 12. COURSES
  // ═══════════════════════════════════════════════════════
  const course1 = await prisma.course.create({
    data: {
      title: 'React Fundamentals to Advanced Patterns',
      slug: 'react-fundamentals-advanced',
      description: 'Master React from the ground up. Learn hooks, context, server components, performance optimization, and advanced patterns used in production applications.',
      coverUrl: 'https://api.dicebear.com/7.x/shapes/svg?seed=ReactCourse',
      instructorName: 'Alice Johnson',
      level: 'INTERMEDIATE',
      duration: 480,
      category: 'Frontend Development',
      tags: ['React', 'JavaScript', 'TypeScript', 'Web Development'],
      isFree: false,
      price: 49.99,
      isPublished: true,
      enrollCount: 234,
      rating: 4.8,
      lessons: {
        createMany: {
          data: [
            { title: 'Introduction to React', content: 'Welcome to the course! In this lesson, we\'ll cover what React is and why it\'s popular.', duration: 15, sortOrder: 1, isFree: true },
            { title: 'JSX and Components', content: 'Learn about JSX syntax and how to create functional components.', duration: 25, sortOrder: 2, isFree: true },
            { title: 'State and Props', content: 'Understanding React\'s data flow with state and props.', duration: 30, sortOrder: 3 },
            { title: 'Hooks Deep Dive', content: 'Master useState, useEffect, useRef, useMemo, useCallback, and custom hooks.', duration: 45, sortOrder: 4 },
            { title: 'Context API & State Management', content: 'Global state with Context, and when to use external state managers.', duration: 35, sortOrder: 5 },
            { title: 'React Server Components', content: 'The future of React: server components, streaming, and Suspense.', duration: 40, sortOrder: 6 },
            { title: 'Performance Optimization', content: 'React.memo, code splitting, lazy loading, and profiling.', duration: 35, sortOrder: 7 },
            { title: 'Advanced Patterns', content: 'Compound components, render props, HOCs, and custom hooks patterns.', duration: 40, sortOrder: 8 },
            { title: 'Testing React Applications', content: 'Unit testing with Jest and React Testing Library.', duration: 30, sortOrder: 9 },
            { title: 'Building a Real Project', content: 'Put it all together by building a full-featured application.', duration: 60, sortOrder: 10 },
          ],
        },
      },
    },
  });

  const course2 = await prisma.course.create({
    data: {
      title: 'Machine Learning for Software Engineers',
      slug: 'ml-for-software-engineers',
      description: 'A practical introduction to machine learning designed specifically for software engineers. No PhD required — just bring your coding skills.',
      coverUrl: 'https://api.dicebear.com/7.x/shapes/svg?seed=MLCourse',
      instructorName: 'Dave Chen',
      level: 'BEGINNER',
      duration: 600,
      category: 'AI & Machine Learning',
      tags: ['Machine Learning', 'Python', 'Data Science', 'AI'],
      isFree: true,
      isPublished: true,
      enrollCount: 567,
      rating: 4.9,
      lessons: {
        createMany: {
          data: [
            { title: 'What is Machine Learning?', content: 'Overview of ML concepts and where it fits in the software landscape.', duration: 20, sortOrder: 1, isFree: true },
            { title: 'Python for ML', content: 'Essential Python libraries: NumPy, Pandas, Scikit-learn, Matplotlib.', duration: 40, sortOrder: 2, isFree: true },
            { title: 'Supervised Learning', content: 'Linear regression, logistic regression, decision trees, and random forests.', duration: 50, sortOrder: 3 },
            { title: 'Feature Engineering', content: 'The art and science of creating good features from raw data.', duration: 35, sortOrder: 4 },
            { title: 'Model Evaluation', content: 'Metrics, cross-validation, and avoiding common pitfalls.', duration: 30, sortOrder: 5 },
            { title: 'Neural Networks Basics', content: 'From perceptrons to multi-layer networks with PyTorch.', duration: 45, sortOrder: 6 },
            { title: 'Deep Learning in Practice', content: 'CNNs, RNNs, and Transformers explained simply.', duration: 50, sortOrder: 7 },
            { title: 'ML in Production', content: 'Deploying models, monitoring drift, and MLOps best practices.', duration: 40, sortOrder: 8 },
          ],
        },
      },
    },
  });

  const course3 = await prisma.course.create({
    data: {
      title: 'Kubernetes Mastery: From Zero to Production',
      slug: 'kubernetes-mastery',
      description: 'Everything you need to know to run production Kubernetes clusters confidently. Covers deployment strategies, scaling, monitoring, security, and cost optimization.',
      coverUrl: 'https://api.dicebear.com/7.x/shapes/svg?seed=K8sCourse',
      instructorName: 'Frank Kumar',
      level: 'ADVANCED',
      duration: 720,
      category: 'DevOps & Infrastructure',
      tags: ['Kubernetes', 'Docker', 'DevOps', 'Cloud'],
      isFree: false,
      price: 79.99,
      isPublished: true,
      enrollCount: 189,
      rating: 4.7,
      lessons: {
        createMany: {
          data: [
            { title: 'Kubernetes Architecture', content: 'Understanding the control plane, nodes, and core concepts.', duration: 30, sortOrder: 1, isFree: true },
            { title: 'Pods, Deployments, and Services', content: 'The building blocks of Kubernetes applications.', duration: 40, sortOrder: 2 },
            { title: 'ConfigMaps, Secrets, and Volumes', content: 'Managing configuration and persistent data.', duration: 35, sortOrder: 3 },
            { title: 'Networking Deep Dive', content: 'Service mesh, ingress controllers, and network policies.', duration: 45, sortOrder: 4 },
            { title: 'Autoscaling Strategies', content: 'HPA, VPA, Cluster Autoscaler, and Karpenter.', duration: 40, sortOrder: 5 },
            { title: 'Security Best Practices', content: 'RBAC, pod security, network policies, and secrets management.', duration: 45, sortOrder: 6 },
            { title: 'Monitoring & Observability', content: 'Prometheus, Grafana, and distributed tracing.', duration: 40, sortOrder: 7 },
            { title: 'Cost Optimization', content: 'Practical tips to reduce your K8s bill by 50%+ .',duration: 35, sortOrder: 8 },
            { title: 'CI/CD with Kubernetes', content: 'GitOps, ArgoCD, and deployment strategies.', duration: 40, sortOrder: 9 },
          ],
        },
      },
    },
  });

  // ─── Course Enrollments ────────────────────────────────
  await prisma.courseEnrollment.createMany({
    data: [
      { userId: dave.id, courseId: course1.id, progress: 60 },
      { userId: frank.id, courseId: course1.id, progress: 30 },
      { userId: alice.id, courseId: course2.id, progress: 45 },
      { userId: frank.id, courseId: course2.id, progress: 80 },
      { userId: alice.id, courseId: course3.id, progress: 20 },
      { userId: dave.id, courseId: course3.id, progress: 10 },
    ],
  });
  console.log('✓ Created 3 courses with lessons and 6 enrollments');

  // ═══════════════════════════════════════════════════════
  // 13. PORTFOLIO ITEMS
  // ═══════════════════════════════════════════════════════
  await prisma.portfolioItem.createMany({
    data: [
      { userId: alice.id, title: 'API Gateway v3.0', description: 'High-performance API gateway handling 100K+ RPM with built-in caching and rate limiting.', type: 'code', url: 'https://github.com/technova/api-gateway', sortOrder: 1 },
      { userId: alice.id, title: 'Real-time Collaboration Engine', description: 'WebSocket-based real-time editing system supporting 10K concurrent users.', type: 'code', url: 'https://github.com/alicejohnson/collab-engine', sortOrder: 2 },
      { userId: carol.id, title: 'Figma Design System', description: 'Comprehensive design system with 200+ components used by 50+ teams.', type: 'design', url: 'https://www.figma.com/community/file/design-system', sortOrder: 1 },
      { userId: carol.id, title: 'Accessibility Audit Tool', description: 'Open-source tool for automated accessibility auditing of web applications.', type: 'code', url: 'https://github.com/carolmartinez/a11y-audit', sortOrder: 2 },
      { userId: dave.id, title: 'Few-Shot Learning Framework', description: 'Research framework for few-shot learning experiments, published at NeurIPS 2021.', type: 'code', url: 'https://github.com/davechen/few-shot-framework', sortOrder: 1 },
      { userId: frank.id, title: 'K8s Cost Optimizer', description: 'Open-source Kubernetes cost optimization toolkit. 2.5K GitHub stars.', type: 'code', url: 'https://github.com/frankkumar/k8s-cost-optimizer', sortOrder: 1 },
    ],
  });
  console.log('✓ Created 6 portfolio items');

  // ═══════════════════════════════════════════════════════
  // 14. RECOMMENDATIONS
  // ═══════════════════════════════════════════════════════
  await prisma.recommendation.createMany({
    data: [
      { authorId: bob.id, recipientId: alice.id, relationship: 'Worked together at a previous company', text: 'Alice is one of the most talented engineers I\'ve had the pleasure of recruiting for. Her technical depth in React and distributed systems is matched only by her ability to mentor and lift up those around her. Any team would be lucky to have her.', isVisible: true },
      { authorId: dave.id, recipientId: alice.id, relationship: 'Collaborated on open-source projects', text: 'Alice\'s code quality and architectural thinking are exceptional. She reviewed several of my PRs and provided insights that fundamentally improved my approach to system design. A true 10x engineer, not because she codes fast, but because she makes everyone around her better.', isVisible: true },
      { authorId: alice.id, recipientId: dave.id, relationship: 'Collaborated at tech events', text: 'Dave is a brilliant ML engineer who has the rare ability to explain complex concepts simply. His work on few-shot learning was groundbreaking, and he\'s always willing to help others learn. Highly recommended for any AI/ML role.', isVisible: true },
      { authorId: alice.id, recipientId: frank.id, relationship: 'Worked on shared infrastructure', text: 'Frank was instrumental in setting up our CI/CD pipeline and Kubernetes infrastructure. His deep expertise in DevOps and willingness to share knowledge through documentation and mentoring make him an invaluable team member.', isVisible: true },
      { authorId: eva.id, recipientId: bob.id, relationship: 'Bob recruited for CloudScale', text: 'Bob is the best technical recruiter I\'ve worked with. He genuinely understands engineering roles and always finds candidates who are both technically strong and culturally aligned. He filled three critical roles for us in record time.', isVisible: true },
    ],
  });
  console.log('✓ Created 5 recommendations');

  // ═══════════════════════════════════════════════════════
  // 15. BADGES
  // ═══════════════════════════════════════════════════════
  const badges = await Promise.all([
    prisma.badge.create({ data: { name: 'Rising Star', description: 'Joined ProConnect and completed their profile', iconUrl: '⭐', category: 'profile', criteria: { type: 'profile_completion', threshold: 100 } } }),
    prisma.badge.create({ data: { name: 'Thought Leader', description: 'Published 10+ posts with high engagement', iconUrl: '💡', category: 'content', criteria: { type: 'post_count', threshold: 10 } } }),
    prisma.badge.create({ data: { name: 'Super Connector', description: 'Made 100+ connections', iconUrl: '🤝', category: 'networking', criteria: { type: 'connection_count', threshold: 100 } } }),
    prisma.badge.create({ data: { name: 'Lifelong Learner', description: 'Completed 5 courses', iconUrl: '📚', category: 'learning', criteria: { type: 'course_completion', threshold: 5 } } }),
    prisma.badge.create({ data: { name: 'Community Builder', description: 'Created and grew a group to 50+ members', iconUrl: '🏗️', category: 'community', criteria: { type: 'group_size', threshold: 50 } } }),
  ]);

  await prisma.userBadge.createMany({
    data: [
      { userId: alice.id, badgeId: badges[0].id },
      { userId: alice.id, badgeId: badges[1].id },
      { userId: bob.id, badgeId: badges[0].id },
      { userId: bob.id, badgeId: badges[2].id },
      { userId: carol.id, badgeId: badges[0].id },
      { userId: dave.id, badgeId: badges[0].id },
      { userId: dave.id, badgeId: badges[3].id },
      { userId: eva.id, badgeId: badges[0].id },
      { userId: eva.id, badgeId: badges[1].id },
      { userId: frank.id, badgeId: badges[0].id },
    ],
  });
  console.log('✓ Created 5 badges and 10 user badges');

  // ═══════════════════════════════════════════════════════
  // 16. PROFILE VIEWS
  // ═══════════════════════════════════════════════════════
  await prisma.profileView.createMany({
    data: [
      { viewerId: bob.id, viewedId: alice.id, createdAt: new Date('2026-02-25') },
      { viewerId: carol.id, viewedId: alice.id, createdAt: new Date('2026-02-26') },
      { viewerId: dave.id, viewedId: alice.id, createdAt: new Date('2026-02-27') },
      { viewerId: alice.id, viewedId: dave.id, createdAt: new Date('2026-02-25') },
      { viewerId: frank.id, viewedId: dave.id, createdAt: new Date('2026-02-26') },
      { viewerId: alice.id, viewedId: eva.id, createdAt: new Date('2026-02-27') },
      { viewerId: bob.id, viewedId: eva.id, createdAt: new Date('2026-02-28') },
      { viewerId: null, viewedId: alice.id, createdAt: new Date('2026-02-28') }, // anonymous view
    ],
  });
  console.log('✓ Created 8 profile views');

  // ═══════════════════════════════════════════════════════
  console.log('\n🎉 Database seeded successfully!\n');
  console.log('Demo accounts (password: Password123!):');
  console.log('  alice.johnson@proconnect.com  — Senior Engineer');
  console.log('  bob.smith@proconnect.com      — Technical Recruiter');
  console.log('  carol.martinez@proconnect.com — Product Designer');
  console.log('  dave.chen@proconnect.com      — ML Engineer');
  console.log('  eva.williams@proconnect.com   — CEO/Founder');
  console.log('  frank.kumar@proconnect.com    — DevOps Lead');
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
