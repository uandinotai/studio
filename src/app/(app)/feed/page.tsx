import { CreatePostForm } from '@/components/create-post-form';
import { PostCard } from '@/components/post-card';
import { currentUser, posts } from '@/lib/data';

export default function FeedPage() {
  return (
    <div className="flex flex-col h-full">
      <header className="p-4 border-b sticky top-0 bg-background/80 backdrop-blur-sm z-10 flex justify-between items-center">
        <div>
            <h1 className="text-2xl font-bold font-headline">Community Feed</h1>
            <p className="text-muted-foreground">
                See what's happening with members near you.
            </p>
        </div>
        <CreatePostForm user={currentUser} />
      </header>
      <main className="flex-1 p-4 md:p-6 overflow-auto">
        <div className="max-w-2xl mx-auto space-y-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </main>
    </div>
  );
}
