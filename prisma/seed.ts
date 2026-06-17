import { PrismaClient } from "@prisma/client";
import { createHash } from "crypto";

const prisma = new PrismaClient();

function hashPassword(password: string): string {
  return createHash("sha256").update(password).digest("hex");
}

async function main() {
  console.log("Cleaning database...");
  await prisma.review.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.reservation.deleteMany();
  await prisma.cateringInquiry.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.menuItem.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  console.log("Seeding users...");
  const adminPassword = hashPassword("admin123");
  const customerPassword = hashPassword("customer123");

  const admin = await prisma.user.create({
    data: {
      name: "Chef Executive",
      email: "admin@eatmore.com",
      password: adminPassword,
      role: "ADMIN",
    },
  });

  const customer = await prisma.user.create({
    data: {
      name: "John Doe",
      email: "customer@eatmore.com",
      password: customerPassword,
      role: "CUSTOMER",
      loyaltyPoints: 350,
    },
  });

  console.log("Seeding categories...");
  const categoriesData = [
    { name: "Starters", slug: "starters" },
    { name: "Mains", slug: "mains" },
    { name: "Desserts", slug: "desserts" },
    { name: "Beverages", slug: "beverages" },
    { name: "Specials", slug: "specials" },
  ];

  const categories: Record<string, any> = {};
  for (const cat of categoriesData) {
    categories[cat.slug] = await prisma.category.create({
      data: cat,
    });
  }

  console.log("Seeding menu items...");
  const menuItems = [
    // Starters
    {
      name: "Crispy Calamari",
      description: "Tender calamari rings, lightly dusted in seasoned flour, flash-fried and served with premium citrus-herb aioli and fresh lemon.",
      price: 14.99,
      imageUrl: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&q=80&w=800",
      categoryId: categories["starters"].id,
      dietaryTags: "SEAFOOD",
      isFeatured: false,
      isPopular: true,
      prepTime: 10,
    },
    {
      name: "Spicy Goat Meat Pepper Soup",
      description: "Authentic, slow-simmered, extremely aromatic and spicy Nigerian pepper soup infused with native African herbs and fresh habaneros.",
      price: 16.99,
      imageUrl: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&q=80&w=800",
      categoryId: categories["starters"].id,
      dietaryTags: "SPICY,GLUTEN_FREE",
      isFeatured: true,
      isPopular: true,
      prepTime: 15,
    },
    {
      name: "Truffle Parm Fries",
      description: "Crisp golden russet fries tossed in black truffle oil, freshly grated aged Parmesan cheese, and chopped rosemary leaves.",
      price: 9.99,
      imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800",
      categoryId: categories["starters"].id,
      dietaryTags: "VEGETARIAN",
      isFeatured: false,
      isPopular: false,
      prepTime: 8,
    },
    // Mains
    {
      name: "Royal Seafood Jollof Rice",
      description: "Premium smoky wood-fired Jollof rice enriched with jumbo tiger prawns, local white fish, seared calamari, and sweet fried plantains.",
      price: 29.99,
      imageUrl: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&q=80&w=800",
      categoryId: categories["mains"].id,
      dietaryTags: "SEAFOOD,SPICY",
      isFeatured: true,
      isPopular: true,
      prepTime: 25,
    },
    {
      name: "Grilled Aged Ribeye",
      description: "400g prime dry-aged beef ribeye steak char-grilled to order, accompanied by direct truffle compound butter and roasted garlic bulbs.",
      price: 42.99,
      imageUrl: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800",
      categoryId: categories["mains"].id,
      dietaryTags: "GLUTEN_FREE",
      isFeatured: true,
      isPopular: false,
      prepTime: 20,
    },
    {
      name: "Assorted Egusi with Pounded Yam",
      description: "Rich ground melon seed soup prepared with spinach, stockfish, shaki, beef, and goat meat, served with smooth, warm pounded yam.",
      price: 26.99,
      imageUrl: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&q=80&w=800",
      categoryId: categories["mains"].id,
      dietaryTags: "SPICY",
      isFeatured: false,
      isPopular: true,
      prepTime: 20,
    },
    {
      name: "Pan-Seared Saffron Salmon",
      description: "Fresh Atlantic salmon fillet pan-seared with crispy skin, served over cream-infused saffron risotto, grilled asparagus, and chive emulsion.",
      price: 34.99,
      imageUrl: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=800",
      categoryId: categories["mains"].id,
      dietaryTags: "SEAFOOD,GLUTEN_FREE",
      isFeatured: false,
      isPopular: false,
      prepTime: 18,
    },
    // Desserts
    {
      name: "Warm Lava Decadence",
      description: "Rich dark chocolate cake with a molten warm chocolate core, accompanied by a scoop of Madagascan vanilla bean gelato.",
      price: 11.99,
      imageUrl: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=800",
      categoryId: categories["desserts"].id,
      dietaryTags: "VEGETARIAN",
      isFeatured: false,
      isPopular: true,
      prepTime: 12,
    },
    {
      name: "Mango Passionfruit Cheesecake",
      description: "New York style baked cream cheese cake layer topped with vibrant tropical mango and passionfruit nectar glaze.",
      price: 10.99,
      imageUrl: "https://images.unsplash.com/photo-1524351199679-46cddf530c04?auto=format&fit=crop&q=80&w=800",
      categoryId: categories["desserts"].id,
      dietaryTags: "VEGETARIAN",
      isFeatured: false,
      isPopular: false,
      prepTime: 10,
    },
    // Beverages
    {
      name: "Eat More Sunset Chapman",
      description: "A premium signature Nigerian mocktail blending orange, lime, Angostura bitters, Fanta, Sprite, blackcurrant cordial, and fresh cucumber.",
      price: 8.99,
      imageUrl: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800",
      categoryId: categories["beverages"].id,
      dietaryTags: "VEGETARIAN",
      isFeatured: false,
      isPopular: true,
      prepTime: 5,
    },
    {
      name: "Organic Hibiscus Zest Tea (Zobo)",
      description: "Traditional cold-brewed crimson hibiscus tea lightly spiced with ginger, cloves, and sweet pineapple skins, sweetened with honey.",
      price: 7.99,
      imageUrl: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=800",
      categoryId: categories["beverages"].id,
      dietaryTags: "VEGAN,GLUTEN_FREE",
      isFeatured: false,
      isPopular: false,
      prepTime: 5,
    },
    // Specials
    {
      name: "Aged Tomahawk (1kg)",
      description: "Indulgent dry-aged bone-in Tomahawk steak, seared over charcoal, served with direct roasted bone marrow, garlic mash, and peppercorn sauce.",
      price: 98.99,
      imageUrl: "https://images.unsplash.com/photo-1543353071-10c8ba85a904?auto=format&fit=crop&q=80&w=800",
      categoryId: categories["specials"].id,
      dietaryTags: "GLUTEN_FREE",
      isFeatured: true,
      isPopular: true,
      prepTime: 35,
    },
  ];

  const createdItems = [];
  for (const item of menuItems) {
    const created = await prisma.menuItem.create({
      data: item,
    });
    createdItems.push(created);
  }

  console.log("Seeding blog posts...");
  const blogs = [
    {
      title: "The Art of Smoking Jollof Rice",
      slug: "art-of-smoking-jollof-rice",
      summary: "Discover the secret culinary techniques behind achieving the authentic smoky flavor that makes our Jollof Rice famous.",
      content: "Jollof Rice is more than just a dish; it is a cultural icon. The perfect Jollof is characterized by its reddish-orange color, rich tomato paste base, and most importantly, that distinct smoky aroma. In this article, Chef Executive shares the philosophy of wood-fired smoke infusion, the ratio of bell peppers to plum tomatoes, and why leaving the bottom burnt is the best part of the cook. We use seasoned hardwood logs to steam the rice under pressure, allowing the smokiness to penetrate every single grain without drying it out.",
      imageUrl: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&q=80&w=800",
      tags: "Recipes,Culinary Secrets,Cultural",
    },
    {
      title: "How Dry-Aging Elevates Our Ribeye",
      slug: "how-dry-aging-elevates-ribeye",
      summary: "Understand the scientific process of dry-aging and why our 28-day aged steak melts in your mouth.",
      content: "Dry-aging is a labor of love. Inside our state-of-the-art temperature and humidity-controlled vault, prime cuts of beef rest for exactly 28 days. During this period, natural enzymes break down the tough connective tissue, tenderizing the meat. Simultaneously, water evaporates, concentrating the beef flavor into a rich, nutty, and savory experience. We finish our steaks over high-intensity charcoal grills, sealing in these premium juices and topping it with our signature house-whipped truffle butter.",
      imageUrl: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800",
      tags: "Steakhouse,Food Science,Luxury Dining",
    },
  ];

  for (const blog of blogs) {
    await prisma.blogPost.create({
      data: blog,
    });
  }

  console.log("Seeding reviews...");
  const reviews = [
    {
      name: "Marcus Aurelius",
      rating: 5,
      comment: "The Seafood Jollof is absolutely transcendent. It rivals the best fine dining I have experienced globally.",
      menuItemId: createdItems[3].id, // Royal Seafood Jollof Rice
      approved: true,
    },
    {
      name: "Sarah Jenkins",
      rating: 5,
      comment: "Tender, perfectly spiced calamari. The citrus-herb aioli is out of this world.",
      menuItemId: createdItems[0].id, // Crispy Calamari
      approved: true,
    },
    {
      name: "Yomi Cole",
      rating: 5,
      comment: "Authentic goat meat pepper soup! Spicy enough to clear the senses and so rich in native spices.",
      menuItemId: createdItems[1].id, // Spicy Goat Meat Pepper Soup
      approved: true,
    },
  ];

  for (const rev of reviews) {
    await prisma.review.create({
      data: rev,
    });
  }

  console.log("Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
