<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules\File;
use Illuminate\Validation\Rule;

class UpdateFreelancerProfileRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $user = $this->user();

        return [
            'firstName' => ['required', 'string', 'min:2', 'max:30'],
            'lastName' => ['required', 'string', 'min:2', 'max:30'],
            'phone' => ['required', 'string', "min:7", "max:20"],
            'country' => ['required', 'string', "min:2", "max:30"],
            'city' => ['required', 'string', "min:2", "max:30"],
            'avatar' => [Rule::requiredIf(fn() => !$user->avatar), "nullable", File::image()->types(['jpeg', 'png', 'jpg', 'webp'])->max('3MB')],
            'bio' => ['required', 'string', 'min:50', 'max:2000'],
            'title' => ['required', 'string', 'min:3', 'max:100'],
            'portfolioUrl' => ['required', 'url'],
            'yearsOfExperience' => ['required', 'integer', 'min:0', 'max:80'],
            'category' => ['required', 'integer', 'exists:categories,id'],
            'skills' => ['required', 'array', 'min:1'],
            'skills.*' => ['required', 'integer', 'distinct', 'exists:skills,id']
        ];
    }
}
