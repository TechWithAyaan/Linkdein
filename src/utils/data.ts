export type PostType = {
  author: string;
  headline: string;
  time: string;
  connection: string;
  avatarUrl: string;
  content: string;
  imageUrl: string | null;
  likes: number;
  comments: number;
  reposts: number;
};
export const samplePosts: PostType[] = [
{
  author: "Frank Lee",
  headline: "Co-founder of Inari (YC S23). Formerly Dapper Labs, Opendoor",
  time: "2h",
  connection: "2nd",
  avatarUrl: "https://picsum.photos/48/48?random=1",
  content: `I know I'm late but this might be the best thread from r/ProductManagement that went viral in the last week (377 upvotes and 105 comments 👀) and a potential alternative path for prototyping for PMs.
OpenAI's new DALL-E 3 image model shipped a step-function change with generating high-quality images and designs and improved instruction following.
Yes we all know we can generate Ghibli images, but IMO we've totally underestimated its ability to prototype user flows, mockups, and simple UI components.`,
  imageUrl: "https://picsum.photos/550/300?random=10",
  likes: 123,
  comments: 15,
  reposts: 8
},
{
  author: "Jane Doe",
  headline: "Software Engineer at TechCorp | Building the future",
  time: "5h",
  connection: "1st",
  avatarUrl: "https://picsum.photos/48/48?random=2",
  content: `Excited to share that our team just launched a new feature! 🎉 It's been a lot of hard work, but seeing it live is incredibly rewarding. Check it out and let us know what you think! #softwaredevelopment #productlaunch #tech`,
  imageUrl: null,
  likes: 98,
  comments: 22,
  reposts: 5
},
{
  author: "AI Insights Weekly",
  headline: "Weekly Newsletter on AI Trends | 100k+ Subscribers",
  time: "1d",
  connection: "Following",
  avatarUrl: "https://picsum.photos/48/48?random=3",
  content: `This week's top AI news:
- Advancements in large language models continue to accelerate.
- Ethical considerations surrounding AI deployment remain a key discussion point.
- New tools emerge for leveraging AI in creative fields.`,
  imageUrl: "https://picsum.photos/550/250?random=11",
  likes: 540,
  comments: 67,
  reposts: 88
},
{
  author: "Marketing Maven",
  headline: "Helping businesses grow through digital marketing strategies",
  time: "3d",
  connection: "3rd+",
  avatarUrl: "https://picsum.photos/48/48?random=4",
  content: `Content is king, but distribution is queen. 👑 Don't just create great content; make sure you have a solid plan to get it in front of the right audience! What's your favorite distribution channel? #marketing #digitalmarketing #contentstrategy`,
  imageUrl: null,
  likes: 76,
  comments: 19,
  reposts: 11
}];