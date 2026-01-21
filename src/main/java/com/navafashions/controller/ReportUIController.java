package com.navafashions.controller;

import com.navafashions.model.User;
import com.navafashions.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;

@RestController

public class ReportUIController {

    @Autowired
    private UserService userService;






    //Report 1 UI Service
    @RequestMapping(value = "/reportsupplierarreas", method = RequestMethod.GET)
    public ModelAndView supplierarreasUi() {

        //create Modelandview object
        ModelAndView modelAndView = new ModelAndView();
        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //check user null
        if(user!= null){
            modelAndView.setViewName("supplierarreas.html");
        }
        else
            modelAndView.setViewName("error.html");

        return modelAndView;
    }

    //Report 1 UI Service
    @RequestMapping(value = "/expensesreport", method = RequestMethod.GET)
    public ModelAndView expensesreportUi() {

        //create Modelandview object
        ModelAndView modelAndView = new ModelAndView();
        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //check user null
        if(user!= null){
            modelAndView.setViewName("expensesreport.html");
        }
        else
            modelAndView.setViewName("error.html");

        return modelAndView;
    }

    //Report 1 UI Service
    @RequestMapping(value = "/incomereport", method = RequestMethod.GET)
    public ModelAndView incomereportUi() {

        //create Modelandview object
        ModelAndView modelAndView = new ModelAndView();
        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //check user null
        if(user!= null){
            modelAndView.setViewName("incomereport.html");
        }
        else
            modelAndView.setViewName("error.html");

        return modelAndView;
    }




}
