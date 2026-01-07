<?php

namespace App\Http\Controllers;

use App\Models\Board;
use App\Models\BoardMember;
use App\Models\LoginToken;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $val = Validator::make($request->all(), [
            "first_name" => "required|alpha|between:2,20",
            "last_name" => "required|alpha|between:2,20",
            "username" => "required|regex:/^[\w.]+$/|between:5,12|unique:users,username",
            "password" => "required|between:5,12",
        ]);

        if ($val->fails()) {
            return response()->json([
                "message" => "invalid field",
                "errors" => $val->errors()
            ], 422);
        }

        $user = User::create($request->all());

        Auth::login($user);

        $loginToken = LoginToken::create([
            "user_id" => $user->id,
            "token" => bcrypt($user->id)
        ]);

        return response()->json([
            "token" => $loginToken->token,
            "role" => "user"
        ]);
    }

    public function login(Request $request)
    {
        $val = Validator::make($request->all(), [
            "username" => "required",
            "password" => "required",
        ]);

        if ($val->fails()) {
            return response()->json([
                "message" => "invalid field",
                "errors" => $val->errors()
            ], 422);
        }

        if (!Auth::attempt($request->only(["username", "password"]))) {
            return response()->json([
                "message" => "invalid login"
            ], 401);
        }

        $user = Auth::user();

        $loginToken = LoginToken::where("user_id", $user->id)->first();

        $loginToken->update([
            "token" => bcrypt($user->id)
        ]);

        $isCreator = Board::where("creator_id", $user->id)->first();
        $isMember = BoardMember::where("user_id", $user->id)->first();

        return response()->json([
            "token" => $loginToken->token,
            "role" => $isCreator ? "creator" : ($isMember ? "member" : "user")
        ]);
    }

    public function logout(Request $request)
    {
        $user = Auth::user();
        $loginToken = LoginToken::where("user_id", Auth::user()->id)->first();

        $loginToken->update([
            "token" => null
        ]);

        return response()->json([
            "message"=>"logout success"
        ]);
    }
}
