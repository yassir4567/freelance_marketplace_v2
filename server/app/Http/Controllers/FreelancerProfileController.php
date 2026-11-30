<?php

namespace App\Http\Controllers;

use App\Http\Resources\FreelancerProfileResource;
use Illuminate\Http\Request;

class FreelancerProfileController extends Controller
{
    public function show(Request $request)
    {
        $freelancer = $request->user();

        $freelancer->load(["freelancer" , "freelancer.category", "freelancer.skills"]);

        return (new FreelancerProfileResource($freelancer))->additional([
            'success' => true,
            'message' => "Freelancer profile retreived successfully"
        ]);
    }

}
