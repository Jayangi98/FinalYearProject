

 

        window.addEventListener("load", initialize);

        //Initializing Functions

        function initialize() {

            //unable tooltip

            $('[data-toggle="tooltip"]').tooltip()

            //event handler function binding
            btnAdd.addEventListener("click",btnAddMC);
            btnClear.addEventListener("click",btnClearMC);
            btnUpdate.addEventListener("click",btnUpdateMC);

            //event handler function binding
            cmbSupplier.addEventListener("change",cmbSupplierCH);
            cmbQuotationReq.addEventListener("change",cmbQuotationRequestCH);




            //Search feild event handler binder
            txtSearchName.addEventListener("keyup",btnSearchMC);


            dteReceviedddate.addEventListener("keyup",dteReceviedddateKU);
            dteValidfrom.addEventListener("keyup",dteValidfromKU);
            dteValidto.addEventListener("keyup",dteValidtoKU);




            //get privilage object for given module
            privilages = httpRequest("../privilage?module=QUOTATION","GET");


            //data list for fill combo
            suppliers = httpRequest("../supplier/list","GET");
            quotationrequests = httpRequest("../quotationrequest/list","GET");
            quotationstatuses = httpRequest("../quotationstatus/list","GET");
            employees = httpRequest("../employee/list","GET");


            //Data list  for inner fill combo box
            items = httpRequest("../item/list","GET");

            valid = "2px solid green";
            invalid = "2px solid red";
            initial = "2px solid #d6d6c2";
            updated = "2px solid #ff9900";
            active = "#ff9900";

            // refresh view side
            loadView();
            // refresh form side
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

        function loadTable(page,size,query) {
            page = page - 1;
            quotations = new Array();
          var data = httpRequest("/quotation/findAll?page="+page+"&size="+size+query,"GET");
            if(data.content!= undefined) quotations = data.content;
            createPagination('pagination',data.totalPages, data.number+1,paginate);
            //filltable(tableid,datalist,refillfunction,deletefunction,dataviewfunction)
            fillTable('tblQuotation',quotations,fillForm,btnDeleteMC,viewitem);
            clearSelection(tblQuotation);

            if(activerowno!="")selectRow(tblQuotation,activerowno,active);

        }
        function paginate(page) {
            var paginate;
            if(oldquotation==null){
                paginate=true;
            }else{
                if(getErrors()==''&&getUpdates()==''){
                    paginate=true;
                }else{
                    paginate = window.confirm("Form has Some Errors or Update Values. " +
                        "Are you sure to discard that changes ?");
                }
            }
            if(paginate) {
                activepage=page;
                activerowno=""
                loadForm();
                loadSearchedTable();
            }

        }



      function viewitem(qu,rowno) {



          viewquotation  = JSON.parse(JSON.stringify(qu));


          tdqucode.innerHTML = viewquotation.quotationcode ;
          tdsupplier.innerHTML = viewquotation.quotationrequest_id.supplier_id.suppliername  ;
          tdqrcode.innerHTML = viewquotation.quotationrequest_id.qrcode ;
          tdredate.innerHTML = viewquotation.receiveddate ;
          tdvfrom.innerHTML = viewquotation.validfrom ;
          tdvto.innerHTML = viewquotation.validto ;
          tddate.innerHTML = viewquotation.addeddate;
          tdqsta.innerHTML = viewquotation.quotationstatus_id.name;
          tdadded.innerHTML = viewquotation.employee_id.callingname;




          //inner Table
          fillInnerTable("tablePrintInnerItem" , viewquotation.quotationHasItemList ,innerModify , innerDelete ,false )

          $('#dataViewModal').modal('show');


         }

         function btnPrintRowMc(){
             var format = printformtable.outerHTML;

             var newwindow=window.open();
             newwindow.document.write("<html>" +
                 "<head><style type='text/css'>.google-visualization-table-th {text-align: left;}</style>" +
                 " <link rel='stylesheet' href='resources/bootstrap/css/bootstrap.min.css'>" +
                 "</head>" +
                 "<body><div style='margin-top: 100px'><h1>Quotation Details :</h1></div>" +
                 "<div>"+format+"</div>" +
                 "<script>printformtable.removeAttribute('style')</script>" +
                 "</body></html>");
             setTimeout(function () {newwindow.print(); newwindow.close();},100);

         }





         function cmbSupplierCH() {

             cmbQuotationReq.disabled = false;

             quotationrequestlistbysupplier = httpRequest("../quotationrequest/listbysupplier?supplierid="+JSON.parse(cmbSupplier.value).id,"GET");
             fillCombo(cmbQuotationReq,"Select Qrcode",quotationrequestlistbysupplier,"qrcode","");


            if (oldquotation!= null && oldquotation.quotationrequest_id.supplier_id.suppliername != JSON.parse(cmbSupplier.value).id) {

                cmbSupplier.style.border = updated;

             } else {

                cmbSupplier.style.border = valid;
             }


        }

        function cmbQuotationRequestCH(){

            cmbItem.disabled = false;
            txtPurchasePrice.disabled = false;


            itemsbysupplier = httpRequest("../item/listbysupplier?supplierid="+JSON.parse(cmbSupplier.value).id,"GET");
            fillCombo(cmbItem,"Select Item", itemsbysupplier,"itemname","");







        }

      function dteReceviedddateKU()  {



                var mindate = new Date(dteReceviedddate.min);
                var maxdate = new Date(dteReceviedddate.max);
                var requireddate   = new Date(dteReceviedddate.value);

                if( mindate.getTime() <= requireddate.getTime() && requireddate.getTime() <= maxdate.getTime()  ){
                    //valid
                    dteReceviedddate.style.border = valid;

                }else {
                    dteReceviedddate.style.border = invalid;


                }




        }

        function dteValidfromKU(){

            var mindate = new Date(dteValidfrom.min);
            var maxdate = new Date(dteValidfrom.max);
            var requireddate   = new Date(dteValidfrom.value);

            if( mindate.getTime() <= requireddate.getTime() && requireddate.getTime() <= maxdate.getTime()  ){
                //valid
                dteValidfrom.style.border = valid;

            }else {
                dteValidfrom.style.border = invalid;


            }



        }

        function dteValidtoKU(){

            var mindate = new Date(dteValidto.min);
            var maxdate = new Date(dteValidto.max);
            var requireddate   = new Date(dteValidto.value);

            if( mindate.getTime() <= requireddate.getTime() && requireddate.getTime() <= maxdate.getTime()  ){
                //valid
                dteValidto.style.border = valid;

            }else {
                dteValidto.style.border = invalid;


            }



        }

        function loadForm() {
            quotation = new Object();
            oldquotation= null;

            //create array list
            quotation.quotationHasItemList = new Array();
             //Auto combo box

            fillCombo(cmbSupplier,"Select Supplier",suppliers,"suppliername","");
            cmbSupplier.disabled = false;

            fillCombo(cmbQuotationReq,"Select Qrcode", quotationrequests ,"qrcode","");
            cmbQuotationReq.disabled = true;



            fillCombo(cmbQuotationStatus,"",  quotationstatuses,"name","valid");
            fillCombo(cmbQAddedBy,"",employees ,"callingname",session.getObject("activeuser").employeeId.callingname);

            quotation.quotationstatus_id = JSON.parse(cmbQuotationStatus.value);
            cmbQuotationStatus.disabled = false;

            quotation.employee_id = JSON.parse(cmbQAddedBy.value);
            cmbQAddedBy.disabled = true;




            dteQAddeddate.value=getCurrenttDateTime('date');
             quotation.addeddate=dteQAddeddate.value;
            dteQAddeddate.disabled = true;

           // Get Next Number Form Data Base
            var nextNumber = httpRequest("/quotation/nextnumber", "GET");
            txtQcode.value = nextNumber.quotationcode;
            quotation.quotationcode = txtQcode.value;
            txtQcode.disabled="disabled";



            //text field empty
            dteReceviedddate.value = "";

            let today = new Date;
            let beforeonweek = new Date();
            beforeonweek.setDate(today.getDate()-7);
            let month = beforeonweek.getMonth()-1;//[0-11]

            let day = beforeonweek.getDate()-7;//range[1-31

            //set mindate
            dteReceviedddate.min= beforeonweek.getFullYear()+"-"+getmonthdate(beforeonweek);
            //set max date
            dteReceviedddate.max=getCurrenttDateTime('date');





            dteValidfrom.value = "";
            //valid from min date
            dteValidfrom.min = getCurrenttDateTime('date');
            let aftertwoweek = new Date();
            aftertwoweek.setDate(today.getDate()+14);
            dteValidfrom.max= aftertwoweek.getFullYear()+"-"+getmonthdate(aftertwoweek);



            let afterthreemonth = new Date();
            afterthreemonth.setDate(today.getDate()+90);
            dteValidto.min= afterthreemonth.getFullYear()+"-"+getmonthdate(afterthreemonth);

            let afteryear= new Date();
            afteryear.setDate(today.getDate()+365);
            dteValidto.max= afteryear.getFullYear()+"-"+getmonthdate(afteryear);

            dteValidto.value = "";
            txtQDes.value = "";







             setStyle(initial);
            txtQcode.style.border=valid;
            dteQAddeddate.style.border=valid;
            cmbQuotationStatus.style.border=valid;
            cmbQAddedBy.style.border=valid;



            disableButtons(false, true, true);

           refreshInnerForm();
        }
        function refreshInnerForm(){
            quotationHasItem = new Object();
            oldquotationHasItem = null;


            //auto fill
            if(cmbQuotationReq.value != ""){

                cmbQuotationRequestCH()


            }else {
                fillCombo(cmbItem,"Select Item", items ,"itemname","");
                cmbItem.disabled = true;
                txtPurchasePrice.disabled = true;


            }
            txtPurchasePrice.value="";





            cmbItem.style.border = initial;
            txtPurchasePrice.style.border = initial;


            //inner Table
            fillInnerTable("tableInneritem" , quotation.quotationHasItemList ,innerModify , innerDelete ,false )
        }
        function btnInnerAddMC(){

            var catext = false;
            for(var index in quotation.quotationHasItemList){
                if(quotation.quotationHasItemList[index].item_id.itemname == quotationHasItem.item_id.itemname){
                    catext = true;
                    break;

                }

            }
           if(catext){


               swal({
                   title: 'Allready Ext..!',icon: "warning",
                   text: '\n',
                   button: false,
                   timer: 1200});


           }else {
               quotation.quotationHasItemList.push(quotationHasItem);
            refreshInnerForm();
           }
        }
        function btnInnerClearMC(){
            if(quotationHasItem.item_id != null ){

                swal({
                    title: " Are you sure to Clear Inner Form?",
                    text: "\n" ,
                    icon: "warning", buttons: true, dangerMode: true,
                }).then((willDelete) => {
                    if (willDelete) {

                        refreshInnerForm()
                    }

                });


            }else {
                refreshInnerForm();
            }
        }
        function innerModify(){}
        function innerDelete(innerob, innerrow) {

            swal({
                title: " Are you sure to remove item?",
                text: "\n" +
                "Item Name :" + innerob.item_id.itemname,
                icon: "warning", buttons: true, dangerMode: true,
            }).then((willDelete) => {
                if (willDelete) {
                    quotation.quotationHasItemList.splice(innerrow,1);
                    refreshInnerForm()
                }

            });
        }
       

        function setStyle(style) {


            txtQcode.style.border = style;
            dteReceviedddate.style.border = style;
            dteValidfrom.style.border = style;
            dteValidto.style.border = style;
            txtQDes.style.border = style;
            dteQAddeddate.style.border = style;
            cmbQuotationReq.style.border = style;
            cmbQuotationStatus.style.border = style;
            cmbQAddedBy.style.border = style;
            cmbSupplier.style.border = style;



        }
        //Button  Disabled by privilage and status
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
            for(index in quotations){
                if(quotations[index].quotationstatus_id.name =="Deleted"){
                    tblQuotation.children[1].children[index].style.color = "#f00";
                    tblQuotation.children[1].children[index].style.border = "2px solid red";
                    tblQuotation.children[1].children[index].lastChild.children[1].disabled = true;
                    tblQuotation.children[1].children[index].lastChild.children[1].style.cursor = "not-allowed";

                }
            }

        }



        function getErrors() {

            var errors = "";
            addvalue = "";

            if (quotation.quotationcode == null){
                errors = errors + "\n" + " Quotation Code Not Entered";
                txtQcode.style.border = invalid;

            } else  addvalue = 1;

            if (cmbSupplier.value == ""){
                cmbSupplier.style.border = invalid;
                errors = errors + "\n" + "Supplier Name Not Selecte";
            }  else
                addvalue = 1;


            if (quotation.quotationrequest_id == null){
                errors = errors + "\n" + " QR Code Not Selected";
                cmbQuotationReq.style.border = invalid;

            } else  addvalue = 1;





            if (quotation.receiveddate == null){
                errors = errors + "\n" + "Quotation Received date Not Entered";
                dteReceviedddate.style.border = invalid;

            } else  addvalue = 1;

            if (quotation.validfrom == null){
                errors = errors + "\n" + "Quotation Valid From  not  Entered";
                dteValidfrom.style.border = invalid;

            } else  addvalue = 1;

            if (quotation.validto == null){
                errors = errors + "\n" + "Quotation Valid to Not Entered";
                dteValidto.style.border = invalid;

            } else  addvalue = 1;





            if (quotation.quotationHasItemList.length == 0){

                cmbItem.style.border = invalid;


                errors = errors + "\n" + "Quotation Item Not Added";
            }
            else  addvalue = 1;


            return errors;

        }

        function btnAddMC(){
            if(getErrors()==""){
                if( txtQDes.value =="" ){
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
                title: "Are you sure to add following Quotation...?" ,
                  text :  "\nQuotation Code : " + quotation.quotationcode +
                          "\nSupplier Name  : " + quotation.quotationrequest_id.supplier_id.suppliername +
                          "\nQR Code  : " + quotation.quotationrequest_id.qrcode +

                          "\nReceived Date: " + quotation.receiveddate +
                        "\nValid From: " + quotation.validfrom +

                        "\nValid To : " + quotation.validto +

                       "\nAdded Date: " + quotation.addeddate +

                      "\nDescription : " + quotation.description +

                      "\nQuotation Status : " + quotation.quotationstatus_id.name +

                    "\nAdded By : " + quotation.employee_id.callingname,
                icon: "warning",
                buttons: true,
                dangerMode: true,
            }).then((willDelete) => {
                if (willDelete) {
                    var response = httpRequest("/quotation", "POST", quotation);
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

            if(oldquotation == null && addvalue == ""){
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

        function fillForm(qu,rowno){
            activerowno = rowno;

            if (oldquotation==null) {
                filldata(qu);
            } else {
                swal({
                    title: "Form has some values, updates values... Are you sure to discard the form ?",
                    text: "\n" ,
                    icon: "warning", buttons: true, dangerMode: true,
                }).then((willDelete) => {
                    if (willDelete) {
                        filldata(qu);
                    }

                });
            }

        }


        function filldata(qu) {
            clearSelection(tblQuotation);
            selectRow(tblQuotation,activerowno,active);

            quotation = JSON.parse(JSON.stringify(qu));
            oldquotation = JSON.parse(JSON.stringify(qu));

            txtQcode.value = quotation.quotationcode;
            dteReceviedddate.value = quotation.receiveddate;
            dteValidfrom.value = quotation.validfrom;
            dteValidto.value = quotation.validto;
            if (quotation.description != null)
                txtQDes.value = quotation.description;
            else txtQDes.value = " --" ;
            dteQAddeddate.value = quotation.addeddate;
            fillCombo(cmbSupplier,"Select Supplier",suppliers,"suppliername",quotation.quotationrequest_id.supplier_id.suppliername );
            cmbSupplier.disabled = true;



            fillCombo(cmbQuotationReq,"Select Qrcode",quotationrequests,"qrcode",quotation.quotationrequest_id.qrcode);
            cmbQuotationReq.disabled = false;

            fillCombo(cmbQuotationStatus,"",  quotationstatuses,"name",quotation.quotationstatus_id.name);
            cmbQuotationStatus.disabled = false;
            fillCombo(cmbQAddedBy,"",employees ,"callingname",quotation.employee_id.callingname);
            cmbQAddedBy.disabled = true;








             disableButtons(true, false, false);
             setStyle(valid);
             if(quotation.description == null)txtQDes.style.border = initial ;

            refreshInnerForm()

            $('#formModal').modal('show')





        }

        function getUpdates() {

            var updates = "";

            if(quotation!=null && oldquotation!=null) {


                if (quotation.quotationcode != oldquotation.quotationcode)
                    updates = updates + "\nQuotation Code is Changed, " + oldquotation.quotationcode+ " into " + quotation.quotationcode;

                if (quotation.receiveddate != oldquotation.receiveddate)
                    updates = updates + "\nReceived Date is Changed"+ oldquotation.receiveddate+ " into " + quotation.receiveddate;

                if (quotation.validfrom != oldquotation.validfrom)
                    updates = updates + "\nValid From is Changed"+ oldquotation.validfrom+ " into " + quotation.validfrom;

                if (quotation.validto != oldquotation.validto)
                    updates = updates + "\nValid To is Changed"+ oldquotation.validto+ " into " + quotation.validto;

                if (quotation.addeddate != oldquotation.addeddate)
                    updates = updates + "\nAdded Date is Changed"+ oldquotation.addeddate+ " into " + quotation.addeddate;

                if (quotation.description != oldquotation.description)
                    updates = updates + "\nDescription  is Changed"+ oldquotation.description+ " into " + quotation.description;

                if (quotation.quotationrequest_id.qrcode != oldquotation.quotationrequest_id.qrcode )
                    updates = updates + "\nQuotation  Status is Changed"+ oldquotation.quotationrequest_id.qrcode + " into " + quotation.quotationrequest_id.qrcode ;


                if (quotation.quotationstatus_id.name != oldquotation.quotationstatus_id.name)
                    updates = updates + "\nQuotation  Status is Changed"+ oldquotation.quotationstatus_id.name+ " into " + quotation.quotationstatus_id.name;

               if (quotation.quotationHasItemList ,oldquotation.quotationHasItemList,'quotation_id' )
                   updates = updates + "\nyQuotation Item   is Changed";

            }

            return updates;

        }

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
                        title: "Are you sure to update following quotation details...?",
                        text: "\n"+ getUpdates(),
                        icon: "warning", buttons: true, dangerMode: true,
                    })
                        .then((willDelete) => {
                        if (willDelete) {
                            var response = httpRequest("/quotation", "PUT", quotation);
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

                            }
                            else{
                                swal({
                                    title: 'Failed to Update as',icon: "error",
                                    text: '\n '+response,
                                    button: true});

                            }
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

        function btnDeleteMC(qu) {
            quotation = JSON.parse(JSON.stringify(qu));

            swal({
                title: "Are you sure to delete following Quotation...?",
                text:
                    "\nQuotation Code : " + quotation.quotationcode +
                    "\nSupplier Name  : " + quotation.quotationrequest_id.supplier_id.suppliername +
                    "\nQR Code  : " + quotation.quotationrequest_id.qrcode +
                    "\nReceived Date: " + quotation.receiveddate +
                    "\nValid From: " + quotation.validfrom +

                    "\nValid To : " + quotation.validto +

                    "\nAdded Date: " + quotation.addeddate +

                    "\nDescription : " + quotation.description +

                    "\nQuotation Status : " + quotation.quotationstatus_id.name +

                    "\nAdded By : " + quotation.employee_id.callingname,

                icon: "warning", buttons: true, dangerMode: true,
            }).then((willDelete)=> {
                if (willDelete) {
                    var responce = httpRequest("/quotation","DELETE",quotation);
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
                            title: "You have following erros....!",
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

       function btnPrintTableMC(qu) {
            //open new table
            var newwindow=window.open();
            formattab = tblQuotation.outerHTML;

            //write print table
           newwindow.document.write("" +
                "<html>" +
                "<head><style type='text/css'>.google-visualization-table-th {text-align: left;} .modifybutton{display: none} .isort{display: none}</style>" +
                "<link rel='stylesheet' href='../resources/bootstrap/css/bootstrap.min.css'/></head>" +
                "<body><div style='margin-top: 50px; '> <h1>Quotation Details : </h1></div>" +
                "<div>"+ formattab+"</div>"+
               "</body>" +
                "</html>");

           setTimeout(function () {newwindow.print(); newwindow.close();},100) ;
        }

      /*  function sortTable(cind) {
            cindex = cind;

         var cprop = tblEmployee.firstChild.firstChild.children[cindex].getAttribute('property');

           if(cprop.indexOf('.') == -1) {
               employees.sort(
                   function (a, b) {
                       if (a[cprop] < b[cprop]) {
                           return -1;
                       } else if (a[cprop] > b[cprop]) {
                           return 1;
                       } else {
                           return 0;
                       }
                   }
               );
           }else {
               employees.sort(
                   function (a, b) {
                       if (a[cprop.substring(0,cprop.indexOf('.'))][cprop.substr(cprop.indexOf('.')+1)] < b[cprop.substring(0,cprop.indexOf('.'))][cprop.substr(cprop.indexOf('.')+1)]) {
                           return -1;
                       } else if (a[cprop.substring(0,cprop.indexOf('.'))][cprop.substr(cprop.indexOf('.')+1)] > b[cprop.substring(0,cprop.indexOf('.'))][cprop.substr(cprop.indexOf('.')+1)]) {
                           return 1;
                       } else {
                           return 0;
                       }
                   }
               );
           }
            fillTable('tblEmployee',employees,fillForm,btnDeleteMC,viewitem);
            clearSelection(tblEmployee);
            loadForm();

            if(activerowno!="")selectRow(tblEmployee,activerowno,active);



        }*/

        function btnCloseModalMC() {

            //Get Cofirmation from the User window.confirm();
            checkerr = getErrors();

            if(oldquotation == null && addvalue == ""){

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