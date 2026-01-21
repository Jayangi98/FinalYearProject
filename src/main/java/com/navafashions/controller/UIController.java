package com.navafashions.controller;

import com.navafashions.model.User;
import com.navafashions.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.ModelAndView;

@RestController
public class UIController {

    @Autowired
    private UserService userService;

    @RequestMapping(value = "/access-denied", method = RequestMethod.GET)
    public ModelAndView error(){
        ModelAndView modelAndView = new ModelAndView();
        modelAndView.setViewName("error.html");
        return modelAndView;
    }

    @RequestMapping(value = "/config", method = RequestMethod.GET)
    public ModelAndView config(){
        ModelAndView modelAndView = new ModelAndView();
        modelAndView.setViewName("config.html");
        return modelAndView;
    }

    @GetMapping(value = {"/employee" })
    public ModelAndView employeeui() {
        ModelAndView modelAndView = new ModelAndView();
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        User user = userService.findUserByUserName(auth.getName());
        if(user!= null){
            modelAndView.setViewName("employee.html");
        }
        else
            modelAndView.setViewName("error.html");

        return modelAndView;
    }

    @GetMapping(path = "/employee/{id}")
    public ModelAndView employeessui() {
        ModelAndView modelAndView = new ModelAndView();
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        User user = userService.findUserByUserName(auth.getName());
        if(user!= null){
            modelAndView.setViewName("employee.html");
        }
        else
            modelAndView.setViewName("error.html");

        return modelAndView;
    }

    @GetMapping(value = "/privilage")
    public ModelAndView privilageui() {
        ModelAndView modelAndView = new ModelAndView();
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        User user = userService.findUserByUserName(auth.getName());
        if(user!= null){
            modelAndView.setViewName("privilage.html");
        }
        else
            modelAndView.setViewName("error.html");

        return modelAndView;
    }




    @RequestMapping(value = "/user", method = RequestMethod.GET)
    public ModelAndView user() {
        ModelAndView modelAndView = new ModelAndView();
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        User user = userService.findUserByUserName(auth.getName());
        if(user!= null){
            modelAndView.setViewName("user.html");
        }
        else
            modelAndView.setViewName("error.html");

        return modelAndView;
    }
    //Customer UI Service
    @RequestMapping(value = "/customer", method = RequestMethod.GET)
    public ModelAndView customerUi() {

        //create Modelandview object
        ModelAndView modelAndView = new ModelAndView();
        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //check user null
        if(user!= null){
            modelAndView.setViewName("customer.html");
        }
        else
            modelAndView.setViewName("error.html");

        return modelAndView;
    }

    //Item UI Service
    @RequestMapping(value = "/item", method = RequestMethod.GET)
    public ModelAndView itemUi() {

        //create Modelandview object
        ModelAndView modelAndView = new ModelAndView();
        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //check user null
        if(user!= null){
            modelAndView.setViewName("item.html");
        }
        else
            modelAndView.setViewName("error.html");

        return modelAndView;
    }

    //Supplier UI Service
    @RequestMapping(value = "/supplier", method = RequestMethod.GET)
    public ModelAndView supplierUi() {

        //create Modelandview object
        ModelAndView modelAndView = new ModelAndView();
        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //check user null
        if(user!= null){
            modelAndView.setViewName("supplier.html");
        }
        else
            modelAndView.setViewName("error.html");

        return modelAndView;
    }

    //Quotation Request UI Service
    @RequestMapping(value = "/quotationrequest", method = RequestMethod.GET)
    public ModelAndView quotationrequestUi() {

        //create Modelandview object
        ModelAndView modelAndView = new ModelAndView();
        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //check user null
        if(user!= null){
            modelAndView.setViewName("quotationrequest.html");
        }
        else
            modelAndView.setViewName("error.html");

        return modelAndView;
    }

    //Quotation  UI Service
    @RequestMapping(value = "/quotation", method = RequestMethod.GET)
    public ModelAndView quotationUi() {

        //create Modelandview object
        ModelAndView modelAndView = new ModelAndView();
        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //check user null
        if(user!= null){
            modelAndView.setViewName("quotation.html");
        }
        else
            modelAndView.setViewName("error.html");

        return modelAndView;
    }


    //Porder UI Service
    @RequestMapping(value = "/porder", method = RequestMethod.GET)
    public ModelAndView porderUi() {

        //create Modelandview object
        ModelAndView modelAndView = new ModelAndView();
        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //check user null
        if(user!= null){
            modelAndView.setViewName("porder.html");
        }
        else
            modelAndView.setViewName("error.html");

        return modelAndView;
    }

    //Supplier Return UI Service
    @RequestMapping(value = "/supplierreturn", method = RequestMethod.GET)
    public ModelAndView supplierreturnUi() {

        //create Modelandview object
        ModelAndView modelAndView = new ModelAndView();
        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //check user null
        if(user!= null){
            modelAndView.setViewName("supplierreturn.html");
        }
        else
            modelAndView.setViewName("error.html");

        return modelAndView;
    }

    //Supplier Return UI Service
    @RequestMapping(value = "/grn", method = RequestMethod.GET)
    public ModelAndView grnUi() {

        //create Modelandview object
        ModelAndView modelAndView = new ModelAndView();
        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //check user null
        if(user!= null){
            modelAndView.setViewName("grn.html");
        }
        else
            modelAndView.setViewName("error.html");

        return modelAndView;
    }

    //Supplier Payment UI Service
    @RequestMapping(value = "/supplierpayment", method = RequestMethod.GET)
    public ModelAndView supplierpaymentUi() {

        //create Modelandview object
        ModelAndView modelAndView = new ModelAndView();
        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //check user null
        if(user!= null){
            modelAndView.setViewName("supplierpayment.html");
        }
        else
            modelAndView.setViewName("error.html");

        return modelAndView;
    }
    //Item Inventory UI Service
    @RequestMapping(value = "/iteminventory", method = RequestMethod.GET)
    public ModelAndView iteminventoryUi() {

        //create Modelandview object
        ModelAndView modelAndView = new ModelAndView();
        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //check user null
        if(user!= null){
            modelAndView.setViewName("iteminventory.html");
        }
        else
            modelAndView.setViewName("error.html");

        return modelAndView;
    }

    //Corder UI Service
    @RequestMapping(value = "/corder", method = RequestMethod.GET)
    public ModelAndView corderUi() {

        //create Modelandview object
        ModelAndView modelAndView = new ModelAndView();
        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //check user null
        if(user!= null){
            modelAndView.setViewName("corder.html");
        }
        else
            modelAndView.setViewName("error.html");

        return modelAndView;
    }

    //Cinvoice UI Service
    @RequestMapping(value = "/customerinvoice", method = RequestMethod.GET)
    public ModelAndView cinvoiceUi() {

        //create Modelandview object
        ModelAndView modelAndView = new ModelAndView();
        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //check user null
        if(user!= null){
            modelAndView.setViewName("customerinvoice.html");
        }
        else
            modelAndView.setViewName("error.html");

        return modelAndView;
    }

    //Cinvoice UI Service
    @RequestMapping(value = "/loyaltypoint", method = RequestMethod.GET)
    public ModelAndView loyalpointUi() {

        //create Modelandview object
        ModelAndView modelAndView = new ModelAndView();
        //get security context authentication object
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        //get user from DB
        User user = userService.findUserByUserName(auth.getName());
        //check user null
        if(user!= null){
            modelAndView.setViewName("loyalpoint.html");
        }
        else
            modelAndView.setViewName("error.html");

        return modelAndView;
    }






}





