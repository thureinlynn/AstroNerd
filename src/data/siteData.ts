export type RoutePath =
  | '/home'
  | '/recycle'
  | '/services'
  | '/contact'
  | '/products'
  | '/products/packx'
  | '/products/khint-power'
  | '/products/luukyone'
  | '/products/burmeal'
  | '/products/dropswift'
  | '/products/hosthub'
  | '/products/burma-insight'
  | '/products/ever-new-ev-group'
  | '/newsroom';

export type Language = 'en' | 'my';

export interface NavItem {
  label: string;
  myLabel: string;
  path: RoutePath;
  children?: Array<{ label: string; path: RoutePath }>;
}

export const SITE_BRAND = {
  name: 'AstroNerd',
  logoSrc: '/assets/images/header_logo_1.png',
  copyright: '© 2024 AstroNerd. All Rights Reserved.',
};

export const CONTACT_LINKS = {
  whatsapp: 'https://wa.link/zrf9pg',
  viber: 'https://msng.link/o?66626560035=vi',
  contactIllustration: '/assets/images/home_s8_i0_16.png',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', myLabel: 'ပင်မစာမျက်နှာ', path: '/home' },
  { label: 'Recycle', myLabel: 'Recycle', path: '/recycle' },
  { label: 'Services', myLabel: 'ဝန်ဆောင်မှုများ', path: '/services' },
  { label: 'Contact', myLabel: 'ဆက်သွယ်ရန်', path: '/contact' },
  {
    label: 'Products',
    myLabel: 'ထုတ်ကုန်များ',
    path: '/products',
    children: [
      { label: 'PackX', path: '/products/packx' },
      { label: 'Khint Power', path: '/products/khint-power' },
      { label: 'LuuKyone', path: '/products/luukyone' },
      { label: 'BurMeal', path: '/products/burmeal' },
      { label: 'DropSwift', path: '/products/dropswift' },
      { label: 'HostHub', path: '/products/hosthub' },
      { label: 'Burma Insight', path: '/products/burma-insight' },
      { label: 'Ever New EV Group', path: '/products/ever-new-ev-group' },
    ],
  },
  { label: 'Newsroom', myLabel: 'သတင်းများ', path: '/newsroom' },
];

export const PAGE_TITLES: Record<RoutePath, string> = {
  '/home': 'AstroNerd',
  '/recycle': 'AstroNerd - Recycle',
  '/services': 'AstroNerd - Services',
  '/contact': 'AstroNerd - Contact',
  '/products': 'AstroNerd - Products',
  '/products/packx': 'AstroNerd - PackX',
  '/products/khint-power': 'AstroNerd - Khint Power',
  '/products/luukyone': 'AstroNerd - LuuKyone',
  '/products/burmeal': 'AstroNerd - BurMeal',
  '/products/dropswift': 'AstroNerd - DropSwift',
  '/products/hosthub': 'AstroNerd - HostHub',
  '/products/burma-insight': 'AstroNerd - Burma Insight',
  '/products/ever-new-ev-group': 'AstroNerd - Ever New EV Group',
  '/newsroom': 'AstroNerd - Newsroom',
};

