

 

        window.addEventListener("load", initialize);

        //Initializing Functions

        function initialize() {

            $('[data-toggle="tooltip"]').tooltip()

            btnAdd.addEventListener("click",btnAddMC);
            btnClear.addEventListener("click",btnClearMC);
            btnUpdate.addEventListener("click",btnUpdateMC);


            txtSearchName.addEventListener("keyup",btnSearchMC);

            dteRequiredDate.addEventListener("keyup",dteRequiredKU);

            privilages = httpRequest("../privilage?module=QUOTATIONREQUEST","GET");


            quotationrequeststatuses = httpRequest("../quotationrequeststatus/list","GET");
            employees = httpRequest("../employee/list","GET");
            suppliers = httpRequest("../supplier/list","GET");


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
            quotationrequests = new Array();
          var data = httpRequest("/quotationrequest/findAll?page="+page+"&size="+size+query,"GET");
            if(data.content!= undefined)  quotationrequests  = data.content;
            createPagination('pagination',data.totalPages, data.number+1,paginate);

            fillTable('tblQrequest', quotationrequests ,fillForm,btnDeleteMC,viewitem);
            clearSelection(tblQrequest);

            if(activerowno!="")selectRow(tblQrequest,activerowno,active);

        }

        function paginate(page) {
            checkerr = getErrors();

            if(oldquotationrequest== null && addvalue == ""){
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

        function viewitem(qrs,rowno) {

            viewquotationrequest= JSON.parse(JSON.stringify(qrs));

            tdsupplier.innerHTML = viewquotationrequest.supplier_id.suppliername  ;
            tdqrcode.innerHTML = viewquotationrequest.qrcode   ;

            tdrdate.innerHTML = viewquotationrequest.requireddate   ;
            tdaddeddate.innerHTML = viewquotationrequest.addeddate   ;
            if(viewquotationrequest.description  != null)
                tddes.innerHTML =  viewquotationrequest.description ;
            else  tddes.innerHTML = "-";

            tdqrstatus.innerHTML = viewquotationrequest.quotationrequeststatus_id.name  ;
            tdadby.innerHTML = viewquotationrequest.employee_id.callingname   ;

            var format = printformtable.outerHTML;

            var newwindow=window.open();
            newwindow.document.write("<html>" +
                "<head><style type='text/css'>.google-visualization-table-th {text-align: center;}</style>" +
                " <link rel='stylesheet' href='resources/bootstrap/css/bootstrap.min.css'>" +
                "</head>" +
                "<body><div style='margin-top: 150px'><h1>Quotation Request Details :</h1></div>" +
                "<div>"+format+"</div>" +
                "<script>printformtable.removeAttribute('style')</script>" +
                "</body></html>");

            setTimeout(function () {
                newwindow.print();

            },1000);
         }

        function dteRequiredKU(){

            var mindate = new Date(dteRequiredDate.min);
            var maxdate = new Date(dteRequiredDate.max);
            var requireddate   = new Date(dteRequiredDate.value);

            if( mindate.getTime() <= requireddate.getTime() && requireddate.getTime() <= maxdate.getTime()  ){
                //valid
                dteRequiredDate.style.border = valid;

            }else {
                dteRequiredDate.style.border = invalid;


            }


        }

        function loadForm() {
            quotationrequest = new Object();
            oldquotationrequest = null;

            //fill data into combo box
            //fillCombo(feildid , message ,datalist , displayproperty , selected value)
            fillCombo(cmbQrsupplier,"Select Supplier",suppliers,"suppliername","");


         //fill and auto select / auto bind
             fillCombo(cmbQrequeststatus,"",  quotationrequeststatuses,"name","Requested");
             fillCombo(cmbAddedby,"",employees ,"callingname",session.getObject("activeuser").employeeId.callingname);

            quotationrequest.quotationrequeststatus_id = JSON.parse(cmbQrequeststatus.value);
            cmbQrequeststatus.disabled = false;

            quotationrequest.employee_id = JSON.parse(cmbAddedby.value);
            cmbAddedby.disabled = true;



            dteAddedDate.value=getCurrenttDateTime('date');
            quotationrequest.addeddate = dteAddedDate.value;
            dteAddedDate.disabled = true;

            // Get Next Number Form Data Base
           var nextNumber = httpRequest("/quotationrequest/nextnumber", "GET");
            txtQrCode.value = nextNumber.qrcode;
            quotationrequest.qrcode = txtQrCode.value;
            txtQrCode.disabled="disabled";




            //text field empty

            dteRequiredDate.value = "";
            //set min date for required date
            dteRequiredDate.min=getCurrenttDateTime('date');
            let today = new Date;
            let afteronweek = new Date();
            afteronweek.setDate(today.getDate()+7);
            let month = afteronweek.getMonth()+1;//[0-11]
            if(month < 10) month = "0"+month;
            let day = afteronweek.getDate();//range[1-31
            if(day < 10) day = "0" +day;
            //set max date
            dteRequiredDate.max= afteronweek.getFullYear()+"-"+month+"-"+day;
            txtDescription.value = "";





            //set  feild to initial color
            setStyle(initial);
            txtQrCode.style.border=valid;
            cmbAddedby.style.border=valid;
            dteAddedDate.style.border=valid;
            cmbQrequeststatus.style.border=valid;

                   disableButtons(false, true, true);
        }

        function setStyle(style) {


            txtQrCode.style.border = style;
            dteRequiredDate.style.border = style;
            txtDescription.style.border = style;
            cmbQrsupplier.style.border = style;
            cmbAddedby.style.border = style;
            dteAddedDate.style.border = style;
            cmbQrequeststatus.style.border = style;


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
            for(index in  quotationrequests){
                if (quotationrequests[index].quotationrequeststatus_id.name =="Deleted"){
                    tblQrequest.children[1].children[index].style.color = "#f00";
                    tblQrequest.children[1].children[index].style.border = "2px solid red";
                    tblQrequest.children[1].children[index].lastChild.children[1].disabled = true;
                    tblQrequest.children[1].children[index].lastChild.children[1].style.cursor = "not-allowed";

                }
            }

        }





        function getErrors() {

            var errors = "";
            addvalue = "";

            if (quotationrequest.qrcode == null){
                txtQrCode.style.border = invalid;
                errors = errors + "\n" + "QR Code Not Enter";
            }

            else  addvalue = 1;

            if (quotationrequest.supplier_id == null){
                cmbQrsupplier.style.border = invalid;
                errors = errors + "\n" + "Supplier Not Enter";
            }

            else  addvalue = 1;


            if (quotationrequest.requireddate == null){
                dteRequiredDate.style.border = invalid;
                errors = errors + "\n" + "Required Date Not Enter";
            }

            else  addvalue = 1;

            if (quotationrequest.addeddate == null){
                dteAddedDate.style.border = invalid;
                errors = errors + "\n" + "Added Date Not  Enter";
            }

            else  addvalue = 1;




            if (quotationrequest.quotationrequeststatus_id== null){
                cmbQrequeststatus.style.border = invalid;
                errors = errors + "\n" + "Quotation Status Not Enter ";
            }

            else  addvalue = 1;



            if (quotationrequest.employee_id == null){
                cmbAddedby.style.border = invalid;
                errors = errors + "\n" + "Added By Not Selected";
            }

            else  addvalue = 1;








            return errors;

        }

        function btnAddMC(){
            if(getErrors()==""){
                if( txtDescription.value ==""){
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
                title: "Are you sure to add following Quotation Request...?" ,
                  text :

                          "\nQR Code: " +quotationrequest.qrcode +
                          "\nSupplier: " + quotationrequest.supplier_id.suppliername +
                          "\nRequired Date: " +quotationrequest.requireddate+
                          "\nQuotation Request Description: " + quotationrequest.description+
                          "\nQuotation Request Status: " + quotationrequest.quotationrequeststatus_id.name +
                          "\nAdded Date : " + quotationrequest.addeddate +
                           "\nAdded By: " + quotationrequest.employee_id.callingname ,


                icon: "warning",
                buttons: true,
                dangerMode: true,
            }).then((willDelete) => {
                if (willDelete) {
                    var response = httpRequest("/quotationrequest", "POST", quotationrequest);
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
                        changeTab('table');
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

            if(oldquotationrequest== null && addvalue == ""){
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

        function fillForm(qrs,rowno){
            activerowno = rowno;

            if (oldquotationrequest==null) {
                filldata(qrs);
            } else {
                swal({
                    title: "Form has some values, updates values... Are you sure to discard the form ?",
                    text: "\n" ,
                    icon: "warning", buttons: true, dangerMode: true,
                }).then((willDelete) => {
                    if (willDelete) {
                        filldata(qrs);
                    }

                });
            }

        }

         //refill data into form
        function filldata(qrs) {
            clearSelection(tblQrequest);
            selectRow(tblQrequest,activerowno,active);

            quotationrequest = JSON.parse(JSON.stringify(qrs));
            oldquotationrequest = JSON.parse(JSON.stringify(qrs));

            txtQrCode.value=quotationrequest.qrcode;
            dteRequiredDate.value = quotationrequest.requireddate;

            if (quotationrequest.description != null)
                txtDescription.value = quotationrequest.description;
            else txtDescription.value = " --" ;




            fillCombo(cmbQrsupplier,"Select Supplier",suppliers,"suppliername", quotationrequest.supplier_id.suppliername);

            fillCombo(cmbQrequeststatus,"", quotationrequeststatuses,"name", quotationrequest.quotationrequeststatus_id.name);
            cmbQrequeststatus.disabled = false;
            fillCombo(cmbAddedby,"",employees ,"callingname", quotationrequest.employee_id.callingname);
            cmbAddedby.disabled = false;




            disableButtons(true, false, false);
            setStyle(valid);
            changeTab('form');

            //optional feild
            if(quotationrequest.description  == null)
                txtDescription.style.border= initial;





        }
        //for check update value
        function getUpdates() {

            var updates = "";

            if(quotationrequest!=null && oldquotationrequest!=null) {

                if (quotationrequest.qrcode != oldquotationrequest.qrcode)
                    updates = updates + "\nQR Code   is Changed" + oldquotationrequest.qrcode+ " into "  +quotationrequest.qrcode;

                if (quotationrequest.supplier_id.suppliername!= oldquotationrequest.supplier_id.suppliername)
                    updates = updates + "\nSupplier  is Changed  "+ oldquotationrequest.supplier_id.suppliername+ " into "  +quotationrequest.supplier_id.suppliername;



                if (quotationrequest.requireddate != oldquotationrequest.requireddate)
                    updates = updates + "\nRequired Date is Changed  "+ oldquotationrequest.requireddate+ " into "  +quotationrequest.requireddate;


                if (quotationrequest.description !=oldquotationrequest.description)
                    updates = updates + "\n Description is Changed  "+ oldquotationrequest.description + " into "  +quotationrequest.description;


                if (quotationrequest.addeddate != oldquotationrequest.addeddate)
                    updates = updates + "\n Added Date is Changed " + oldquotationrequest.addeddate  + " into "  +quotationrequest.addeddate;



                if (quotationrequest.quotationrequeststatus_id.name != oldquotationrequest.quotationrequeststatus_id.name)
                    updates = updates + "\nQuotation Request Status  is Changed  "+oldquotationrequest.quotationrequeststatus_id.name + " into "  +quotationrequest.quotationrequeststatus_id.name ;



                if (quotationrequest.employee_id.callingname != oldquotationrequest.employee_id.callingname)
                    updates = updates + "\nAdded By is Changed "+ oldquotationrequest.employee_id.callingname + "  into  "  + quotationrequest.employee_id.callingname;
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
                        title: "Are you sure to update following Quotation Request details...?",
                        text: "\n"+updates,
                        icon: "warning", buttons: true, dangerMode: true,
                    })
                        .then((willDelete) => {
                            if (willDelete) {
                                var response = httpRequest("/quotationrequest", "PUT", quotationrequest);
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
                                    changeTab('table');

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

        function btnDeleteMC(qrs) {
            quotationrequest = JSON.parse(JSON.stringify(qrs));

            swal({
                title: "Are you sure to delete following Quotation Request\..?",
                text: "\nQR Code: " +quotationrequest.qrcode +
                    "\nSupplier: " + quotationrequest.supplier_id.suppliername +
                    "\nRequired Date: " +quotationrequest.requireddate+
                    "\nQuotation Request Status: " + quotationrequest.quotationrequeststatus_id.name +
                    "\nAdded Date : " + quotationrequest.addeddate +
                    "\nAdded By: " + quotationrequest.employee_id.callingname ,

                icon: "warning", buttons: true, dangerMode: true,
            }).then((willDelete)=> {
                if (willDelete) {
                    var responce = httpRequest("/quotationrequest","DELETE",quotationrequest);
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

       function btnPrintTableMC(quotationrequest) {

            var newwindow=window.open();
            formattab = tblQrequest.outerHTML;

           newwindow.document.write("" +
                "<html>" +
                "<head><style type='text/css'>.google-visualization-table-th {text-align: left;} .modifybutton{display: none} .isort{display: none}</style>" +
                "<link rel='stylesheet' href='../resources/bootstrap/css/bootstrap.min.css'/></head>" +
                "<body><div style='margin-top: 150px; '> <h1>Quotation Request Details : </h1></div>" +
                "<div>"+ formattab+"</div>"+
               "</body>" +
                "</html>");
           setTimeout(function () {newwindow.print(); newwindow.close();},100) ;
        }



