<?php

namespace App\Traits;
use App\Models\Page;
use Illuminate\Http\Exceptions\HttpResponseException;

trait ApiHelpers
{
    protected function success(string $message, $data = null, int $code = 200) {
        $body = ['status' => 'success', 'message' => $message];
        if ($data !== null) $body['data'] = $data;
        return response()->json($body, $code);
    }

    protected function error(string $message, int $code) {
        return  response()->json(['status' => 'error', 'message' => $message], $code);
    }

    protected function findOwnedPage(string $slug, $user): Page {
        $page = Page::where('slug', $slug)->first();

        if (!$page) {
            throw new HttpResponseException($this->error('Not Found', 404));
        }

        if ($page->user_id !== $user->id) {
            throw new HttpResponseException($this->error('forbidden Access', 403));
        }

        return $page;
    }
}