export const HOME_DATA = {
  heroBg: '/assets/images/home_bg_0_2.png',
  headline: 'Bringing Tech Solutions Straight to You',
  solutionsRow1: [
    {
      title: 'Website',
      image: '/assets/images/home_s2_i0_3.png',
      description:
        'At Astronerd, we work closely with you to understand your business needs and determine the best approach for creating a website that meets those needs. Whether you require a professional domain or a business-specific page, having an online presence enhances your credibility and unlocks numerous opportunities. Your website can do more than serve as a virtual brochure; it can also drive engagement, build trust, and support your business goals.',
    },
    {
      title: 'Application',
      image: '/assets/images/home_s2_i1_4.png',
      description:
        'Apps serve as essential tools that connect businesses with customers, streamlining operations and enhancing convenience. At Astronerd, we partner with you to create tailored app solutions, whether it’s a product-focused app, a management tool, or a customer engagement platform. Utilizing the latest technologies, we help you choose the right solution, from iOS and Android apps to progressive web apps (PWAs). Let’s work together to build an app that benefits your business and delivers value to your customers.',
    },
    {
      title: 'Online Store',
      image: '/assets/images/home_s2_i2_5.png',
      description:
        'Selling online is simple! At Astronerd, we create customized online stores and enhance existing platforms. Our user-friendly dashboards and tailored UI/UX designs meet your business needs. We offer seamless integrations with platforms like Facebook, allowing customers to browse and shop directly on your page. This improves the shopping experience and lets you focus on growing your business. Let us help you build an efficient and professional online store for your audience.',
    },
  ],
  solutionsRow2: [
    {
      title: 'POS',
      image: '/assets/images/home_s3_i0_6.png',
      description:
        'Regardless of your business size, a powerful Point of Sale (POS) system is essential for managing sales, inventory, and customer satisfaction effectively. These systems eliminate tedious manual record-keeping, allowing you to track sales and customer information seamlessly. At Astronerd, we help you find the right POS solution, whether enhancing an existing system or creating a custom one tailored to your needs. A well-designed POS not only saves time but also improves accuracy and boosts your sales process. Let’s work together to develop a solution that fits your business perfectly!',
    },
    {
      title: 'UI UX',
      image: '/assets/images/home_s3_i1_7.png',
      description:
        'User Interface (UI) and User Experience (UX) are crucial for creating designs that are not only visually appealing but also intuitive and efficient for users. At Astronerd, we create modern, custom designs for websites, apps, and software, ensuring they align with your business objectives. Whether you need sleek visuals or improved usability, we provide solutions that effectively impress and engage your audience.',
    },
    {
      title: 'Payment',
      image: '/assets/images/home_s3_i2_8.png',
      description:
        'At Astronerd, we simplify payment solutions to suit the needs of your business, whether you serve local customers or a global audience. Our team specializes in integrating reliable payment gateways tailored to the regions in which you operate, ensuring smooth and secure electronic transactions. We provide expert guidance to help you select the ideal system for your operations, enabling hassle-free payments for both domestic and international customers. With our solutions, your business can offer convenience and confidence with every transaction.',
    },
  ],
  appsHeading: 'Apps are in service',
  appsInService: [
    {
      name: 'LuuKyone',
      image: '/assets/images/home_s5_i0_9.png',
      href: 'https://luukyone.astronerd.me',
    },
    {
      name: 'BurMeal',
      image: '/assets/images/home_s5_i1_10.png',
      href: 'https://burmeal.astronerd.me',
    },
    {
      name: 'DropSwift',
      image: '/assets/images/home_s5_i2_11.png',
      href: 'https://dropswift.astronerd.me',
    },
    {
      name: 'Hosthub',
      image: '/assets/images/home_s5_i3_12.png',
      href: 'https://hosthub.info',
    },
    {
      name: 'Ever New',
      image: '/assets/images/home_s5_i4_13.jpg',
      href: 'https://evernew.astronerd.me',
    },
    {
      name: 'Burma Insight',
      image: '/assets/images/home_s5_i5_14.jpg',
      href: 'https://burmainsight.astronerd.me',
    },
  ],
  clientSupport: {
    title: 'Client Support',
    image: '/assets/images/home_s6_i0_15.png',
    description:
      "We commit to responding within 24 hours, ensuring timely support for urgent matters. We understand the complexity of the tech industry, so we guide our clients through essential decisions to avoid unnecessary expenses. If you're looking to enhance your business but aren’t sure where to start, we’re here to offer expert advice and support tailored to your needs",
  },
  ctaHeading: 'Are you ready to upgrade your business ?',
};

