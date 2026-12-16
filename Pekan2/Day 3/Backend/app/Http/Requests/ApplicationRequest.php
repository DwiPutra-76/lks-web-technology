<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Contracts\Validation\Validator;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Http\Exceptions\HttpResponseException;
use Override;

class ApplicationRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $positions = $this->positions;

        if (!is_null($positions) && !is_array($positions)) {
            $decoded = json_decode($positions, true);

            $positions = is_array($decoded)
                ? $decoded
                : array_map('trim', explode(',', $positions));  
        }

        $this->merge(['positions' => $positions]);
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'vacancy_id' => 'required',
            'positions' => 'required|array|min:1',
            'positions.*' =>  'required',
            'notes' => 'nullable|string'
        ];
    }

    protected function failedValidation(Validator $validator)
    {
        throw new HttpResponseException(response()->json([
            'message' => 'Invalid Fields',
            'errors' => $validator->errors()
        ], 422));        
    }
}
