import React from "react";
import{ render, screen, fireEvent } from "@testing-library/react";
import Signup from "../src/landing_page/signup/Signup"; 
import Hero from "../src/landing_page/hero/Hero";

// Test suite
describe("Hero Component",()=>{
    test('renders hero image',()=>{
        const heroImage = screen.getByAltText('Hero Image');
        expect(heroImage).toBeInTheDocument();
        expect(heroImage).toHaveAttribute('src','/media/images/hero-image.png');
    })
})