export const RECYCLE_DATA = {
  heroBg: '/assets/images/recycle_bg_0_17.png',
  heroQuote: '“Revive. Reuse. Reconnect.”',
  heroSub:
    'We turn unused laptop hard drives into high-quality external storage, giving old technology a new purpose',
  capacitySection: {
    image: '/assets/images/recycle_s2_i0_18.png',
    label: 'Capacity option',
    options: '500  GB ,  1 TB',
  },
  whatWeDo: {
    title: 'What Your Company Does',
    intro:
      'We collects unused or discarded laptop hard drives (HDDs) and repurposes them into external drives by:',
    steps: [
      'Testing and refurbishing functional HDDs.',
      'Encasing them in sleek, durable external cases.',
      'Rebranding them as eco-friendly external hard drives for consumers and small businesses.',
    ],
    image: '/assets/images/recycle_s4_i0_19.png',
  },
  environmentalFocus: {
    title: 'Environmental Focus',
    description:
      'At AstroNerd, our mission centers on sustainability and environmental responsibility. By reusing and refurbishing old laptop hard drives, we help reduce e-waste and keep valuable materials out of landfills. This approach significantly lowers the carbon footprint compared to producing new drives from scratch, while promoting the principles of a circular economy — reuse, refurbish, and recycle. Through our products and initiatives, we aim to raise awareness about responsible tech consumption and inspire a more conscious, eco-friendly approach to technology use.',
    image: '/assets/images/recycle_s5_i0_20.png',
  },
  qualityProducts: {
    title: 'Quality products',
    description:
      'We build each drive upon order to ensure quality and efficiency. Our streamlined process allows us to manufacture quickly without compromising performance. Every reused hard drive is carefully tested, then installed in a premium, durable casing sourced from trusted suppliers. This approach guarantees reliable, eco-friendly external storage that’s built to last — made fresh for you, not mass-produced.',
    image: '/assets/images/recycle_s6_i0_21.png',
  },
  gallery: [
    '/assets/images/recycle_s7_i0_22.png',
    '/assets/images/recycle_s7_i1_23.png',
  ],
};

export interface ServiceCategory {
  title: string;
  subtitle: string;
  image: string;
  columns: Array<{
    heading: string;
    items: string[];
  }>;
}

