import React from 'react'
import { Card, CardContent, CardHeader } from './Card'
import { Button } from './Button'
import { Heart, X } from 'lucide-react'

interface ProfileCardProps {
  name: string
  age: number
  bio: string
  image?: string
  onLike?: () => void
  onPass?: () => void
  className?: string
}

const ProfileCard: React.FC<ProfileCardProps> = ({
  name,
  age,
  bio,
  image = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=600&fit=crop&crop=face',
  onLike,
  onPass,
  className
}) => {
  return (
    <Card className={`w-full max-w-sm mx-auto ${className}`}>
      <CardHeader className="p-0">
        <div className="relative h-80 bg-gray-200 rounded-t-lg overflow-hidden">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm rounded-full px-3 py-1">
            <span className="text-sm font-medium">{age}</span>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-6">
        <div className="space-y-4">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">{name}</h3>
            <p className="text-gray-600 mt-2">{bio}</p>
          </div>
          
          <div className="flex space-x-3">
            <Button
              variant="outline"
              size="lg"
              onClick={onPass}
              className="flex-1 border-red-200 text-red-600 hover:bg-red-50"
            >
              <X className="w-5 h-5 mr-2" />
              Pass
            </Button>
            <Button
              size="lg"
              onClick={onLike}
              className="flex-1 bg-pink-500 hover:bg-pink-600 text-white"
            >
              <Heart className="w-5 h-5 mr-2" />
              Like
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default ProfileCard
