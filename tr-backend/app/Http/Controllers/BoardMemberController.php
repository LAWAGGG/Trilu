<?php

namespace App\Http\Controllers;

use App\Models\Board;
use App\Models\BoardMember;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

class BoardMemberController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request, $id)
    {
        $board = Board::find($id);

        if (!$board) {
            return response()->json([
                "message" => "board not found"
            ], 404);
        }

        $user = Auth::user();
        $isMember = $board->boardMembers->where("user_id", $user->id)->first();
        if (!$isMember) {
            return response()->json([
                "message" => "unauthorized user"
            ], 401);
        }

        Validator::make($request->all(), [
            "username" => "required|exists:users,username"
        ]);

        $member = User::where("username", $request->username)->first();

        if (!$member) {
            return response()->json([
                "message" => "user did not exist"
            ], 422);
        }

        BoardMember::create([
            "user_id" => $member->id,
            "board_id" => $board->id
        ]);

        return response()->json([
            "message" => "add member success"
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(BoardMember $boardMember)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(BoardMember $boardMember)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, BoardMember $boardMember)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id, $userId)
    {
        $board = Board::find($id);

        if (!$board) {
            return response()->json([
                "message" => "board not found"
            ], 404);
        }

        $user = Auth::user();
        $isMember = $board->boardMembers->where("user_id", $user->id)->first();
        if (!$isMember) {
            return response()->json([
                "message" => "unauthorized user"
            ], 401);
        }

       $member = BoardMember::where("user_id", $userId)->where("board_id",$board->id)->first();
       $member->delete();

        return response()->json([
            "message" => "remove member success"
        ]);
    }
}
