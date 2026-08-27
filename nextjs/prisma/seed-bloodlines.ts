import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const connectionString = process.env.DATABASE_URL!.replace("mysql://", "mariadb://");
const adapter = new PrismaMariaDb(connectionString);

const prisma = new PrismaClient({ adapter });

const bloodlinesData = [
  {
    "name": "Dainichi",
    "country": "Japan",
    "description": "Famed for immense growth potential and outstanding body conformation, Dainichi genetics are the gold standard for Grand Champion Koi."
  },
  {
    "name": "Sakai",
    "country": "Japan",
    "description": "Internationally renowned for producing Kohaku and Sanke with exceptionally thick, glossy beni and pristine shiroji."
  },
  {
    "name": "Momotaro",
    "country": "Japan",
    "description": "Specializing in jumbo koi, this lineage boasts powerful frames and dynamic patterns that remain stable even at massive sizes."
  },
  {
    "name": "Omosako",
    "country": "Japan",
    "description": "The undisputed leading Shiro Utsuri bloodline globally, known for striking sumi that develops deep, lacquer-like contrast over time."
  },
  {
    "name": "Isa",
    "country": "Japan",
    "description": "A legendary Showa bloodline characterized by dynamic, wrapping sumi and bold patterns across a strong, imposing body."
  },
  {
    "name": "Hoshikin",
    "country": "Japan",
    "description": "Highly respected Kohaku lineage celebrated for its traditional, elegant patterns and incredibly vibrant, high-quality red pigmentation."
  },
  {
    "name": "Marudo",
    "country": "Japan",
    "description": "Renowned for breeding massive, voluminous koi. Their genetics emphasize structural width and impressive long-term pattern development."
  },
  {
    "name": "Marusei",
    "country": "Japan",
    "description": "A versatile and robust lineage producing excellent Gosanke as well as high-quality Hikarimono with impressive scale reticulation."
  },
  {
    "name": "Shinoda",
    "country": "Japan",
    "description": "Famous for Doitsu varieties, their genetics produce impeccable scaleless koi with sharply defined, high-contrast patterns."
  },
  {
    "name": "Torazo",
    "country": "Japan",
    "description": "One of the oldest and most respected bloodlines, producing Kohaku with extremely thick skin and classic, elegant stepping patterns."
  },
  {
    "name": "Sensuke",
    "country": "Japan",
    "description": "A highly coveted classic bloodline known for producing koi with soft, refined beni and beautifully clean white skin."
  },
  {
    "name": "Matsunosuke",
    "country": "Japan",
    "description": "World-famous for enormous growth capabilities and signature fukurin, giving the koi a distinct, glowing metallic sheen."
  },
  {
    "name": "Super Red",
    "country": "Indonesia",
    "description": "The quintessential premium Arowana lineage from Kalimantan, exhibiting intense red scales, full cheeks, and broad body structure."
  },
  {
    "name": "Chili Red",
    "country": "Indonesia",
    "description": "A highly prized Arowana bloodline displaying a distinct, bright crimson-red core with diamond-shaped scales and a prominent spoon head."
  },
  {
    "name": "Blood Red",
    "country": "Indonesia",
    "description": "Known for deep, rich mahogany-red coloration that develops intensely as the fish matures, alongside robust and thick body proportions."
  },
  {
    "name": "Crossback Golden",
    "country": "Malaysia",
    "description": "A prestigious Arowana lineage where the brilliant gold coloration crosses fully over the sixth scale level on the back."
  },
  {
    "name": "Blue Base Crossback",
    "country": "Malaysia",
    "description": "Highly sought-after genetics featuring a stunning deep blue or purple core surrounded by brilliant, high-karat gold scale rims."
  },
  {
    "name": "Highback Golden",
    "country": "Indonesia",
    "description": "A robust lineage where striking golden scales rise beautifully up to the fifth level, showcasing excellent shine and vitality."
  },
  {
    "name": "Platinum",
    "country": "Singapore",
    "description": "An incredibly rare genetic mutation producing snow-white Arowanas with a flawless, metallic platinum sheen across the entire body."
  },
  {
    "name": "Pigeon Blood",
    "country": "Thailand",
    "description": "A foundational Discus bloodline recognized for bright orange-red bodies with contrasting black peppering and brilliant blue striations."
  },
  {
    "name": "Leopard Snakeskin",
    "country": "Malaysia",
    "description": "Prized Discus genetics featuring intricate, fine-spotted patterns resembling a leopard, overlaid with distinct snakeskin facial striations."
  },
  {
    "name": "Royal Blue",
    "country": "Germany",
    "description": "A classic and majestic Discus lineage displaying a solid, rich blue base with striking red horizontal striations."
  },
  {
    "name": "Red Melon",
    "country": "Taiwan",
    "description": "A selectively bred Discus line known for an intensely solid, clean red-orange body devoid of striations or facial patterns."
  },
  {
    "name": "Blue Diamond",
    "country": "Malaysia",
    "description": "A highly stable bloodline producing Discus with a completely solid, iridescent sky-blue coloration and bright red eyes."
  },
  {
    "name": "Halfmoon",
    "country": "Thailand",
    "description": "A renowned Betta lineage bred specifically for a perfect 180-degree caudal fin spread, creating a spectacular D-shaped tail."
  },
  {
    "name": "Plakat",
    "country": "Thailand",
    "description": "A traditional short-finned Betta bloodline originating from wild fighters, now bred for incredible colors and robust, aggressive posture."
  },
  {
    "name": "Koi Betta",
    "country": "Indonesia",
    "description": "A modern marble genetic line displaying stunning, randomized patches of red, black, yellow, and cellophane, resembling a Japanese Koi."
  },
  {
    "name": "Nemo",
    "country": "Indonesia",
    "description": "A vibrant Betta lineage dominated by bright orange, yellow, and red marbled genetics, highly popular among modern collectors."
  },
  {
    "name": "Avatar",
    "country": "Thailand",
    "description": "A highly coveted dark-bodied Betta bloodline characterized by scattered, highly iridescent metallic blue or green starry scales."
  },
  {
    "name": "Kamfa",
    "country": "Thailand",
    "description": "A premium Flowerhorn lineage featuring wrapped fins, a strong nuchal hump, inset eyes, and intense red coloration."
  },
  {
    "name": "Zhen Zhu",
    "country": "Malaysia",
    "description": "The classic Pearl Flowerhorn bloodline, recognized by a large rounded head, protruding eyes, and prominent pearly spots."
  },
  {
    "name": "Golden Base",
    "country": "Thailand",
    "description": "A specialized Flowerhorn genetic line that undergoes a fading process to reveal an intense, solid yellow or red-orange body."
  },
  {
    "name": "Thai Silk",
    "country": "Thailand",
    "description": "A completely pearled Flowerhorn bloodline displaying an incredibly uniform, metallic ice-blue or platinum sheen across its entire body."
  },
  {
    "name": "Moscow Blue",
    "country": "Russia",
    "description": "A famous Guppy lineage producing completely solid, deep indigo-blue coloration from head to tail with large, flowing fins."
  },
  {
    "name": "Galaxy",
    "country": "Japan",
    "description": "An intricate Guppy bloodline featuring a complex metallic snakeskin body pattern combined with spectacular, heavily spotted fins."
  },
  {
    "name": "Full Platinum",
    "country": "Taiwan",
    "description": "A strikingly bright Guppy genetic line displaying a completely solid, luminous white-gold metallic sheen over the entire body."
  },
  {
    "name": "Japan Blue",
    "country": "Japan",
    "description": "A highly stable Guppy lineage defined by an intense, iridescent neon-blue coloration restricted strictly to the lower peduncle."
  },
  {
    "name": "Snow White",
    "country": "China",
    "description": "A beautifully refined Ranchu bloodline exhibiting a pure, unblemished matte white body with an elegantly curved, smooth back."
  },
  {
    "name": "Sakura",
    "country": "Japan",
    "description": "A premium Ranchu lineage defined by a nacreous scale type, displaying an intricate mix of soft red and translucent white."
  },
  {
    "name": "Lionchu",
    "country": "Thailand",
    "description": "A hybrid Ranchu lineage combining the deep, curved back of a Ranchu with the massive, impressive headgrowth of a Lionhead."
  }
];

async function main() {
  console.log("Starting to seed Bloodlines...");

  for (const bloodline of bloodlinesData) {
    const existing = await prisma.bloodline.findFirst({
      where: { name: bloodline.name }
    });

    if (existing) {
      console.log(`Skipping: ${bloodline.name} already exists.`);
      continue;
    }

    await prisma.bloodline.create({
      data: {
        name: bloodline.name,
        country: bloodline.country,
        description: bloodline.description,
      }
    });
    console.log(`Created: ${bloodline.name}`);
  }

  console.log("Bloodlines seeded successfully!");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
