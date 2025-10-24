import EnhancedHero from '@/components/EnhancedHero';
import LatestUpdates from '@/components/LatestUpdates';
import MissionVisionRoadmap from '@/components/MissionVisionRoadmap';
import LiveUpdates from '@/components/LiveUpdates';
import EventAnnouncements from '@/components/EventAnnouncements';
import StoriesFromGaza from '@/components/StoriesFromGaza';
import TikTokVideos from '@/components/TikTokVideos';
import YouTubeVideos from '@/components/YouTubeVideos';
import SupporterOrganizations from '@/components/SupporterOrganizations';
import { getAllBlogPosts } from '@/lib/blogService';

// Switch to dynamic rendering to ensure fresh data
export const dynamic = 'force-dynamic';

const HomePage = async () => {
  const posts = await getAllBlogPosts();
  
  return (
    <div className="min-h-screen">
      <LiveUpdates />
      <EnhancedHero />
      <MissionVisionRoadmap />
      <EventAnnouncements />
      <StoriesFromGaza />
      <TikTokVideos />
      <YouTubeVideos />
      <SupporterOrganizations />
      <LatestUpdates posts={posts} />
    </div>
  );
};

export default HomePage;