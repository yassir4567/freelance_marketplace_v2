<?php

namespace App\Http\Controllers;

use App\Http\Requests\UpdateFreelancerProfileRequest;
use App\Http\Resources\FreelancerProfileResource;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use RuntimeException;


class FreelancerProfileController extends Controller
{
    public function show(Request $request)
    {
        $freelancer = $request->user();

        $freelancer->load(["freelancer", "freelancer.category", "freelancer.skills"]);

        return (new FreelancerProfileResource($freelancer))->additional([
            'success' => true,
            'message' => "Freelancer profile retreived successfully"
        ]);
    }

    public function update(UpdateFreelancerProfileRequest $request)
    {
        $validated = $request->validated();

        $userFreelancer = $request->user();

        $oldAvatar = $userFreelancer->avatar;
        $newAvatar = null;

        if ($request->hasFile('avatar')) {
            $newAvatar = $request->file('avatar')->store('profiles', 'public');
            if (!$newAvatar) {
                throw new RuntimeException("Avatar uploaded failed");
            }
        }

        $userRecordData = [
            'firstName' => $validated['firstName'],
            'lastName' => $validated['lastName'],
            'country' => $validated['country'],
            'city' => $validated['city'],
            'phone' => $validated['phone'],
        ];

        if ($newAvatar) {
            $userRecordData['avatar'] = $newAvatar;
        }

        $freelancerRecordData = [
            'bio' => $validated['bio'],
            'title' => $validated['title'],
            'portfolioUrl' => $validated['portfolioUrl'],
            'yearsOfExperience' => $validated['yearsOfExperience'],
            'category_id' => $validated['category']
        ];

        try {
            DB::transaction(function () use (
                $userFreelancer,
                $userRecordData,
                $freelancerRecordData,
                $validated,
            ) {

                $userFreelancer->update($userRecordData);
                $userFreelancer->freelancer->update($freelancerRecordData);
                $userFreelancer->freelancer->skills()->sync($validated['skills']);
            });
        } catch (\Throwable $e) {
            if ($newAvatar) {
                Storage::disk('public')->delete($newAvatar);
            }

            throw $e;
        }

        if (
            $newAvatar
            && $oldAvatar
            && Storage::disk('public')->exists($oldAvatar)
        ) {
            Storage::disk('public')->delete($oldAvatar);
        }

        $userFreelancer->refresh()->load([
            'freelancer',
            'freelancer.category',
            'freelancer.skills'
        ]);

        return (new FreelancerProfileResource($userFreelancer))->additional([
            'success' => true,
            'message' => "Freelancer profile updated successfully"
        ]);
    }
}
