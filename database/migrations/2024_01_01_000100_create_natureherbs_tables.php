<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Compatible with the existing Prisma SQLite schema (PascalCase tables).
        if (! Schema::hasTable('TrackingEvent')) {
            Schema::create('TrackingEvent', function (Blueprint $table) {
                $table->string('id')->primary();
                $table->string('sessionId');
                $table->string('type');
                $table->string('target')->nullable();
                $table->string('value')->nullable();
                $table->text('meta')->nullable();
                $table->dateTime('createdAt')->useCurrent();

                $table->index('sessionId');
                $table->index('type');
                $table->index('createdAt');
            });
        }

        if (! Schema::hasTable('Lead')) {
            Schema::create('Lead', function (Blueprint $table) {
                $table->string('id')->primary();
                $table->string('sessionId');
                $table->string('name');
                $table->string('email');
                $table->string('phone')->nullable();
                $table->string('product');
                $table->text('message')->nullable();
                $table->dateTime('createdAt')->useCurrent();

                $table->index('product');
                $table->index('createdAt');
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('Lead');
        Schema::dropIfExists('TrackingEvent');
    }
};
