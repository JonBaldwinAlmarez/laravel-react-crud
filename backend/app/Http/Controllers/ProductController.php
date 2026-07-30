<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductController extends Controller
{
    // controller methods for handling product-related requests will go here
    public function index()
    {
        // logic to retrieve and return a list of products
        return Inertia::render('products/Index', []);
    }
}
