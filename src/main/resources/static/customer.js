

 

        window.addEventListener("load", initialize);

        //Initializing Functions

        function initialize() {

            $('[data-toggle="tooltip"]').tooltip()

            btnAdd.addEventListener("click",btnAddMC);
            btnClear.addEventListener("click",btnClearMC);
            btnUpdate.addEventListener("click",btnUpdateMC);


            txtSearchName.addEventListener("keyup",btnSearchMC);

            privilages = httpRequest("../privilage?module=CUSTOMER","GET");
    

            customerstatuses = httpRequest("../customerstatus/list","GET");
            employees = httpRequest("../employee/list","GET");

            valid = "2px solid green";
            invalid = "2px solid red";
            initial = "2px solid #d6d6c2";
            updated = "2px solid #ff9900";
            active = "#ff9900";


            //calling Load View function for load view side
            loadView();

            //calling Load Form function for Refresh from side
            loadForm();


        }

        function loadView() {

            //Search Area
            txtSearchName.value="";
            txtSearchName.style.background = "";

            //Table Area
            activerowno = "";
            activepage = 1;
            var query = "&searchtext=";
            loadTable(1,cmbPageSize.value,query);
        }

        //for fill data into table
        function loadTable(page,size,query) {
            page = page - 1;
            customers = new Array();
          var data = httpRequest("/customer/findAll?page="+page+"&size="+size+query,"GET");
            if(data.content!= undefined) customers = data.content;
            createPagination('pagination',data.totalPages, data.number+1,paginate);

            fillTable('tblCustomer',customers,fillForm,btnDeleteMC,viewitem);
            clearSelection(tblCustomer);

            if(activerowno!="")selectRow(tblCustomer,activerowno,active);

        }

        function paginate(page) {
            checkerr = getErrors();

            if(oldcustomer == null && addvalue == ""){
                activepage= page;
                activerowno=""
                loadSearchedTable();
                loadForm();

            }else{
                swal({
                    title: "Form has some values, updates values... Are you sure to discard the form ?",
                    text: "\n" ,
                    icon: "warning", buttons: true, dangerMode: true,
                }).then((willDelete) => {
                    if (willDelete) {


                        activepage= page;
                        activerowno=""
                        loadSearchedTable();
                        loadForm();
                    }



            });
            }

        }

        function viewitem(cus,rowno) {

            viewcustomer = JSON.parse(JSON.stringify(cus));

            tdcregno.innerHTML= viewcustomer .regno ;
            tdcnic.innerHTML= viewcustomer.nic ;
            tdcfname.innerHTML= viewcustomer.fname ;
            tdclname.innerHTML= viewcustomer. lname ;
            if(viewcustomer.tdcdescri  != null)
                tdcdescri.innerHTML =  viewcustomer.description ;
            else tdcdescri.innerHTML = "-";

            tdcaddr.innerHTML= viewcustomer.address ;
            tdcemail.innerHTML= viewcustomer.email ;
            tdcmobno.innerHTML= viewcustomer.mobileno ;
            if(viewcustomer.tdcsecno  != null)
                tdcsecno.innerHTML =  viewcustomer.secondno ;
            else tdcsecno.innerHTML = "-";
            tdcaddate.innerHTML= viewcustomer.addeddate ;
            tdcstatus.innerHTML= viewcustomer.customerstatus_id.name ;
            tdadby.innerHTML= viewcustomer.employee_id.callingname ;

            var format = printformtable.outerHTML;

            var newwindow=window.open();
            newwindow.document.write("<html>" +
                "<head><style type='text/css' '>.google-visualization-table-th {text-align: left;}</style>" +
                " <link rel='stylesheet' href='resources/bootstrap/css/bootstrap.min.css'>" +
                "</head>" +
                "<body><div style='margin-top: 150px'><h1>Customer Details :</h1></div>" +
                "<div>"+format+"</div>" +
                "<script>printformtable.removeAttribute('style')</script>" +
                "</body></html>");
            setTimeout(function () {newwindow.print(); newwindow.close();},1200);
         }

        function loadForm() {
            customer = new Object();
            oldcustomer = null;


         //fill and auto select / auto bind
            fillCombo(cmbCustomerstatus,"",  customerstatuses,"name","New Customer");
             fillCombo(cmbAddedby,"",employees ,"callingname",session.getObject("activeuser").employeeId.callingname);

            customer.customerstatus_id = JSON.parse(cmbCustomerstatus.value);
            cmbCustomerstatus.disabled = false;

            customer.employee_id = JSON.parse(cmbAddedby.value);
            cmbAddedby.disabled = true;


                   //create date object
                   var today = new Date();
                   //get month -->array(0-11)
                   var month = today.getMonth()+1;
                   if(month<10) month = "0"+month;//YYYY-MM-DD
                   //get date -->range(1-31)
                   var date = today.getDate();
                   if(date<10) date = "0"+date;

            dteAddedDate.value= today.getFullYear()+"-"+month+"-"+date;
            customer.addeddate = dteAddedDate.value;
            dteAddedDate.disabled = true;

            // Get Next Number Form Data Base
            var nextNumber = httpRequest("/customer/nextnumber", "GET");
            txtRegistrationNo.value = nextNumber.regno;
            customer.regno = txtRegistrationNo.value;
            txtRegistrationNo.disabled="disabled";





            txtNIC.value = "";
            txtFirstname.value = "";
            txtLastname.value = "";
            txtMobile.value = "";
            txtSecond.value = "";
            txtEmail.value = "";
            txtAddress.value = "";
            txtDescription.value = "";


            //set  feild to initial color
            setStyle(initial);
            cmbAddedby.style.border=valid;
            dteAddedDate.style.border=valid;
            cmbCustomerstatus.style.border=valid;
            txtRegistrationNo.style.border = valid;
                   disableButtons(false, true, true);
        }

        function setStyle(style) {


            txtNIC.style.border = style;
            txtFirstname.style.border = style;
            txtLastname.style.border = style;
            txtMobile.style.border = style;
            txtSecond.style.border = style;
            txtEmail.style.border = style;
            txtAddress.style.border = style;
            txtDescription.style.border = style;
            cmbAddedby.style.border = style;
            dteAddedDate.style.border = style;
            cmbCustomerstatus.style.border = style;


        }

        function disableButtons(add, upd, del) {

            if (add || !privilages.add) {
                btnAdd.setAttribute("disabled", "disabled");
                $('#btnAdd').css('cursor','not-allowed');
            }
            else {
                btnAdd.removeAttribute("disabled");
                $('#btnAdd').css('cursor','pointer')
            }

            if (upd || !privilages.update) {
                btnUpdate.setAttribute("disabled", "disabled");
                $('#btnUpdate').css('cursor','not-allowed');
            }
            else {
                btnUpdate.removeAttribute("disabled");
                $('#btnUpdate').css('cursor','pointer');
             }

            if (!privilages.update) {
                $(".buttonup").prop('disabled', true);
                $(".buttonup").css('cursor','not-allowed');
            }
            else {
                $(".buttonup").removeAttr("disabled");
                $(".buttonup").css('cursor','pointer');
            }

            if (!privilages.delete){
                $(".buttondel").prop('disabled', true);
                $(".buttondel").css('cursor','not-allowed');
            }
            else {
                $(".buttondel").removeAttr("disabled");
                $(".buttondel").css('cursor','pointer');
            }

            // select deleted data row
            for(index in customers){
                if(customers[index].customerstatus_id.name =="Deleted Customer"){
                    tblCustomer.children[1].children[index].style.color = "#f00";
                    tblCustomer.children[1].children[index].style.border = "2px solid red";
                    tblCustomer.children[1].children[index].lastChild.children[1].disabled = true;
                    tblCustomer.children[1].children[index].lastChild.children[1].style.cursor = "not-allowed";

                }
            }

        }





        function getErrors() {

            var errors = "";
            addvalue = "";

            if (customer.regno == null)
                errors = errors + "\n" + "Customer Registration Number Not Enter";
            else  addvalue = 1;

            if (customer.fname == null)
                errors = errors + "\n" + "Customer Second Number Not Enter";
            else  addvalue = 1;

            if (customer.lname == null)
                errors = errors + "\n" + "Customer First Name Not  Enter";
            else  addvalue = 1;

            if (customer.nic == null)
                errors = errors + "\n" + "Customer NIC Not Enter";
            else  addvalue = 1;



            if (customer.mobileno == null)
                errors = errors + "\n" + "Mobile Number Not Enter ";
            else  addvalue = 1;



            if (customer.email == null)
                errors = errors + "\n" + "Customer Email Not Enter";
            else  addvalue = 1;

            if (customer.addeddate == null)
                errors = errors + "\n" + "Customer Added date Not Enter";
            else  addvalue = 1;



            if (customer.customerstatus_id == null)
                errors = errors + "\n" + "Customer Status Not Selected";
            else  addvalue = 1;

            if (customer.employee_id == null)
                errors = errors + "\n" + "Added By Not Selected";
            else  addvalue = 1;


            return errors;

        }

        function btnAddMC(){
            if(getErrors()==""){
                if(txtSecond.value=="" || txtDescription.value ==""){
                    swal({
                        title: "Are you sure to continue...?",
                        text: "Form has some empty fields.....",
                        icon: "warning",
                        buttons: true,
                        dangerMode: true,
                    }).then((willDelete) => {
                        if (willDelete) {
                            savedata();
                        }
                    });

                }else{
                    savedata();
                }
            }else{
                swal({
                    title: "You have following errors",
                    text: "\n"+getErrors(),
                    icon: "error",
                    button: true,
                });

            }
        }
        
        function savedata() {

            swal({
                title: "Are you sure to add following Customer...?" ,
                  text :  "\nCustomer Registration Number: " + customer.regno +

                          "\nCustomer NIC : " + customer.nic +
                          "\nCustomer First Name : " + customer.fname +
                          "\nCustomer Last Name : " + customer.lname +
                          "\nCustomer Mobile-Number : " + customer.mobileno +
                          "\nCustomer Email: " + customer.email +
                          "\nCustomer Address: " + customer.address +

                          "\nCustomer Added Date : " + customer.addeddate+

                          "\nAdded By: " + customer.employee_id.callingname +

                          "\nCustomer Status : " + customer.customerstatus_id.name,
                icon: "warning",
                buttons: true,
                dangerMode: true,
            }).then((willDelete) => {
                if (willDelete) {
                    var response = httpRequest("/customer", "POST", customer);
                    if (response == "0") {
                        swal({
                            position: 'center',
                            icon: 'success',
                            title: 'Your work has been Done \n Save SuccessFully..!',
                            text: '\n',
                            button: false,
                            timer: 1200
                        });
                        activepage = 1;
                        activerowno = 1;
                        loadSearchedTable();
                        loadForm();
                        $('#formModal').modal('hide')
                    }
                    else swal({
                        title: 'Save not Success... , You have following errors', icon: "error",
                        text: '\n ' + response,
                        button: true
                    });
                }
            });

        }

        function btnClearMC() {
            //Get Cofirmation from the User window.confirm();
            checkerr = getErrors();

            if(oldcustomer == null && addvalue == ""){
                loadForm();
            }else{
                swal({
                    title: "Form has some values, updates values... Are you sure to discard the form ?",
                    text: "\n" ,
                    icon: "warning", buttons: true, dangerMode: true,
                }).then((willDelete) => {
                    if (willDelete) {
                        loadForm();
                    }

                });
            }

        }

        function fillForm(cus,rowno){
            activerowno = rowno;

            if (oldcustomer==null) {
                filldata(cus);
            } else {
                swal({
                    title: "Form has some values, updates values... Are you sure to discard the form ?",
                    text: "\n" ,
                    icon: "warning", buttons: true, dangerMode: true,
                }).then((willDelete) => {
                    if (willDelete) {
                        filldata(cus);
                    }

                });
            }

        }

         //refill data into form
        function filldata(cus) {
            clearSelection(tblCustomer);
            selectRow(tblCustomer,activerowno,active);

            customer = JSON.parse(JSON.stringify(cus));
            oldcustomer = JSON.parse(JSON.stringify(cus));

            txtRegistrationNo.value=customer.regno;
            txtNIC.value = customer.nic;
            txtFirstname.value= customer.fname;
            txtLastname.value= customer.lname ;
            txtMobile.value =customer.mobileno ;
            txtSecond.value =customer.secondno ;
            txtEmail.value =customer.email ;
            txtAddress.value=customer.address ;
            txtDescription.valuer =customer.description ;

            fillCombo(cmbCustomerstatus,"",  customerstatuses,"name",customer.customerstatus_id.name);
            cmbCustomerstatus.disabled = false;
            fillCombo(cmbAddedby,"",employees ,"callingname",customer.employee_id.callingname);



            //setDefaultFile('flePhoto', customer.photo);

            disableButtons(true, false, false);
            setStyle(valid);
            $('#formModal').modal('show')

            //optional feild
            if(customer.description  == null)
                txtDescription.style.border= initial;



            if(customer.secondno  == null)
                txtSecond.style.border= initial;


        }
        //for check update value
        function getUpdates() {

            var updates = "";

            if(customer!=null && oldcustomer!=null) {

                if (customer.regno != oldcustomer.regno)
                    updates = updates + "\nCustomer Registration Number  is Changed" + oldcustomer.regno + " into "  +customer.regno;

                if (customer.fname != oldcustomer.fname)
                    updates = updates + "\nCustomer First Name is Changed " + oldcustomer.fname + " into "  +customer.fname;

                if (customer.lname != oldcustomer.lname)
                    updates = updates + "\nLast Name is Changed  "+ oldcustomer.lname + " into "  +customer.lname;

                if (customer.nic != oldcustomer.nic)
                    updates = updates + "\nCustomer NIC is Changed  "+ oldcustomer.nic + " into "  +customer.nic;

                if (customer.description !=oldcustomer.description)
                    updates = updates + "\nCustomer Description is Changed  "+ oldcustomer.description + " into "  +customer.description;

                if (customer.mobileno != oldcustomer.mobileno)
                    updates = updates + "\nCustomer Mobile-Number is Changed  "+ oldcustomer.mobileno + " into "  +customer.mobileno;

                if (customer.secondno != oldcustomer.secondno)
                    updates = updates + "\nCustomer Second-Number is Changed " + oldcustomer.secondno + " into "  +customer.secondno;

                if (customer.address != oldcustomer.address)
                    updates = updates + "\nCustomer Address is  Changed " + oldcustomer.address + " into "  +customer.address;

                if (customer.email != oldcustomer.email)
                    updates = updates + "\nCustomer Email is Changed " + oldcustomer.email + " into "  +customer.email;

                if (customer.addeddate != oldcustomer.addeddate)
                    updates = updates + "\nCustomer Added Date is Changed " + oldcustomer.addeddate  + " into "  +customer.addeddate;



                if (customer.customerstatus_id.name != oldcustomer.customerstatus_id.name)
                    updates = updates + "\nCustomer Status  is Changed  "+ oldcustomer.customerstatus_id.name  + " into "  +customer.customerstatus_id.name ;



                if (customer.employee_id.name != oldcustomer.employee_id.name)
                    updates = updates + "\nAdded By is Changed "+ oldcustomer.employee_id.name + "  into  "  + customer.employee_id.name;
            }

            return updates;

        }
        //update function
        function btnUpdateMC() {
            var errors = getErrors();
            if (errors == "") {
                var updates = getUpdates();
                if (updates == "")
                    swal({
                        title: 'Nothing Updated..!',icon: "warning",
                        text: '\n',
                        button: false,
                        timer: 1200});
                else {
                    swal({
                        title: "Are you sure to update following customer details...?",
                        text: "\n"+updates,
                        icon: "warning", buttons: true, dangerMode: true,
                    })
                        .then((willDelete) => {
                            if (willDelete) {
                                var response = httpRequest("/customer", "PUT", customer);
                                if (response == "0") {
                                    swal({
                                        position: 'center',
                                        icon: 'success',
                                        title: 'Your work has been Done \n Update SuccessFully..!',
                                        text: '\n',
                                        button: false,
                                        timer: 1200
                                    });
                                    loadSearchedTable();
                                    loadForm();
                                    $('#formModal').modal('hide')

                                } else
                                    swal({
                                title: 'Failed to Update ...',icon: "error",
                                text: 'You have following error\n '+response,
                                button: true});

                        }

                        });
                }
            }
            else
                swal({
                    title: 'You have following errors in your form',icon: "error",
                    text: '\n '+getErrors(),
                    button: true});

        }

        function btnDeleteMC(cus) {
            customer = JSON.parse(JSON.stringify(cus));

            swal({
                title: "Are you sure to delete following customer\..?",
                text: "\n Customer Registration Number : " + customer.regno +
                "\n Customer NIC  : " + customer.nic,
                icon: "warning", buttons: true, dangerMode: true,
            }).then((willDelete)=> {
                if (willDelete) {
                    var responce = httpRequest("/customer","DELETE",customer);
                    if (responce==0) {
                        swal({
                            title: "Deleted Successfully....!",
                            text: "\n\n  Status change to delete",
                            icon: "success", button: false, timer: 1200,
                        });
                        loadSearchedTable();
                        loadForm();
                    } else {
                        swal({
                            title: "You have following errors....!",
                            text: "\n\n" + responce,
                            icon: "error", button: true,
                        });
                    }
                }else {loadForm();}
            });

       }

        function loadSearchedTable() {

            var searchtext = txtSearchName.value;

            var query ="&searchtext=";

            if(searchtext!="")
                query = "&searchtext=" + searchtext;
            //window.alert(query);
            //for load table
            loadTable(activepage, cmbPageSize.value, query);
            // disable button
            disableButtons(false, true, true);

        }

        function btnSearchMC(){
            activepage=1;
            loadSearchedTable();
        }

        function btnSearchClearMC(){
               loadView();
        }

       function btnPrintTableMC(customer) {

            var newwindow=window.open();
            formattab = tblCustomer.outerHTML;

           newwindow.document.write("" +
                "<html>" +
                "<head><style type='text/css'>.google-visualization-table-th {text-align: left;} .modifybutton{display: none} .isort{display: none}</style>" +
                "<link rel='stylesheet' href='../resources/bootstrap/css/bootstrap.min.css'/></head>" +
                "<body><div style='margin-top: 150px; '> <h1>Customer Details : </h1></div>" +
                "<div>"+ formattab+"</div>"+
               "</body>" +
                "</html>");
           setTimeout(function () {newwindow.print(); newwindow.close();},100) ;
        }

        function btnCloseModalMC() {

            //Get Cofirmation from the User window.confirm();
            checkerr = getErrors();

            if(oldcustomer == null && addvalue == ""){

                loadForm();
            }else{
                swal({
                    title: "Form has some values, updates values... Are you sure to discard the form ?",
                    text: "\n" ,
                    icon: "warning", buttons: true, dangerMode: true,
                }).then((willDelete) => {
                    if (willDelete) {
                        $('#formModal').modal('hide')
                        loadForm();
                    }

                });
            }

        }

        function emailBinder() {

            //txtEmail, '[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$' , 'customer' ,'email' ,'oldcustomer'
            var val = txtEmail.value.trim();
            if (val != "") {
                var regpatern = new RegExp('[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$');
                if(regpatern.test(val)){
                    var responce = httpRequest("/customer/byemail?email="+val,"GET")
                    if (responce == ""){
                        customer.email = val;
                        if(oldcustomer != null && customer.email != oldcustomer.email){
                            txtEmail.style.border = updated;
                        }else{
                            txtEmail.style.border = valid;
                        }
                    }else {
                        swal({

                            title: "Email Already Ext....!",
                            text: "\n\n" ,
                            icon: "warning", button: false,timer:1500
                        });

                    }
                }else {
                    txtEmail.style.border = invalid;
                    customer.email = null;
                }
            } else {

                if (txtEmail.required) {
                    txtEmail.style.border = invalid;

                } else {
                    txtEmail.style.border = initial;
                }
                customer.email = null;
            }

        }


        function cpMobileBinder() {
            //txtMobile, '^[0-9]{10}$' , 'customer' ,'mobileno' ,'oldcustomer'
            var val = txtMobile.value.trim();
            if (val != "") {
                var regpatern = new RegExp('^[0][7][0-9]{8}$');
                if(regpatern.test(val)){
                    var responce = httpRequest("/customer/bymobileno?mobileno="+val,"GET")
                    if (responce == ""){
                        customer.mobileno= val;
                        if(oldcustomer != null && customer.mobileno!= oldcustomer.mobileno){
                            txtMobile.style.border = updated;
                        }else{
                            txtMobile.style.border = valid;
                        }
                    }else {
                        swal({

                            title: "Customer Mobile Already Ext....!",
                            text: "\n\n" ,
                            icon: "warning", button: false,timer:1500
                        });

                    }
                }else {
                    txtMobile.style.border = invalid;
                    customer.mobileno = null;
                }
            } else {

                if (txtMobile.required) {
                    txtMobile.style.border = invalid;

                } else {
                    txtMobile.style.border = initial;
                }
                customer.mobileno= null;
            }

        }

        function AddressBinder() {
            //txtAddress,'^([\\w\\/\\-,\\s]{2,})$','customer','address','oldcustomer'
            var val = txtAddress.value.trim();
            if (val != "") {
                var regpatern = new RegExp('^([\\w\\/\\-,\\s]{2,})$');
                if(regpatern.test(val)){
                    var responce = httpRequest("/customer/byaddress?address="+val,"GET")
                    if (responce == ""){
                        customer.address= val;
                        if(oldcustomer != null && customer.address!= oldcustomer.address){
                            txtAddress.style.border = updated;
                        }else{
                            txtAddress.style.border = valid;
                        }
                    }else {
                        swal({

                            title: "Customer Address Already Ext....!",
                            text: "\n\n" ,
                            icon: "warning", button: false,timer:1500
                        });

                    }
                }else {
                    txtAddress.style.border = invalid;
                    customer.address = null;
                }
            } else {

                if (txtAddress.required) {
                    txtAddress.style.border = invalid;

                } else {
                    txtAddress.style.border = initial;
                }
                customer.address= null;
            }

        }

        function NICBinder() {
            //txtNIC, '^(([0-9]{9}[vVxX])|([0-9]{12}))$' , 'customer' ,'nic' ,'oldcustomer'
            var val = txtNIC.value.trim();
            if (val != "") {
                var regpatern = new RegExp('^(([0-9]{9}[vVxX])|([0-9]{12}))$');
                if(regpatern.test(val)){
                    var responce = httpRequest("/customer/bynic?nic="+val,"GET")
                    if (responce == ""){
                        customer.nic= val;
                        if(oldcustomer != null && customer.nic!= oldcustomer.nic){
                            txtNIC.style.border = updated;
                        }else{
                            txtNIC.style.border = valid;
                        }
                    }else {
                        swal({

                            title: "Customer NIC Already Ext....!",
                            text: "\n\n" ,
                            icon: "warning", button: false,timer:1500
                        });

                    }
                }else {
                    txtNIC.style.border = invalid;
                    customer.nic = null;
                }
            } else {

                if (txtNIC.required) {
                    txtNIC.style.border = invalid;

                } else {
                    txtNIC.style.border = initial;
                }
                customer.nic= null;
            }

        }





