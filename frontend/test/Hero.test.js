import React from 'react'
import {render,screen} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import Hero from "../src/landing_Page/home/Hero"

//Test Suite
describe('Hero component',()=>{
    test('renders hero image',()=>{
        render(<Hero/>);
        const heroImage = screen.getByAltText('Hero Image');
        expect(heroImage).toBeInTheDocument();
        expect(heroImage).toHaveAttribute('src','media/Image/homeHero.png');
    });

    test('renders signup button',()=>{
        render(<Hero/>);
        const signUpButton = screen.getByRole('button',{name:"/Signup"});
        expect(signUpButton).toBeInTheDocument();
        expect(signUpButton).toHaveClass('btn-primary');
    });
})
