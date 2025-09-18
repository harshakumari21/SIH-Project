import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Clock, Star, Play, CheckCircle, Lock } from "lucide-react";
import { EcoButton } from "@/components/ui/eco-button";
import { EcoCard, EcoCardContent, EcoCardDescription, EcoCardHeader, EcoCardTitle } from "@/components/ui/eco-card";
import { Badge } from "@/components/ui/badge";
import { ProgressRing } from "@/components/ui/progress-ring";

const lessonCategories = [
  {
    id: 1,
    title: "Climate Change Basics",
    description: "Understanding our changing planet",
    lessons: 8,
    completed: 6,
    color: "text-primary",
    bgColor: "bg-primary/10",
    icon: "🌡️"
  },
  {
    id: 2,
    title: "Renewable Energy",
    description: "Solar, wind, and clean power",
    lessons: 6,
    completed: 3,
    color: "text-accent",
    bgColor: "bg-accent/10",
    icon: "⚡"
  },
  {
    id: 3,
    title: "Ocean Conservation",
    description: "Protecting marine ecosystems",
    lessons: 5,
    completed: 0,
    color: "text-success",
    bgColor: "bg-success/10",
    icon: "🌊"
  }
];

const featuredLessons = [
  {
    id: 1,
    title: "Global Warming: Causes and Effects",
    duration: "15 min",
    difficulty: "Beginner",
    rating: 4.8,
    completed: true,
    thumbnail: "🌍",
    category: "Climate Change"
  },
  {
    id: 2,
    title: "Solar Power Revolution",
    duration: "12 min",
    difficulty: "Intermediate",
    rating: 4.9,
    completed: true,
    thumbnail: "☀️",
    category: "Renewable Energy"
  },
  {
    id: 3,
    title: "Plastic Pollution Crisis",
    duration: "18 min",
    difficulty: "Beginner",
    rating: 4.7,
    completed: false,
    thumbnail: "🌊",
    category: "Ocean Conservation"
  },
  {
    id: 4,
    title: "Wind Energy Future",
    duration: "20 min",
    difficulty: "Advanced",
    rating: 4.6,
    completed: false,
    thumbnail: "💨",
    category: "Renewable Energy"
  }
];

export default function Lessons() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4 animate-slide-up">
            🎓 Learning Hub
          </h1>
          <p className="text-muted-foreground text-lg animate-slide-up" style={{animationDelay: '0.1s'}}>
            Master environmental science through interactive lessons and earn eco-points!
          </p>
        </div>

        {/* Progress Overview */}
        <EcoCard variant="gradient" className="mb-8 animate-slide-up" style={{animationDelay: '0.2s'}}>
          <EcoCardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">Your Progress</h2>
                <p className="text-white/80 mb-4">9 out of 19 lessons completed</p>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Star className="w-5 h-5 text-yellow-300" />
                    <span className="text-white">+320 points earned</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <BookOpen className="w-5 h-5 text-white/80" />
                    <span className="text-white">3 certificates</span>
                  </div>
                </div>
              </div>
              <ProgressRing progress={47} size={120}>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">47%</div>
                  <div className="text-xs text-white/80">Complete</div>
                </div>
              </ProgressRing>
            </div>
          </EcoCardContent>
        </EcoCard>

        {/* Lesson Categories */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6">Learning Paths</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {lessonCategories.map((category, index) => (
              <EcoCard 
                key={category.id}
                hover="glow"
                className="cursor-pointer animate-bounce-in"
                style={{animationDelay: `${0.3 + index * 0.1}s`}}
              >
                <EcoCardHeader>
                  <div className={`text-4xl mb-3`}>{category.icon}</div>
                  <EcoCardTitle className="text-xl">{category.title}</EcoCardTitle>
                  <EcoCardDescription>{category.description}</EcoCardDescription>
                </EcoCardHeader>
                <EcoCardContent>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-muted-foreground">
                      {category.completed}/{category.lessons} lessons
                    </span>
                    <Badge variant={category.completed === category.lessons ? "default" : "secondary"}>
                      {Math.round((category.completed / category.lessons) * 100)}%
                    </Badge>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2 mb-4">
                    <div 
                      className={`h-2 rounded-full ${category.bgColor.replace('/10', '')}`}
                      style={{width: `${(category.completed / category.lessons) * 100}%`}}
                    />
                  </div>
                  <EcoButton variant="outline" className="w-full">
                    {category.completed === 0 ? 'Start Learning' : 'Continue'}
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </EcoButton>
                </EcoCardContent>
              </EcoCard>
            ))}
          </div>
        </div>

        {/* Featured Lessons */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Featured Lessons</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredLessons.map((lesson, index) => (
              <EcoCard 
                key={lesson.id}
                hover="lift"
                className="cursor-pointer animate-slide-up"
                style={{animationDelay: `${0.4 + index * 0.1}s`}}
              >
                <EcoCardHeader className="pb-4">
                  <div className="relative">
                    <div className="text-6xl mb-4 text-center">{lesson.thumbnail}</div>
                    {lesson.completed ? (
                      <CheckCircle className="absolute top-0 right-0 w-6 h-6 text-success" />
                    ) : (
                      <Lock className="absolute top-0 right-0 w-6 h-6 text-muted-foreground" />
                    )}
                  </div>
                  <Badge variant="secondary" className="mb-2 text-xs">
                    {lesson.category}
                  </Badge>
                  <EcoCardTitle className="text-lg leading-tight">
                    {lesson.title}
                  </EcoCardTitle>
                </EcoCardHeader>
                <EcoCardContent>
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{lesson.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <span>{lesson.rating}</span>
                    </div>
                  </div>
                  <Badge variant="outline" className="mb-4">
                    {lesson.difficulty}
                  </Badge>
                  <EcoButton 
                    variant={lesson.completed ? "outline" : "default"} 
                    className="w-full"
                    size="sm"
                  >
                    {lesson.completed ? (
                      <>Review Lesson</>
                    ) : (
                      <>
                        <Play className="mr-2 w-4 h-4" />
                        Start Lesson
                      </>
                    )}
                  </EcoButton>
                </EcoCardContent>
              </EcoCard>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}