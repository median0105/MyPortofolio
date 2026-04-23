<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Profile extends Model
{
    protected $fillable = [
        'name',
        'tagline',
        'about_me',
        'email',
        'phone',
        'location',
        'avatar',
        'about_photo',
        'github_url',
        'linkedin_url',
        'instagram_url',
        'website_url',
        'cv_file',
    ];
}
