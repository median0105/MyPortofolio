<?php

namespace App\Support;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class MediaUploadService
{
    public function uploadImage(?UploadedFile $file, string $directory, ?string $oldPath = null): ?string
    {
        if (! $file) {
            return $oldPath;
        }

        if ($oldPath) {
            Storage::disk('public')->delete($oldPath);
        }

        $filename = Str::uuid()->toString().'.'.$file->getClientOriginalExtension();
        $path = trim($directory, '/').'/'.$filename;
        $image = $this->makeImageResource($file);

        if ($image) {
            $width = imagesx($image);
            $height = imagesy($image);
            $targetWidth = min(1600, $width);
            $targetHeight = (int) round(($targetWidth / max($width, 1)) * $height);
            $canvas = imagecreatetruecolor($targetWidth, $targetHeight);

            imagealphablending($canvas, false);
            imagesavealpha($canvas, true);
            imagecopyresampled($canvas, $image, 0, 0, 0, 0, $targetWidth, $targetHeight, $width, $height);

            ob_start();

            match (strtolower($file->getClientOriginalExtension())) {
                'png' => imagepng($canvas, null, 8),
                'webp' => imagewebp($canvas, null, 82),
                default => imagejpeg($canvas, null, 84),
            };

            $content = ob_get_clean();
            imagedestroy($canvas);
            imagedestroy($image);

            if ($content !== false) {
                Storage::disk('public')->put($path, $content);

                return $path;
            }
        }

        return $file->storePubliclyAs(trim($directory, '/'), $filename, 'public');
    }

    public function uploadFile(?UploadedFile $file, string $directory, ?string $oldPath = null): ?string
    {
        if (! $file) {
            return $oldPath;
        }

        if ($oldPath) {
            Storage::disk('public')->delete($oldPath);
        }

        return $file->storePublicly(trim($directory, '/'), 'public');
    }

    public function delete(?string $path): void
    {
        if ($path) {
            Storage::disk('public')->delete($path);
        }
    }

    private function makeImageResource(UploadedFile $file)
    {
        if (! extension_loaded('gd')) {
            return null;
        }

        return match ($file->getMimeType()) {
            'image/jpeg', 'image/jpg' => @imagecreatefromjpeg($file->getRealPath()),
            'image/png' => @imagecreatefrompng($file->getRealPath()),
            'image/webp' => @imagecreatefromwebp($file->getRealPath()),
            default => null,
        };
    }
}
