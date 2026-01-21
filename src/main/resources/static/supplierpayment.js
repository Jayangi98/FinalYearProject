

 

        window.addEventListener("load", initialize);

        //Initializing Functions

        function initialize() {

            $('[data-toggle="tooltip"]').tooltip()

            btnAdd.addEventListener("click",btnAddMC);
            btnClear.addEventListener("click",btnClearMC);
            btnUpdate.addEventListener("click",btnUpdateMC);


            txtSearchName.addEventListener("keyup",btnSearchMC);

            privilages = httpRequest("../privilage?module=SUPLIERRETURN","GET");


            suppliers = httpRequest("../supplier/list","GET");
            grns = httpRequest("../grn/list","GET");
            paymethods = httpRequest("../paymethod/list","GET");
            paymentstatuses = httpRequest("../paymentstatus/list","GET");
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
            supplierpayments = new Array();
          var data = httpRequest("/supplierpayment/findAll?page="+page+"&size="+size+query,"GET");
            if(data.content!= undefined) supplierpayments = data.content;
            createPagination('pagination',data.totalPages, data.number+1,paginate);

            fillTable('tblSPayment',supplierpayments,fillForm,btnDeleteMC,viewitem);
            clearSelection(tblSPayment);

            if(activerowno!="")selectRow(tblSPayment,activerowno,active);

        }

        function paginate(page) {
            checkerr = getErrors();

            if(oldsupplierpayment == null && addvalue == ""){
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

        function viewitem(sp,rowno) {

            viewsupplierpayment = JSON.parse(JSON.stringify(sp));

            tdbillno.innerHTML = viewsupplierpayment.billno;
            tdsname.innerHTML = viewsupplierpayment.supplier_id.suppliername  ;
            tdgcode.innerHTML = viewsupplierpayment.grn_id.grncode ;
            tdgamount.innerHTML = "Rs. "+toDecimal(viewsupplierpayment.grnamount)   ;
            tdtamount.innerHTML = "Rs. "+toDecimal(viewsupplierpayment.totalamount)  ;
            tdpamount.innerHTML = "Rs. "+toDecimal(viewsupplierpayment.paidamount)  ;
            tdbamount.innerHTML = "Rs. "+toDecimal(viewsupplierpayment.balanceamount)   ;
            tdpmethod.innerHTML = viewsupplierpayment.paymethod_id.name   ;
            if(viewsupplierpayment.chequeno  != null)
                tdcno.innerHTML = viewsupplierpayment.chequeno;
            else tdcno.innerHTML = "-";
            if(viewsupplierpayment.chequedate  != null)
                tdcdate.innerHTML = viewsupplierpayment.chequedate;
            else tdcdate.innerHTML = "-";
            if(viewsupplierpayment.bankaccname  != null)
                tdbaccno.innerHTML = viewsupplierpayment.bankaccname;
            else tdbaccno.innerHTML = "-";
            if(viewsupplierpayment.banckbranchname  != null)
                tdbbra.innerHTML = viewsupplierpayment.banckbranchname;
            else tdbbra.innerHTML = "-";
            tddate.innerHTML = viewsupplierpayment.paiddate     ;
            if(viewsupplierpayment.description  != null)
                tddes.innerHTML = viewsupplierpayment.description;
            else tddes.innerHTML = "-";
            tdsta.innerHTML = viewsupplierpayment.paymentstatus_id.name     ;
            tdadded.innerHTML = viewsupplierpayment.employee_id.callingname     ;


            var format = printformtable.outerHTML;

            var newwindow=window.open();
            newwindow.document.write("<html>" +
                "<head><style type='text/css' '>.google-visualization-table-th {text-align: left;}</style>" +
                " <link rel='stylesheet' href='resources/bootstrap/css/bootstrap.min.css'>" +
                "</head>" +
                "<body><div style='margin-top: 150px'><h1>Supplier Payment Details :</h1></div>" +
                "<div>"+format+"</div>" +
                "<script>printformtable.removeAttribute('style')</script>" +
                "</body></html>");
            setTimeout(function () {newwindow.print(); newwindow.close();},1200);
         }

        function loadForm() {
            supplierpayment = new Object();
            oldsupplierpayment = null;


         //fill and auto select / auto bind
            fillCombo(cmbSupllier,"Select Supplier",suppliers,"suppliername","");
            fillCombo(cmbGrn,"Select Grn Code",grns,"grncode","");

            fillCombo(cmbMethod,"Select Method", paymethods,"name","");

            fillCombo(cmbStatus,"",  paymentstatuses,"name","Paid");
             fillCombo(cmbAddedby,"",employees ,"callingname",session.getObject("activeuser").employeeId.callingname);

            supplierpayment.paymentstatus_id  = JSON.parse(cmbStatus.value);
            cmbStatus.disabled = false;

            supplierpayment.employee_id = JSON.parse(cmbAddedby.value);
            cmbAddedby.disabled = true;

   /*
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
            txtRegistrationNo.disabled="disabled";*/




            //text field empty
            txtBillNo.value = "";
            txtGAmount.value = "";
            txttotalam.value = "";
            txtPAmount.value = "";
            txtBAmount.value = "";
            dtePdate.value = "";
            txtCQNo.value = "";
            dteCdate.value ="";
            txtBbranchn.value = "";
            txtAccno.value = "";
            txtDes.value = "";



            //set  feild to initial color
            setStyle(initial);
            cmbAddedby.style.border=valid;
            cmbStatus.style.border=valid;

                   disableButtons(false, true, true);
        }

        function setStyle(style) {


            txtBillNo.style.border = style;
            txtGAmount.style.border = style;
            txttotalam.style.border = style;
            txtPAmount.style.border = style;
            txtBAmount.style.border = style;
            dtePdate.style.border = style;
            txtCQNo.style.border = style;
            dteCdate.style.border = style;
            txtBbranchn.style.border = style;
            txtAccno.style.border = style;
            txtDes.style.border = style;
            cmbMethod.style.border = style;
            cmbSupllier.style.border = style;
            cmbGrn.style.border = style;
            cmbAddedby.style.border = style;
            cmbStatus.style.border = style;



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
            for(index in supplierpayments){
                if(supplierpayments[index].paymentstatus_id .name =="Deleted"){
                    tblSPayment.children[1].children[index].style.color = "#f00";
                    tblSPayment.children[1].children[index].style.border = "2px solid red";
                    tblSPayment.children[1].children[index].lastChild.children[1].disabled = true;
                    tblSPayment.children[1].children[index].lastChild.children[1].style.cursor = "not-allowed";

                }
            }

        }





        function getErrors() {

            var errors = "";
            addvalue = "";

            if (supplierpayment.billno == null){
                txtBillNo.style.border = invalid;
                errors = errors + "\n" + "Bill  Number Not Enter";
            }
            else  addvalue = 1;

            if (supplierpayment.supplier_id == null){
                cmbSupllier.style.border = invalid;
                errors = errors + "\n" + "Supplier Name  Not Selected";
            }
            else  addvalue = 1;



            if (supplierpayment.grnamount == null){
                txtGAmount.style.border = invalid;
                errors = errors + "\n" + "Grn Amount Not Enter";
            }
            else  addvalue = 1;

            if (supplierpayment.totalamount == null){
                txttotalam.style.border = invalid;
                errors = errors + "\n" + "Total Amount Not Enter ";

            }
            else  addvalue = 1;




            if (supplierpayment.paidamount == null){
                txtPAmount.style.border = invalid;
                errors = errors + "\n" +" Paid Amount Not Enter ";
            }
            else  addvalue = 1;


            if (supplierpayment.balanceamount == null){
                txtBAmount.style.border = invalid;
                errors = errors + "\n" + "Balance Amount Not Enter ";
            }
            else  addvalue = 1;




            if (supplierpayment.paymethod_id == null){
                cmbMethod.style.border = invalid;
                errors = errors + "\n" + "Payment Method Not Selected";
            }
            else  addvalue = 1;


            if (supplierpayment.paiddate == null){
                dtePdate.style.border = invalid;
                errors = errors + "\n" + "Paid Date Not Enter";
            }
            else  addvalue = 1;



            if (supplierpayment.paymentstatus_id == null){
                cmbStatus.style.border = invalid;
                errors = errors + "\n" + " Status Not Selected";
            }
            else  addvalue = 1;

            if (supplierpayment.employee_id == null){
                cmbAddedby.style.border = invalid;

              erors = errors + "\n" + " Added By Not Selected";
            }
            else  addvalue = 1;


            return errors;

        }

        function btnAddMC(){
            if(getErrors()==""){
                if(txtCQNo.value=="" || dteCdate.value ==""  ||txtBbranchn.value ==""||txtAccno.value ==""||txtDes.value ==""||cmbGrn.value==""){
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
                title: "Are you sure to add following Supplier Payment...?" ,
                  text :  "\nBill No: " + supplierpayment.billno +
                          "\nSupplier Name: " + supplierpayment.supplier_id.suppliername +
                          "\nGrn Code : " + supplierpayment.grn_id.grncode +
                          "\nGrn Amount : " + supplierpayment.grnamount +
                          "\nPaid Amount: " + supplierpayment.paidamount +
                          "\nBalance Amount: " + supplierpayment.balanceamount +
                          "\nPay Method: " + supplierpayment.paymethod_id.name +

                          "\nPaid Date: " + supplierpayment.paiddate+

                          "\nAdded By: " + supplierpayment.employee_id.callingname +

                          "\nSupplier Payment Status : " + supplierpayment.paymentstatus_id.name,
                icon: "warning",
                buttons: true,
                dangerMode: true,
            }).then((willDelete) => {
                if (willDelete) {
                    var response = httpRequest("/supplierpayment", "POST", supplierpayment);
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

            if(oldsupplierpayment == null && addvalue == ""){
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

        function fillForm(sp,rowno){
            activerowno = rowno;

            if (oldsupplierpayment==null) {
                filldata(sp);
            } else {
                swal({
                    title: "Form has some values, updates values... Are you sure to discard the form ?",
                    text: "\n" ,
                    icon: "warning", buttons: true, dangerMode: true,
                }).then((willDelete) => {
                    if (willDelete) {
                        filldata(sp);
                    }

                });
            }

        }

         //refill data into form
        function filldata(sp) {
            clearSelection(tblSPayment);
            selectRow(tblSPayment,activerowno,active);

            supplierpayment = JSON.parse(JSON.stringify(sp));
            oldsupplierpayment = JSON.parse(JSON.stringify(sp));


            txtBillNo.value = supplierpayment.billno ;
            txtGAmount.value = supplierpayment.grnamount ;
            txttotalam.value = supplierpayment.totalamount ;
            txtPAmount.value = supplierpayment.paidamount;
            txtBAmount.value = supplierpayment.balanceamount  ;
            dtePdate.value = supplierpayment.paiddate ;

            if (supplierpayment.chequeno != null)
                txtCQNo.value = supplierpayment.chequeno;
            else txtCQNo.value = " --" ;
            if (supplierpayment.chequedate != null)
                dteCdate.value = supplierpayment.chequedate;
            else dteCdate.value = " --" ;
            if (supplierpayment.bankaccname != null)
                txtBbranchn.value = supplierpayment.bankaccname;
            else txtBbranchn.value = " --" ;
            if (supplierpayment.banckbranchname != null)
                txtAccno.value = supplierpayment.banckbranchname;
            else txtAccno.value = " --" ;
            if (supplierpayment.description != null)
                txtDes.value = supplierpayment.description;
            else txtDes.value = " --" ;




            fillCombo(cmbSupllier,"Select Supplier",suppliers,"suppliername",supplierpayment.supplier_id.suppliername);
            fillCombo(cmbGrn,"Select Grn Code",grns,"grncode",supplierpayment.grn_id.grncode);
            fillCombo(cmbMethod,"Select Payment Method",paymethods,"name",supplierpayment.paymethod_id.name);


            fillCombo(cmbStatus,"",   paymentstatuses,"name",supplierpayment.paymentstatus_id .name);
            cmbStatus.disabled = false;
            fillCombo(cmbAddedby,"",employees ,"callingname",supplierpayment.employee_id.callingname);



            //setDefaultFile('flePhoto', customer.photo);

            disableButtons(true, false, false);
            setStyle(valid);


            //optional feild
            if(supplierpayment.chequeno   == null)
                txtCQNo.style.border= initial;

            if(supplierpayment.chequedate   == null)
                dteCdate.style.border= initial;
            if(supplierpayment.bankaccname  == null)
                txtBbranchn.style.border= initial;
            if(supplierpayment.banckbranchname   == null)
                txtAccno.style.border= initial;
            if(supplierpayment.description ==  null)
                txtDes.style.border= initial;

            $('#formModal').modal('show')


        }
        //for check update value
        function getUpdates() {

            var updates = "";

            if(supplierpayment!=null && oldsupplierpayment!=null) {

                if (supplierpayment.billno != oldsupplierpayment.billno)
                    updates = updates + "\nBill No  is Changed" + oldsupplierpayment.billno + " into "  +supplierpayment.billno;
                
                if (supplierpayment.supplier_id.suppliername != oldsupplierpayment.supplier_id.suppliername)
                    updates = updates + "\nSupplier Name is Changed"+ oldsupplierpayment.supplier_id.suppliername+ " into " + supplierpayment.supplier_id.suppliername;
                
                if (supplierpayment.grn_id.grncode != oldsupplierpayment.grn_id.grncode)
                    updates = updates + "\nGrn Code is Changed"+ oldsupplierpayment.grn_id.grncode+ " into " + supplierpayment.grn_id .grncode;

                if (supplierpayment.grnamount  != oldsupplierpayment.grnamount )
                    updates = updates + "\nGrn Amount is Changed " + oldsupplierpayment.grnamount  + " into "  +supplierpayment.grnamount ;

                if (supplierpayment.totalamount  != oldsupplierpayment.totalamount )
                    updates = updates + "\nTotal Amount is Changed  "+ oldsupplierpayment.totalamount  + " into "  +supplierpayment.totalamount ;

                if (supplierpayment.paidamount  != oldsupplierpayment.paidamount )
                    updates = updates + "\nPaid  Amount is Changed  "+ oldsupplierpayment.paidamount  + " into "  +supplierpayment.paidamount ;

                if (supplierpayment.balanceamount != oldsupplierpayment.balanceamount)
                    updates = updates + "\nTotal Amount is Changed  "+ oldsupplierpayment.balanceamount + " into "  +supplierpayment.balanceamount;

                if (supplierpayment.paymethod_id.name != oldsupplierpayment.paymethod_id.name)
                    updates = updates + "\nPayment Method is Changed  "+ oldsupplierpayment.paymethod_id.name + " into "  +supplierpayment.paymethod_id.name;

                if (supplierpayment.description !=oldsupplierpayment.description)
                    updates = updates + "\nDescription is Changed  "+ oldsupplierpayment.description + " into "  +supplierpayment.description;

                if (supplierpayment.chequeno != oldsupplierpayment.chequeno)
                    updates = updates + "\nCXheque No is Changed  "+ oldsupplierpayment.chequeno + " into "  +supplierpayment.chequeno;

                if (supplierpayment.chequedate != oldsupplierpayment.chequedate)
                    updates = updates + "\nCheque Date is Changed " + oldsupplierpayment.chequedate + " into "  +supplierpayment.chequedate;

                if (supplierpayment.bankaccname != oldsupplierpayment.bankaccname)
                    updates = updates + "\nBank Account Name is  Changed " + oldsupplierpayment.bankaccname + " into "  +supplierpayment.bankaccname;

                if (supplierpayment.banckbranchname != oldsupplierpayment.banckbranchname)
                    updates = updates + "\nBank Branch Name is Changed " + oldsupplierpayment.banckbranchname + " into "  +supplierpayment.banckbranchname;

                if (supplierpayment.paiddate != oldsupplierpayment.paiddate)
                    updates = updates + "\nPaid  Date is Changed " + oldsupplierpayment.paiddate  + " into "  +supplierpayment.paiddate;

                if (supplierpayment.description !=oldsupplierpayment.description)
                    updates = updates + "\nDescription is Changed  "+ oldsupplierpayment.description + " into "  +supplierpayment.description;

                if (supplierpayment.paymentstatus_id.name != oldsupplierpayment.paymentstatus_id.name)
                    updates = updates + "\nsupplierpayment Status  is Changed  "+ oldsupplierpayment.paymentstatus_id.name  + " into "  +supplierpayment.paymentstatus_id.name ;



                if (supplierpayment.employee_id.callingname != oldsupplierpayment.employee_id.callingname)
                    updates = updates + "\nAdded By is Changed "+ oldsupplierpayment.employee_id.callingname + "  into  "  + supplierpayment.employee_id.callingname;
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
                        title: "Are you sure to update following Supplier Payment details...?",
                        text: "\n"+updates,
                        icon: "warning", buttons: true, dangerMode: true,
                    })
                        .then((willDelete) => {
                            if (willDelete) {
                                var response = httpRequest("/supplierpayment", "PUT", supplierpayment);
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

        function btnDeleteMC(sp) {
            supplierpayment = JSON.parse(JSON.stringify(sp));

            swal({
                title: "Are you sure to delete following Supplier payment\..?",
                text:  "\nBill No: " + supplierpayment.billno +
                    "\nSupplier Name: " + supplierpayment.supplier_id.suppliername +
                    "\nGrn Code : " + supplierpayment.grn_id.grncode +
                    "\nGrn Amount : " + supplierpayment.grnamounttotalamount +
                    "\nPaid Amount: " + supplierpayment.paidamount +
                    "\nBalance Amount: " + supplierpayment.balanceamount +
                    "\nPay Method: " + supplierpayment.paymethod_id.name +
                    "\nAdded By: " + supplierpayment.employee_id.callingname +
                    "\nPaid Date: " + supplierpayment.paiddate+


                    "\nSupplier Payment Status : " + supplierpayment.paymentstatus_id.name,
                icon: "warning", buttons: true, dangerMode: true,
            }).then((willDelete)=> {
                if (willDelete) {
                    var responce = httpRequest("/supplierpayment","DELETE",supplierpayment);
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

       function btnPrintTableMC(sp) {

            var newwindow=window.open();
            formattab = tblSPayment.outerHTML;

           newwindow.document.write("" +
                "<html>" +
                "<head><style type='text/css'>.google-visualization-table-th {text-align: left;} .modifybutton{display: none} .isort{display: none}</style>" +
                "<link rel='stylesheet' href='../resources/bootstrap/css/bootstrap.min.css'/></head>" +
                "<body><div style='margin-top: 150px; '> <h1>Supplier Payment Details : </h1></div>" +
                "<div>"+ formattab+"</div>"+
               "</body>" +
                "</html>");
           setTimeout(function () {newwindow.print(); newwindow.close();},100) ;
        }
        function btnCloseModalMC() {

            //Get Cofirmation from the User window.confirm();
            checkerr = getErrors();

            if(oldsupplierpayment == null && addvalue == ""){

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



