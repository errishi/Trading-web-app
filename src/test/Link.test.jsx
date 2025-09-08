import React from 'react';
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import AccountTypes from '../landing_page/signup/AccountTypes';
import Hero from '../landing_page/support/Hero';
import Navbar from '../landing_page/Navbar';

describe("Input box", ()=>{
    it("should render input field link", ()=>{
        render(<Hero/>);
        expect(screen.getByPlaceholderText("Eg. how do i activate F&O, how do I open my account")).toBeInTheDocument();
    });
});