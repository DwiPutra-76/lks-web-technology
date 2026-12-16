<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use App\Http\Requests\ApiRequest;
use App\Models\Page;
use Illuminate\Validation\Rule;

class UpdatePageRequest extends ApiRequest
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
        $currentId = Page::where('slug', $this->route('slug'))->value('id');
        return [
            'title' => 'sometimes|string',
            'slug' => ['sometimes', 'string', 'regex:/^[a-z0-9-]+$/', Rule::unique('pages', 'slug')->ignore($currentId)],
            'summary' => 'nullable|string',
        ];
    }
}
