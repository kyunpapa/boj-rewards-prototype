// Default content. Used when Supabase is not set up yet or can't be reached.
// The same rows are seeded into Supabase by supabase/schema.sql.
window.BOJ_DEFAULT = {
  copy: {
    announcement: 'Save big on bestsellers & exclusive sets',
    hero_eyebrow: 'Members Only',
    hero_title: 'Welcome to BOJ Rewards',
    hero_body: 'Earn gems every time you shop. Redeem them for full-sized skincare, discounts & gifts.',
    hero_cta_primary: 'Sign Up',
    hero_cta_secondary: 'Sign In',
    how_title: 'How It Works',
    tiers_title: 'VIP Tiers',
    earn_title: 'Ways to Earn Gems',
    redeem_title: 'Redeem for Rewards',
    redeem_cta: 'Redeem Now',
    savings_title: 'Convert Your Gems',
    savings_sub: '80 Gems = $5 Off',
    savings_body: 'Turn your gems into a discount code at checkout.',
    refer_eyebrow: 'Refer a Friend',
    refer_title: 'Give 20% Off, Get 150 Gems',
    refer_body: 'Refer friends and they’ll get 20% off. Plus, you get 150 bonus gems.',
    refer_cta_primary: 'Join',
    refer_cta_secondary: 'Sign In',
    faq_title: 'Frequently Asked Questions'
  },

  // section, sort, title, value, body, icon, cta
  items: [
    // HOW IT WORKS
    { section: 'steps', sort: 1, value: '01', title: 'Sign Up', body: 'Get 50 gems as soon as you join.' },
    { section: 'steps', sort: 2, value: '02', title: 'Earn Gems', body: 'Shop more, earn more.' },
    { section: 'steps', sort: 3, value: '03', title: 'Redeem Gems', body: 'Get full-sized skincare and exclusive deals.' },

    // VIP TIERS (body = one benefit per line)
    { section: 'tiers', sort: 1, title: 'Amber', value: 'Sign up', icon: 'amber',
      body: 'Early Access to Launches' },
    { section: 'tiers', sort: 2, title: 'Jade', value: 'After spending $300', icon: 'jade',
      body: 'Tier Upgrade Bonus: 100 Gems\nEarly Access to Launches' },
    { section: 'tiers', sort: 3, title: 'Pearl', value: 'After spending $600', icon: 'pearl',
      body: 'Tier Upgrade Bonus: 200 Gems\nEarly Access to Launches' },
    { section: 'tiers', sort: 4, title: 'Sapphire', value: 'After spending $1,000', icon: 'sapphire',
      body: 'Tier Upgrade Bonus: 300 Gems\nEarly Access to Launches\nAnnual VIP Gift' },

    // WAYS TO EARN (body = hover text, cta = hover button)
    { section: 'earn', sort: 1, value: '50 Gems', title: 'Join Program', icon: 'user',
      body: 'Create an account and get 50 gems right away.', cta: 'Sign Up' },
    { section: 'earn', sort: 2, value: '1 Gem per $1', title: 'Place an Order', icon: 'bag',
      body: 'Earn 1 gem for every $1 you spend.', cta: 'Shop Now' },
    { section: 'earn', sort: 3, value: 'Up to 150 Gems', title: 'Write a Review', icon: 'star',
      body: 'Share how a product worked for you.', cta: 'Write a Review' },
    { section: 'earn', sort: 4, value: '150 Gems', title: 'Refer a Friend', icon: 'friends',
      body: 'Your friend gets 20% off, you get 150 gems.', cta: 'Refer Now' },
    { section: 'earn', sort: 5, value: '25 Gems', title: 'Follow on TikTok', icon: 'tiktok',
      body: 'Follow @beautyofjoseon on TikTok.', cta: 'Follow' },
    { section: 'earn', sort: 6, value: '25 Gems', title: 'Follow on Instagram', icon: 'instagram',
      body: 'Follow @beautyofjoseon on Instagram.', cta: 'Follow' },
    { section: 'earn', sort: 7, value: '150 Gems', title: 'Birthday Gems', icon: 'cake',
      body: 'Add your birthday and get 150 gems on the day.', cta: 'Add Birthday' },
    { section: 'earn', sort: 8, value: '50 Gems', title: 'Join BOJ Newsletter', icon: 'mail',
      body: 'Get launches and offers in your inbox.', cta: 'Subscribe' },

    // REDEEM (pictograms)
    { section: 'redeem', sort: 1, title: 'Free Revive Eye Cream 30ml', value: '400 Gems', icon: 'gift' },
    { section: 'redeem', sort: 2, title: 'Free Glow Serum 60ml', value: '600 Gems', icon: 'gift' },
    { section: 'redeem', sort: 3, title: '10% Off', value: '300 Gems', icon: 'coupon' },
    { section: 'redeem', sort: 4, title: '15% Off', value: '500 Gems', icon: 'coupon' },
    { section: 'redeem', sort: 5, title: '20% Off', value: '800 Gems', icon: 'coupon' },

    // CONVERT (multiples of 80 Gems = $5 — confirm policy)
    { section: 'savings', sort: 1, value: '$5 Off', title: '80 Gems' },
    { section: 'savings', sort: 2, value: '$10 Off', title: '160 Gems' },
    { section: 'savings', sort: 3, value: '$15 Off', title: '240 Gems' },

    // FAQ
    { section: 'faq', sort: 1, title: 'What is the BOJ Rewards Program?',
      body: 'The BOJ Rewards Program is our way of showing appreciation to our valued customers. By participating, you can earn Gems with every purchase, which can be redeemed for special discounts, exclusive products, free shipping, and more. As you collect Gems and advance through tiers, you unlock even greater rewards!' },
    { section: 'faq', sort: 2, title: 'Can I get Gems from my past orders before signing up?',
      body: 'Gems are only credited from the moment you officially join our rewards program. Once enrolled, you’ll start earning Gems on all future purchases.' },
    { section: 'faq', sort: 3, title: 'How do I join the rewards program?',
      body: 'Click “Sign Up” at the top of this page and complete the sign-up. You’ll receive 50 Gems right away.' },
    { section: 'faq', sort: 4, title: 'What benefits come with tier upgrades?',
      body: 'Extra Birthday Gems: Celebrate your special day with extra Gems, which increase as you move up the tiers. Exclusive Merchandise and More: Pearl and Sapphire tier members gain access to exclusive merchandise. Pearl & Sapphire members also receive an annual special gift.' },
    { section: 'faq', sort: 5, title: 'Does my tier expire?',
      body: 'At the end of 12 months after achieving your current VIP tier, we will review whether the required spending amount was met over the past year to maintain your status. If not, you may be moved to a lower VIP tier.' },
    { section: 'faq', sort: 6, title: 'Can I use more than one redeemed code per order?',
      body: 'No. Each order accepts only one redeemed code. Once a redeemed code has been used, it cannot be reused or applied to any other order.' }
  ]
};
