<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\File;

class UpdateClientProfileRequest extends FormRequest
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
            'avatar' => [Rule::requiredIf(fn() => !$user->avatar), File::image()->types(['jpeg', 'png', 'jpg', 'webp'])->max('3MB')]
        ];
    }
}
