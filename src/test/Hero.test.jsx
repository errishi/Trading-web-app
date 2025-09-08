import React from "react";
import Hero from "../landing_page/home/Hero";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Universe from "../landing_page/products/Universe";

describe("Hero", ()=>{
    it("should render hero image", ()=>{
        render(<Hero/>);
        expect(screen.getByAltText("hero image")).toBeInTheDocument();
    });

    it("should render signup button", ()=>{
        render(<Hero/>, <Universe/>);
        expect(screen.getByText("Sign up for free")).toBeInTheDocument();
    });

    it("should render universe image", ()=>{
        render(<Universe/>);
        expect(screen.getByAltText("Zerodha fund house")).toBeInTheDocument();
    });

    it("should render bull image", ()=>{
        render(<Universe/>);
        expect(screen.getByAltText("sensibull")).toBeInTheDocument();
    });

    it("should render tijori", ()=>{
        render(<Universe/>);
        expect(screen.getByAltText("tijori")).toBeInTheDocument();
    });

    it("should render ditto logo", ()=>{
        render(<Universe/>);
        expect(screen.getByAltText("ditto logo")).toBeInTheDocument();
    });

    it("should render smallcase", ()=>{
        render(<Universe/>);
        expect(screen.getByAltText("smallcase")).toBeInTheDocument();
    });

    it("should render streak logo", ()=>{
        render(<Universe/>);
        expect(screen.getByAltText("streak logo")).toBeInTheDocument();
    });


});