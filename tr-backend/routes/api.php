<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\BoardController;
use App\Http\Controllers\BoardListController;
use App\Http\Controllers\BoardMemberController;
use App\Http\Controllers\CardController;
use App\Http\Middleware\AuthMiddleware;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Route::get('/user', function (Request $request) {
//     return $request->user();
// })->middleware('auth:sanctum');

Route::prefix('/v1')->group(function(){
    Route::prefix('/auth')->group(function(){
        Route::post('/register', [AuthController::class, "register"]);
        Route::post('/login', [AuthController::class, "login"]);
        Route::post('/logout', [AuthController::class, "logout"])->middleware([AuthMiddleware::class]);
    });

    Route::middleware([AuthMiddleware::class])->group(function(){
        Route::post('/board', [BoardController::class, "store"]);
        Route::put('/board/{id}', [BoardController::class, "update"]);
        Route::delete('/board/{id}', [BoardController::class, "destroy"]);
        Route::get('/board', [BoardController::class, "index"]);
        Route::get('/board/{id}', [BoardController::class, "show"]);

        Route::post('/board/{id}/member', [BoardMemberController::class, "store"]);
        Route::delete('/board/{id}/member/{userId}', [BoardMemberController::class, "destroy"]);

        Route::post('/board/{id}/list', [BoardListController::class, "store"]);
        Route::put('/board/{id}/list/{listId}', [BoardListController::class, "update"]);
        Route::delete('/board/{id}/list/{listId}', [BoardListController::class, "destroy"]);
        Route::post('/board/{id}/list/{listId}/right', [BoardListController::class, "moveToRight"]);
        Route::post('/board/{id}/list/{listId}/left', [BoardListController::class, "moveToLeft"]);

        Route::post('/board/{id}/list/{listId}/card', [CardController::class, "store"]);
        Route::put('/board/{id}/list/{listId}/card/{cardId}', [CardController::class, "update"]);
        Route::delete('/board/{id}/list/{listId}/card/{cardId}', [CardController::class, "destroy"]);
        Route::post('/card/{cardId}/up', [CardController::class, "moveUp"]);
        Route::post('/card/{cardId}/down', [CardController::class, "moveDown"]);
        Route::post('/card/{cardId}/move/{listId}', [CardController::class, "moveToAnotherList"]);
    });
});
