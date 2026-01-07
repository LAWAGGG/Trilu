<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Card extends Model
{
    protected $guarded = [];

    public function boardList()
    {
        return $this->belongsTo(BoardList::class, "list_id");
    }
}
