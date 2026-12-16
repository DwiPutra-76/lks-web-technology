<?php

namespace App\Http\Controllers;

use App\Traits\ApiHelpers;
use Illuminate\Http\Request;
use App\Models\Template;

class TemplateController extends Controller
{
    use ApiHelpers;
    public function index() {
        $templates = Template::with('fields')->get();
        return $this->success('Get all templates successful', ['templates' => $templates]);
    }

    public function show(string $slug) {
        $template = Template::with('fields')->where('slug', $slug)->first();
        if (!$template) return $this->error('Not Found', 404);
        return $this->success('Get template successful', $template);
    }
}