export const SERVICES_DATA = {
  pageTitle: 'Getting Services',
  categories: [
    {
      title: 'Getting services to build a website.',
      subtitle:
        'If you are going to have a website, you can choose according to your business needs and expected costs.',
      image: '/assets/images/services_s1_i0_24.png',
      columns: [
        {
          heading: 'Base',
          items: [
            'A static page that shows information that cannot be easily edited',
            'Flexible CMS (Content Management System)',
            'Front-end and back-end built as detailed required',
          ],
        },
        {
          heading: 'Visual',
          items: [
            'Using free templates for website layout',
            'Taking service to create custom UI UX',
            'Use of ready-to-use premium templates sold',
          ],
        },
        {
          heading: 'Server',
          items: [
            'Buying Domain and Hosting on your own plan',
            'Buying and using Domain and Hosting from us',
          ],
        },
      ],
    },
    {
      title: 'Application development service.',
      subtitle:
        'If the application is to be submitted, there are options that can be chosen according to business needs and expected costs.',
      image: '/assets/images/services_s4_i0_25.png',
      columns: [
        {
          heading: 'Base',
          items: [
            'iOS and Android native app',
            'A web application used by a web browser',
            'A Progressive Web App that can be used from a web browser and installed on the phone',
          ],
        },
        {
          heading: 'Visual',
          items: [
            "Outsourcing the application's layout and visual usability UI UX",
            'Taking service to create custom UI UX',
          ],
        },
        {
          heading: 'Server',
          items: [
            'Buying a Domain and Server on your own plan',
            'Buying and using a Domain and Server from us',
          ],
        },
        {
          heading: 'Others',
          items: [
            'Setting up the Admin Dashboard Desktop version',
            'Mobile UI Admin Dashboard build for exclusive use',
          ],
        },
      ],
    },
    {
      title: 'Getting services to build an online store.',
      subtitle:
        'If you plan to provide online shopping services, there are options to choose from depending on your business needs and expected costs.',
      image: '/assets/images/services_s7_i0_26.png',
      columns: [
        {
          heading: 'Base',
          items: [
            'Using popular existing platforms like Shopify',
            'Easy CMS (Content Management System)',
            'Front-end and back-end built as detailed as required',
          ],
        },
        {
          heading: 'Visual',
          items: [
            'Using free templates for website layout',
            'Taking service to create custom UI UX',
            'Use of ready-to-use premium templates sold',
          ],
        },
        {
          heading: 'Server',
          items: [
            'Buying a Domain and Server on your own plan',
            'Buying and using a Domain and Server from us',
            'Using a selection of cloud packages according to the chosen platform',
          ],
        },
        {
          heading: 'Others',
          items: [
            'Using other built-in back-end frameworks',
            'Based on the nature of your business, you can focus on building own style',
            'Mobile UI Admin Dashboard build for exclusive use',
          ],
        },
      ],
    },
  ] as ServiceCategory[],
  agreements: {
    heading: 'Project implementation and agreements',
    image: '/assets/images/services_s11_i0_27.png',
    purposeHeading: 'Ⅰ. Purpose and Scope',
    purposeText:
      'The agreement is to set forth the terms and conditions, scope of work, and responsibilities of the parties associated with their collaboration on the list below.',
    developerHeading: 'Ⅱ. Developer',
    developerItems: [
      '1. AstroNerd has the responsibility to take care of hosting setup and configurations.',
      '2.  AstroNerd is responsible for managing all server configurations, reporting, billing, updating, and all related service issues.',
      '3. You will need another service package for the current website feature and coding error after the successful transfer of hosting.',
    ],
    timelineHeading: 'Ⅲ.  Timeline and development',
    timelineText:
      'The project will begin after the contract and the first payment phase with the developer. We will deliver the beta stage of all dashboards and API in the last month of last week, push all production-level code to the cloud, and release all systems as live on month.',
    feesHeading: 'Development Fees:',
    feesText: 'The first payment is with the contract and the second payment is on the project live.',
    noteHeading: 'Ⅳ. Note :',
    notes: [
      'We can’t change the major feature flow of the app after the contract, a small UI and small feature change request of 2-hour work is possible.',
      'The entire Design of the interface must be provided by the client in the image, Link, PSD, or Figma. Reference design from open source, commercial free design from the internet is also possible.',
      'PWA apps are not native apps, and they can’t be published as a result of the Play Store or App Store.',
      'PWA apps have limitations based on non-Google supported devices ( Mi and Huawei ), in those devices, users will be redirected to the browser or some devices will open as shortcut links.',
      'Any third-party integration use of this project must be paid by the client ( Push notification, real-time service, etc.)',
      'Hosting is not included hosted Postgres Database Service, we suggest having a scalable database that is separated from hosting, and it has its pricing .',
      'There is a third-party Payment gateway . We will use that payment gateway and monthly subscription with transaction percentage by the gateway company.',
      'The client has a 1 month testing period after the project is live and delivered.',
    ],
    maintenanceHeading: 'Ⅴ. Maintenance',
    maintenanceParagraphs: [
      'After the handover process, the client can have all of the development materials like source code, server access, and other third-party tool access that is used in the project. If the client would like to continue the maintenance service, for upcoming bug fixes and feature implementation.',
      'If the feature will take more than 5 days, the client can request a separate quotation for new features. The Developer will set an alarm via email, or in person for upcoming related SDK updates, browser support, server resource usage limit, etc. This is a need for clients since web and app SDK and browser support are changing all the time.',
    ],
  },
  ctaHeading: 'Would you like to learn more about our services?',
};

export const CONTACT_DATA = {
  pageTitle: 'Contact Us',
  image: '/assets/images/contact_s1_i0_28.png',
  eastern: {
    region: 'Eastern Region',
    name: 'Thurein Lynn',
    role: 'Project Manager',
    phone: '+66 626 560 035',
    email: 'thureinlynn.mm@gmail.com',
  },
  western: {
    region: 'Western Region',
    name: 'Min Oo Kyaw Swar',
    role: 'Business Development Manager',
    phone: '+1 646 427 1460',
    email: 'sr.minswar@gmail.com',
  },
};

export interface EnterpriseClient {
  name: string;
  showTitle: boolean;
  path: RoutePath;
  image: string;
  imageWidthClass: string;
  deliverables: string[];
}

