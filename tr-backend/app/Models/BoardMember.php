<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BoardMember extends Model
{
    protected $guarded = [];

    public function board()
    {
        return $this->belongsTo(Board::class, "board_id");
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
