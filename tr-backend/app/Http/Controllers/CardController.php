<?php

namespace App\Http\Controllers;

use App\Models\Board;
use App\Models\BoardList;
use App\Models\Card;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

class CardController extends Controller
{
    public function moveToAnotherList($cardId, $listId)
    {
        $card = Card::where("id", $cardId)->first();

        if (!$card) {
            return response()->json([
                "message" => "unauthorized user"
            ], 401);
        }

        $user = Auth::user();
        $isMember = $card->boardList->board->boardMembers()->where("user_id", $user->id)->first();
        if (!$isMember) {
            return response()->json([
                "message" => "unauthorized user"
            ], 401);
        }

        $list = BoardList::where("id", $listId)->first();
        if (!$list) {
            return response()->json([
                "message" => "list not found"
            ], 401);
        }

        if ($list->board_id !== $card->boardList->board_id) {
            return response()->json([
                "message" => "move list invalid"
            ], 422);
        }

        $card->update([
            "list_id" => $list->id
        ]);

        return response()->json([
            "message" => "move success"
        ]);
    }

    public function moveUp($cardId)
    {
        $card = Card::with(["boardList"])->where("id", $cardId)->first();

        if (!$card) {
            return response()->json([
                "message" => "card not found"
            ], 404);
        }

        $user = Auth::user();
        $isMember = $card->boardList->board->boardMembers()->where("user_id", $user->id)->first();
        if (!$isMember) {
            return response()->json([
                "message" => "unauthorized user"
            ], 401);
        }

        $cardAbove = Card::where("list_id", $card->list_id)->where("order", $card->order - 1)->first();

        if (!$cardAbove) {
            return response()->json([
                "message" => "you cannot move up again"
            ], 422);
        }

        $cardAbove->update([
            "order" => $cardAbove->order + 1
        ]);

        $card->update([
            "order" => $card->order - 1
        ]);

        return response()->json([
            "message" => "move success"
        ]);
    }

    public function moveDown($cardId)
    {
        $card = Card::with(["boardList"])->where("id", $cardId)->first();

        if (!$card) {
            return response()->json([
                "message" => "card not found"
            ], 404);
        }

        $user = Auth::user();
        $isMember = $card->boardList->board->boardMembers()->where("user_id", $user->id)->first();
        if (!$isMember) {
            return response()->json([
                "message" => "unauthorized user"
            ], 401);
        }

        $cardAbove = Card::where("list_id", $card->list_id)->where("order", $card->order + 1)->first();

        if (!$cardAbove) {
            return response()->json([
                "message" => "you cannot move down again"
            ], 422);
        }

        $cardAbove->update([
            "order" => $cardAbove->order - 1
        ]);

        $card->update([
            "order" => $card->order + 1
        ]);

        return response()->json([
            "message" => "move success"
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request, $id, $listId)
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

        if (!$list) {
            return response()->json([
                "message" => "unauthorized user"
            ], 401);
        }

        $val = Validator::make($request->all(), [
            "task" => "required"
        ]);

        if ($val->fails()) {
            return response()->json([
                "message" => "invalid field",
                "errors" => $val->errors()
            ], 422);
        }

        $lastOrder = Card::where("list_id", $list->id)->max("order") ?? 0;

        Card::create([
            "list_id" => $list->id,
            "order" => $lastOrder + 1,
            "task" => $request->task
        ]);

        return response()->json([
            "message" => "create card success"
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id, $listId, $cardId)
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

        if (!$list) {
            return response()->json([
                "message" => "unauthorized user"
            ], 401);
        }

        $card = Card::where("id", $cardId)->where("list_id", $list->id)->first();

        if (!$card) {
            return response()->json([
                "message" => "unauthorized user"
            ], 401);
        }

        $val = Validator::make($request->all(), [
            "task" => "required"
        ]);

        if ($val->fails()) {
            return response()->json([
                "message" => "invalid field",
                "errors" => $val->errors()
            ], 422);
        }

        $card->update([
            "task" => $request->task
        ]);

        return response()->json([
            "message" => "update card success"
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id, $listId, $cardId)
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

        if (!$list) {
            return response()->json([
                "message" => "unauthorized user"
            ], 401);
        }

        $card = Card::where("id", $cardId)->where("list_id", $list->id)->first();

        if (!$card) {
            return response()->json([
                "message" => "unauthorized user"
            ], 401);
        }

        $card->delete();

        return response()->json([
            "message" => "delete card success"
        ]);
    }
}
