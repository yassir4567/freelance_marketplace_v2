<?php

namespace App\Http\Resources;

use Illuminate\Filesystem\FilesystemAdapter;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class FreelancerProfileResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        /** @var FilesystemAdapter $disk */
        $disk = Storage::disk('public');

        return [
            'id' => $this->id,
            'firstName' => $this->firstName,
            'lastName' => $this->lastName,
            'email' => $this->email,
            'phone' => $this->phone,
            'country' => $this->country,
            'city' => $this->city,
            'role' => $this->role,
            'avatar' => $this->avatar ? $disk->url($this->avatar) : null,
            'bio' => $this->freelancer->bio,
            'title' => $this->freelancer->title,
            'portfolioUrl' => $this->freelancer->portfolioUrl,
            'yearsOfExperience' => $this->freelancer->yearsOfExperience,
            'category' => $this->freelancer->category ? CategoryResource::make($this->freelancer->category) : null,
            'skills' => $this->freelancer->skills()->exists() ? SkillResource::collection($this->freelancer->skills) : null,
        ];
    }
}
