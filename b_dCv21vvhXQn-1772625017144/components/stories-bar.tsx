"use client"

import { Plus } from "lucide-react"
import { stories, currentUser } from "@/lib/data"
import { UserAvatar } from "./user-avatar"

export function StoriesBar() {
  return (
    <div className="border-b border-border bg-card px-4 py-3">
      <div className="scrollbar-hide flex gap-4 overflow-x-auto">
        {/* Your Story */}
        <button className="flex flex-col items-center gap-1.5" aria-label="Hikoya qo'shish">
          <div className="relative">
            <UserAvatar name={currentUser.name} size="lg" />
            <div className="absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-card bg-gekko">
              <Plus className="h-3 w-3 text-primary-foreground" />
            </div>
          </div>
          <span className="max-w-[64px] truncate text-xs text-foreground">Siz</span>
        </button>

        {/* Other Stories */}
        {stories.map((story) => (
          <button key={story.id} className="flex flex-col items-center gap-1.5" aria-label={`${story.user.name} hikoyasi`}>
            <UserAvatar
              name={story.user.name}
              size="lg"
              hasStory
              storyViewed={story.viewed}
            />
            <span className="max-w-[64px] truncate text-xs text-foreground">
              {story.user.name.split(" ")[0]}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
