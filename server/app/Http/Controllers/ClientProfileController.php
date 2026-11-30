<?php

namespace App\Http\Controllers;

use App\Http\Requests\UpdateClientProfileRequest;
use App\Http\Resources\Profile\ClientProfileResource;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use RuntimeException;

class ClientProfileController extends Controller
{

    public function show(Request $request)
    {
        $client = $request->user();

        return (new ClientProfileResource($client))->additional([
            'success' => true,
            'message' => "Client profile retreived successfully"
        ]);
    }

    public function update(UpdateClientProfileRequest $request)
    {
        $client = $request->user();
        $validated = $request->validated();
        $oldAvatar = $client->avatar;
        $newAvatar = null;

        if ($request->hasFile('avatar')) {
            $newAvatar = $request->file('avatar')->store('profiles', 'public');
            if (!$newAvatar) {
                throw new RuntimeException("Avatar uploaded failed");
            }
            $validated['avatar'] = $newAvatar;
        }

        try {
            $client->update($validated);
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

        return (new ClientProfileResource($client))->additional([
            'success' => true,
            'message' => 'Client profile updated successfully',
        ]);
    }
}
