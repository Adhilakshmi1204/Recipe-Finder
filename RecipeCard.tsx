import React from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Share2, Play } from "lucide-react";
import { Recipe, useRecipes } from "@/context/RecipesContext";
import { Link } from "react-router-dom";

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  const { toggleLike, markViewed } = useRecipes();

  function onShare(e: React.MouseEvent) {
    e.preventDefault();
    const url = recipe.videoUrl || window.location.href;
    const data = {
      title: recipe.title,
      text: `Check out this recipe: ${recipe.title}`,
      url,
    };
    if (navigator.share) {
      navigator.share(data).catch(() => {});
    } else {
      navigator.clipboard.writeText(url).catch(() => {});
      alert("Link copied to clipboard");
    }
  }

  function onWatch(e: React.MouseEvent) {
    e.preventDefault();
    markViewed(recipe.id);
    if (recipe.videoUrl)
      window.open(recipe.videoUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <Link to={`/recipe/${recipe.id}`} className="block">
      <Card
        className="overflow-hidden border-0 shadow-lg transition-transform transform hover:scale-105 rounded-3xl h-full"
        style={{ backgroundColor: recipe.bgColor }}
      >
        <div className="aspect-[16/9] w-full overflow-hidden">
          <img
            src={recipe.image}
            className="w-full h-full object-cover"
            alt={recipe.title}
          />
        </div>
        <div className="p-4 flex flex-col">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-slate-900">{recipe.title}</h3>
              <p className="text-sm text-slate-500">{recipe.description}</p>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge
              variant="secondary"
              className="rounded-full bg-white/70 text-slate-600 border-slate-200"
            >
              {recipe.category}
            </Badge>
          </div>
          <div className="mt-4 flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2">
              <Button
                onClick={(e) => {
                  e.preventDefault();
                  toggleLike(recipe.id);
                }}
                variant="secondary"
                className="rounded-xl"
              >
                <Heart
                  className={recipe.liked ? "fill-primary text-primary" : ""}
                />
                Like
              </Button>
              <Button
                onClick={onShare}
                variant="secondary"
                className="rounded-xl"
              >
                <Share2 />
                Share
              </Button>
            </div>
            <Button onClick={onWatch} className="rounded-xl">
              <Play />
              Watch Recipe
            </Button>
          </div>
        </div>
      </Card>
    </Link>
  );
}