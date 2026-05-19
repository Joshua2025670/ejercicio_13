package com.upiiz.calculos.controllers;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class calculoController {
    @GetMapping("/")
    public String verCalculo(){
        return "calculo";
    }
}
