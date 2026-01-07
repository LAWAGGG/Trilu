<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Board extends Model
{
    protected $guarded = [];

    public function user()
    {
        return $this->belongsTo(User::class, "creator_id");
    }

    public function boardLists()
    {
        return $this->hasMany(BoardList::class)->orderBy("order", "asc");
    }

    public function boardMembers()
    {
        return $this->hasMany(BoardMember::class);
    }
}
