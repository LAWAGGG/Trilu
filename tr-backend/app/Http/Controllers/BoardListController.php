<?php

namespace App\Http\Controllers;

use App\Models\Board;
use App\Models\BoardList;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

class BoardListController extends Controller
{

    public function moveToRight($id, $listId)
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

        $list = BoardList::where("board_id", $id)->where("id", $listId)->first();
        $rightList = BoardList::where("order", $list->order + 1)->where("board_id", $id)->first();

        if (!$rightList) {
            return response()->json([
                "message" => "you cannot move to right again"
            ], 422);
        }

        $rightList->update([
            "order" => $rightList->order -1
        ]);

        $list->update([
            "order" => $list->order + 1
        ]);

        return response()->json([
            "message" => "move success"
        ]);
    }

    public function moveToLeft($id, $listId)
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

        $list = BoardList::where("board_id", $id)->where("id", $listId)->first();
        $leftList = BoardList::where("order", $list->order - 1)->where("board_id", $id)->first();

        if (!$leftList) {
            return response()->json([
                "message" => "you cannot move to left again"
            ], 422);
        }

        $leftList->update([
            "order" => $leftList->order +1
        ]);

        $list->update([
            "order" => $list->order - 1
        ]);

        return response()->json([
            "message" => "move success"
        ]);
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

        $val = Validator::make($request->all(), [
            "name" => "required"
        ]);

        if ($val->fails()) {
            return response()->json([
                "message" => "invalid field",
                "errors" => $val->errors()
            ], 422);
        }

        $lastOrder = BoardList::where("board_id", $board->id)->max("order") ?? 0;
        BoardList::create([
            "board_id" => $board->id,
            "order" => $lastOrder + 1,
            "name" => $request->name
        ]);

        return response()->json([
            "message" => "create list success"
        ]);
    }



    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id, $listId)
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

        $list = BoardList::where("board_id", $id)->where("id", $listId)->first();

        $val = Validator::make($request->all(), [
            "name" => "required"
        ]);

        if ($val->fails()) {
            return response()->json([
                "message" => "invalid field",
                "errors" => $val->errors()
            ], 422);
        }

        $list->update([
            "name" => $request->name
        ]);

        return response()->json([
            "message" => "update list success"
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Request $request, $id, $listId)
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

        $list = BoardList::where("board_id", $id)->where("id", $listId)->first();
        $list->delete();

        return response()->json([
            "message" => "delete list success"
        ]);
    }
}
