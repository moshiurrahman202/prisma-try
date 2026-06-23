
import { prisma } from "./lib/prisma";

async function main() {
  // Create a new user with a post
  // const user = await prisma.user.create({
  //   data: {
  //     name: "Alice",
  //     email: "alice3@prisma.io",
  //     posts: {
  //       create: {
  //         title: "Hello World 3",
  //         content: "This is my tharde post!",
  //         published: true,
  //       },
  //     },
  //   },
  //   include: {
  //     posts: true,
  //   },
  // });
  // console.log("Created user:", user);
  const neqPost = await prisma.post.create({
    data: {
      authorId: 1,
      title: "this is title for first user!",
      content: "this is dumi content",
      published: true,
    }
  });
  console.log("create post => ", neqPost);
  

  // Fetch all users with their posts
  const allUsers = await prisma.user.findMany({
    include: {
      posts: true,
    },
  });
  console.log("All users:", JSON.stringify(allUsers, null, 2));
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