export const PRODUCTS_DATA = {
  pageTitle: 'Our clients',
  enterpriseHeading: 'Enterprise Clients',
  enterpriseClients: [
    {
      name: 'PackX',
      showTitle: true,
      path: '/products/packx',
      image: '/assets/images/products_s2_i0_29.png',
      imageWidthClass: 'w-[300px] sm:w-[365px]',
      deliverables: [
        'Progressive Web app',
        'Landing page',
        'Admin Dashboard',
        'UI UX',
        'Forward Deployment',
        'Logo and Branding',
      ],
    },
    {
      name: 'Khint Power',
      showTitle: true,
      path: '/products/khint-power',
      image: '/assets/images/products_s3_i0_30.jpg',
      imageWidthClass: 'w-[240px] sm:w-[266px]',
      deliverables: [
        'Progressive Web app',
        'Landing page',
        'Admin Dashboard',
        'UI UX',
        'Forward Deployment',
      ],
    },
    {
      name: 'LuuKyone',
      showTitle: true,
      path: '/products/luukyone',
      image: '/assets/images/products_s4_i0_31.png',
      imageWidthClass: 'w-[240px] sm:w-[266px]',
      deliverables: [
        'Progressive Web app',
        'Admin Dashboard',
        'UI UX',
        'Development',
        'Logo and Branding',
      ],
    },
    {
      name: 'BurMeal',
      showTitle: true,
      path: '/products/burmeal',
      image: '/assets/images/products_s5_i0_32.png',
      imageWidthClass: 'w-[240px] sm:w-[266px]',
      deliverables: [
        'Progressive Web app',
        'Admin Dashboard',
        'UI UX',
        'Development',
        'Logo and Branding',
      ],
    },
    {
      name: 'DropSwift',
      showTitle: true,
      path: '/products/dropswift',
      image: '/assets/images/products_s6_i0_33.png',
      imageWidthClass: 'w-[240px] sm:w-[266px]',
      deliverables: [
        'Progressive Web app',
        'Admin Dashboard',
        'UI UX',
        'Development',
        'Logo and Branding',
      ],
    },
    {
      name: 'HostHub',
      showTitle: true,
      path: '/products/hosthub',
      image: '/assets/aistudio/Gemini_Generated_Image_477efe08ff7b0490_fc7c7785.png',
      imageWidthClass: 'w-[240px] sm:w-[266px]',
      deliverables: [
        'Progressive Web app',
        'Admin Dashboard',
        'UI UX',
        'Development',
        'Logo and Branding',
      ],
    },
    {
      name: 'Burma Insight',
      showTitle: true,
      path: '/products/burma-insight',
      image: '/assets/images/home_s5_i5_14.jpg',
      imageWidthClass: 'w-[220px] sm:w-[250px]',
      deliverables: [
        'Progressive Web app',
        'Admin Dashboard',
        'UI UX',
        'Development',
        'Logo and Branding',
      ],
    },
    {
      name: 'Ever New EV Group',
      showTitle: true,
      path: '/products/ever-new-ev-group',
      image: '/assets/images/products_s7_i0_34.png',
      imageWidthClass: 'w-[240px] sm:w-[266px]',
      deliverables: [
        'Progressive Web app',
        'Admin Dashboard',
        'UI UX',
        'Development',
      ],
    },
  ] as EnterpriseClient[],
  otherHeading: 'Other Clients',
  otherClients: [
    { name: 'Sushicado', image: '/assets/images/products_s9_i0_35.jpg' },
    { name: 'LynnScape', image: '/assets/images/products_s9_i1_36.jpg' },
    { name: 'PyayThuLay', image: '/assets/images/products_s9_i2_37.png' },
    { name: 'Katana', image: '/assets/images/products_s9_i3_38.jpg' },
  ],
};

export interface ShowcaseProductDetail {
  type: 'showcase';
  name: string;
  logo: string;
  logoClass: string;
  sections: Array<{
    title: string;
    image: string;
  }>;
}

export interface LinkProductDetail {
  type: 'link';
  name: string;
  logo: string;
  logoClass: string;
  buttonLabel: string;
  externalUrl: string;
}

export type ProductDetailData = ShowcaseProductDetail | LinkProductDetail;

export const PRODUCT_DETAILS: Record<
  | '/products/packx'
  | '/products/khint-power'
  | '/products/luukyone'
  | '/products/burmeal'
  | '/products/dropswift'
  | '/products/hosthub'
  | '/products/burma-insight'
  | '/products/ever-new-ev-group',
  ProductDetailData
