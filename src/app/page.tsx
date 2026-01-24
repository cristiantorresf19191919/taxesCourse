import { LevelMap } from "@/components/LevelMap";

export default function Home() {
  return (
    <div className="pb-20">
      <div className="text-center py-12">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
          Your Journey to Tax Mastery
        </h1>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto">
          Complete the workouts to level up from a Beginner to a Certified Tax Pro.
        </p>
      </div>
      
      <LevelMap />
    </div>
  );
}
