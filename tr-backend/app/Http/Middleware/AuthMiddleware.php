<?php

namespace App\Http\Middleware;

use App\Models\LoginToken;
use App\Models\User;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use Symfony\Component\HttpFoundation\Response;

class AuthMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $val = Validator::make($request->all(),[
            "token"=>"required"
        ]);

        if($val->fails()){
            return response()->json([
                "message"=>"invalid field",
                "errors"=>$val->errors()
            ],422);
        }
        $token = LoginToken::where("token", $request->token)->first();
        if(!$token){
            return response()->json([
                "message"=>"unauthorized user"
            ],401);
        }

        $user = User::where("id", $token->user_id)->first();

        Auth::login($user);

        return $next($request);
    }
}