> = {
  '/products/packx': {
    type: 'showcase',
    name: 'PackX',
    logo: '/assets/images/products_packx_s0_i0_40.png',
    logoClass: 'w-[300px] sm:w-[365px]',
    sections: [
      {
        title: 'Progressive Web App',
        image: '/assets/images/products_packx_s1_i0_41.jpg',
      },
      {
        title: 'Landing Page',
        image: '/assets/images/products_packx_s2_i0_42.jpg',
      },
      {
        title: 'UI UX Design',
        image: '/assets/images/products_packx_s3_i0_43.png',
      },
      {
        title: 'Admin Dashboard',
        image: '/assets/images/products_packx_s4_i0_44.png',
      },
    ],
  },
  '/products/khint-power': {
    type: 'showcase',
    name: 'Khint Power',
    logo: '/assets/images/products_khint-power_s0_i0_45.jpg',
    logoClass: 'w-[300px] sm:w-[365px]',
    sections: [
      {
        title: 'Progressive Web App',
        image: '/assets/images/products_khint-power_s1_i0_46.jpg',
      },
      {
        title: 'Landing Page',
        image: '/assets/images/products_khint-power_s2_i0_47.jpg',
      },
      {
        title: 'UI UX Design',
        image: '/assets/images/products_khint-power_s3_i0_48.png',
      },
      {
        title: 'Admin Dashboard',
        image: '/assets/images/products_khint-power_s4_i0_49.png',
      },
    ],
  },
  '/products/luukyone': {
    type: 'link',
    name: 'LuuKyone',
    logo: '/assets/images/products_luukyone_s0_i0_50.png',
    logoClass: 'w-[240px] sm:w-[266px]',
    buttonLabel: 'LuuKyone',
    externalUrl: 'https://luukyone.astronerd.me',
  },
  '/products/burmeal': {
    type: 'link',
    name: 'BurMeal',
    logo: '/assets/images/products_burmeal_s0_i0_51.png',
    logoClass: 'w-[300px] sm:w-[365px]',
    buttonLabel: 'BurMeal',
    externalUrl: 'https://burmeal.astronerd.me',
  },
  '/products/dropswift': {
    type: 'link',
    name: 'DropSwift',
    logo: '/assets/images/products_dropswift_s0_i0_52.png',
    logoClass: 'w-[300px] sm:w-[365px]',
    buttonLabel: 'DropSwift',
    externalUrl: 'https://dropswift.astronerd.me',
  },
  '/products/hosthub': {
    type: 'link',
    name: 'HostHub',
    logo: '/assets/aistudio/Gemini_Generated_Image_477efe08ff7b0490_fc7c7785.png',
    logoClass: 'w-[260px] sm:w-[320px]',
    buttonLabel: 'HostHub',
    externalUrl: 'https://hosthub.info',
  },
  '/products/burma-insight': {
    type: 'link',
    name: 'Burma Insight',
    logo: '/assets/images/home_s5_i5_14.jpg',
    logoClass: 'w-[240px] sm:w-[280px]',
    buttonLabel: 'Burma Insight',
    externalUrl: 'https://burmainsight.astronerd.me',
  },
  '/products/ever-new-ev-group': {
    type: 'link',
    name: 'Ever New EV Group',
    logo: '/assets/images/products_ever-new-ev-group_s0_i0_53.png',
    logoClass: 'w-[300px] sm:w-[365px]',
    buttonLabel: 'Ever New EV Group',
    externalUrl: 'https://evernew.astronerd.me',
  },
};

