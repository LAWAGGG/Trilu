<?php

namespace App\Http\Controllers;

use App\Models\Board;
use App\Models\BoardMember;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

class BoardController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $user = Auth::user();
        $boards = Board::with(["boardMembers"])->where("creator_id", $user->id)->orWhereHas("boardMembers", function ($member) use ($user) {
            $member->where("user_id", $user->id);
        })->get();


        return response()->json([
            "boards" => $boards->map(function ($board) use ($user) {
                return [
                    "id" => $board->id,
                    "name" => $board->name,
                    "creator_id" => $board->creator_id,
                    "is_creator"=> $board->creator_id == $user->id ? true : false
                ];
            })
        ]);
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
    public function store(Request $request)
    {
        $val = Validator::make($request->all(), [
            "name" => "required"
        ]);

        if ($val->fails()) {
            return response()->json([
                "message" => "invalid field",
                "errors" => $val->errors()
            ], 422);
        }
        $user = Auth::user();

        $board = Board::create([
            "name" => $request->name,
            "creator_id" => $user->id
        ]);

        BoardMember::create([
            "board_id" => $board->id,
            "user_id" => $user->id
        ]);

        return response()->json([
            "message" => "create board success"
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show($id)
    {
        $board = Board::with(["boardMembers", "boardLists.cards"])->find($id);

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

        return response()->json([
            "id"=>$board->id,
            "name"=>$board->name,
            "creator_id"=>$board->creator_id,
            "members"=>$board->boardMembers->map(function($member){
                return[
                    "id"=>$member->user->id,
                    "first_name"=>$member->user->first_name,
                    "last_name"=>$member->user->last_name,
                    "username"=>$member->user->username,
                    "initial"=>strtoupper(substr($member->user->first_name, 0,1)) . strtoupper(substr($member->user->last_name, 0,1)),
                ];
            }),
            "lists"=>$board->boardLists->map(function($list){
                return[
                    "id"=>$list->id,
                    "name"=>$list->name,
                    "order"=>$list->order,
                    "cards"=>$list->cards,
                ];
            })
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Board $board)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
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

        $val = Validator::make($request->all(), [
            "name" => "required"
        ]);

        if ($val->fails()) {
            return response()->json([
                "message" => "invalid field",
                "errors" => $val->errors()
            ], 422);
        }

        $board->update([
            "name" => $request->name
        ]);

        return response()->json([
            "message" => "update board success"
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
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

        $board->delete();

        return response()->json([
            "message" => "delete board success"
        ]);
    }
}
