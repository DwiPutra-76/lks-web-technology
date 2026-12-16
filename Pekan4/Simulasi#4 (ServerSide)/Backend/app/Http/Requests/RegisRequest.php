<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class RegisRequest extends ApiRequest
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
        return [
            'id_card_number' => 'required|unique:users|min:16',
            'name' => 'required',
            'born_date' => 'required|date:YYY-MM-DD',
            'gender' => 'required',
            'address' => 'required',
            'regional_id' => 'required|exists:regionals,id',
            'password' => 'required|min:6',
        ];
    }
}