export const NEWSROOM_DATA = {
  pageTitle: 'Newsroom',
  article1: {
    lead: "If you want to work in the tech industry but don't have much passion or confidence in coding, remember that tech jobs are not limited to Programmers, Developers, or Software Engineers. Software development isn't just about coding;",
    introParagraphs: [
      "it also involves data, design, and management. Even after software is developed, it still requires distribution, marketing, and support to reach users.",
      'So, if you’re not particularly interested in coding, there are many other related roles to choose from.',
    ],
    subsections: [
      {
        heading: 'Quality Assurance (QA):',
        paragraphs: [
          'The closest role might be in QA. Although QA can be simply described as testing software, it involves much more. While you may need to write test automation scripts or configurations, it’s not full-time coding. QA roles require knowledge of testing methodologies, proficiency with testing tools, domain expertise, and good communication skills.',
        ],
      },
      {
        heading: 'Design:',
        paragraphs: [
          'Another related field is design, specifically UI/UX Design. If you enjoy creative work, have a good eye for detail, and are patient enough to craft and create meticulously, this might suit you. If you’re passionate about both design and technology and want to create appealing, user-friendly interfaces for tech products or software, this is a viable option.',
          'It’s worth noting that roles like QA and design are not "easier" alternatives to coding jobs. They are equally important, require specific skills, and demand expertise. Choose these roles not because they seem easier but because they align with your interests and passions.',
        ],
      },
      {
        heading: 'Data:',
        paragraphs: [
          'Another closely related field is data. Jobs like collecting and analyzing data or creating visualizations and reports fall under this domain. You may need to write some code, become skilled in data visualization, and understand theories and technologies related to data reporting. Knowledge of database management and creating data models is often essential. While challenging, many people find their strengths in such roles.',
        ],
      },
    ],
    otherRolesHeading: 'Other Roles:',
    otherRolesIntro: 'There are also tech-adjacent roles like:',
    otherRolesList: [
      {
        bold: 'Tech Writer:',
        text: 'For those with strong writing skills, this involves creating documentation or knowledge bases.',
      },
      {
        bold: 'SCRUM Master/Developer Relations:',
        text: 'These roles involve connecting developers with management.',
      },
      {
        bold: 'Project Manager:',
        text: 'For those skilled in management and leadership, this involves overseeing projects.',
      },
      {
        bold: 'SEO/Web Master and Digital Marketing:',
        text: 'These roles require using technology to manage content and market digitally.',
      },
      {
        bold: 'Consultant:',
        text: 'For those who deeply understand software products, consulting roles can range from sales consultancy to strategic decision-making.',
      },
    ],
    closingParagraphs: [
      "While these examples don't cover general IT, hardware, network, or server-related jobs, there are plenty of tech-related opportunities out there. Depending on the region, opportunities may vary. In areas with a robust tech industry and ecosystem, there are more diverse roles and chances. Conversely, opportunities may be limited in regions where the industry is less developed.",
      'Though those around you may encourage careers like programmer or developer, remember there are many other options available. Recognizing these choices allows you to explore roles that align with your interests and strengths.',
    ],
    author: 'Author : Sayar Ko Ei Maung',
    date: '11/25/2024',
  },
  article2: {
    image: '/assets/images/newsroom_s4_i0_39.jpg',
    heading: 'What is WordPress?',
    paragraphsBeforeList: [
      'WordPress is a CMS, which stands for Content Management System. A CMS is a system that allows you to easily create websites like blogs or news websites.',
      'WordPress is an open-source software, meaning anyone can modify and use its framework. In contrast, non-open-source CMS platforms like Wix and Weebly don’t allow users to customize their framework freely; you can only use the features they provide within their restrictions.',
      'Because WordPress is open-source, developers have created new plugins (features) and themes for it. For example:',
    ],
    listItems: [
      { bold: 'WooCommerce', prefix: 'With plugins like ', suffix: ', you can build e-commerce websites.' },
      { bold: 'LearnPress', prefix: 'Using plugins like ', suffix: ', you can create e-learning platforms.' },
      {
        bold: 'OpenSea',
        prefix: 'Nowadays, even platforms resembling ',
        suffix: ' for Crypto/NFTs can be built with WordPress!',
      },
    ],
    paragraphsAfterList: [
      'The versatility of WordPress lies in its ease of use and adaptability. It can be used for almost any type of website, whether you have coding skills or not. For those with coding knowledge, WordPress can even be utilized as an MVC framework, allowing further customization. As a result, 43% of all websites worldwide are now powered by WordPress.',
      'Now you know what WordPress is and why it continues to grow in popularity. For those interested in exploring WordPress, there are videos available showing how to build a website from start to finish, as well as answering questions like, “How much does it cost to create a website?”',
    ],
    author: 'Author : LayLine Sayar',
    date: '28/5/2022',
  },
};
