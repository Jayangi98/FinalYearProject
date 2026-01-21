

 

        window.addEventListener("load", initialize);

        //Initializing Functions

        function initialize() {

            $('[data-toggle="tooltip"]').tooltip()

            //Event handler function binding

            btnAdd.addEventListener("click",btnAddMC);
            btnClear.addEventListener("click",btnClearMC);
            btnUpdate.addEventListener("click",btnUpdateMC)

            cmbItem.addEventListener("change",cmbItemCH);

            //Search feild event handler binder
            txtSearchName.addEventListener("keyup",btnSearchMC);

            txtQuantity.addEventListener("keyup",txtQuantityKU);

            //get privilage object for given module
            privilages = httpRequest("../privilage?module=SUPLIERRETURN","GET");


            //data list for fill combo box

            suppliers = httpRequest("../supplier/list","GET");
            supplierreturnstatuses = httpRequest("../supplierreturnstatus/list","GET");
            employees = httpRequest("../employee/list","GET");


            //Data list  for inner fill combo box
            items = httpRequest("../item/list","GET");
            returnreasons = httpRequest("../returnreason/list","GET");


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
            supplierreturns = new Array();
            var data = httpRequest("/supplierreturn/findAll?page="+page+"&size="+size+query,"GET");
            if(data.content!= undefined) supplierreturns = data.content;
            createPagination('pagination',data.totalPages, data.number+1,paginate);
            //filltable(tableid,datalist,refillfunction,deletefunction,dataviewfunction)
            fillTable('tblSReturn',supplierreturns,fillForm,btnDeleteMC,viewitem);
            clearSelection(tblSReturn);

            if(activerowno!="")selectRow(tblSReturn,activerowno,active);

        }

        function paginate(page) {
            var paginate;
            if(oldemployee==null){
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

      function viewitem(sr,rowno) {



          viewsupplierreturn = JSON.parse(JSON.stringify(sr));

          tdsrcode.innerHTML = viewsupplierreturn.supplierreturncode;
          tdsname.innerHTML = viewsupplierreturn.supplier_id.suppliername;
          tdtamount.innerHTML =  "Rs. "+toDecimal(viewsupplierreturn.totalamount) ;
          tddes.innerHTML = viewsupplierreturn.description ;
          tddate.innerHTML = viewsupplierreturn.addeddate;
          tdsrsta.innerHTML = viewsupplierreturn.supplierreturnstatus_id.name;
          tdadded.innerHTML = viewsupplierreturn.employee_id.callingname;




          //inner Table
          fillInnerTable("tablePrintInnerItem" , viewsupplierreturn.supplierreturnHasItemList ,innerModify , innerDelete ,innerview )

          $('#dataViewModal').modal('show');


         }

         function btnPrintRowMc(){
             var format = printformtable.outerHTML;

             var newwindow=window.open();
             newwindow.document.write("<html>" +
                 "<head><style type='text/css'>.google-visualization-table-th {text-align: left;}</style>" +
                 " <link rel='stylesheet' href='resources/bootstrap/css/bootstrap.min.css'>" +
                 "</head>" +
                 "<body><div style='margin-top: 100px'><h1>Supplier Return Details :</h1></div>" +
                 "<div>"+format+"</div>" +
                 "<script>printformtable.removeAttribute('style')</script>" +
                 "</body></html>");
             setTimeout(function () {newwindow.print(); newwindow.close();},100);

         }
        function txtQuantityKU(){
            if(txtQuantity.value != 0){
                txtLineTotal.value = (parseFloat(txtPurchasePrice.value) * parseFloat(txtQuantity.value)).toFixed(2);
                txtLineTotal.style.border = valid;
                supplierreturnHasItem.linetotal = txtLineTotal.value;

            }else {

                swal({
                    title: 'Quantity Cann\'t 0 !',icon: "warning",
                    text: '\n',
                    button: false,
                    timer: 1200});
                txtQuantity.style.border = invalid;
                txtLineTotal.value = 0.00;

            }

        }
        function cmbItemCH(){



        }


        function loadForm() {
            supplierreturn = new Object();
            oldsupplierreturn = null;

            //create array list
            supplierreturn.supplierreturnHasItemList = new Array();
             //Auto combo box
            fillCombo(cmbSupllier,"Select Supplier",suppliers,"suppliername","");



            fillCombo(cmbSRStatus,"",supplierreturnstatuses ,"name","Return");
            fillCombo(cmbAddedBy,"",employees ,"callingname",session.getObject("activeuser").employeeId.callingname);

            supplierreturn.supplierreturnstatus_id    = JSON.parse(cmbSRStatus.value);
            cmbSRStatus.disabled = false;

            supplierreturn.employee_id = JSON.parse(cmbAddedBy.value);
            cmbAddedBy.disabled = true;




            dteAddeddate.value=getCurrenttDateTime('date');
            supplierreturn.addeddate=dteAddeddate.value;
            dteAddeddate.disabled = true;

            // Get Next Number Form Data Base
             var nextNumber = httpRequest("/supplierreturn/nextnumber", "GET");
            txtSRcode.value = nextNumber.supplierreturncode;
            supplierreturn.supplierreturncode = txtSRcode.value;
            txtSRcode.disabled="disabled";

            //text field empty

            txttotalam.value="";
            txtDes.value="";


            setStyle(initial);

            cmbSRStatus.style.border=valid;
            cmbAddedBy.style.border=valid;
            dteAddeddate.style.border=valid;
            txtSRcode.style.border=valid;

             disableButtons(false, true, true);

             refreshInnerForm();
        }
        function refreshInnerForm(){
            supplierreturnHasItem = new Object();
            oldsupplierreturnHasItem = null;

            totalamount = 0;

            //auto fill
            fillCombo(cmbItem,"Select Item", items ,"itemname","");
            fillCombo(cmbRreason,"Select Reason", returnreasons ,"name","");

            txtPurchasePrice.value="";
            txtQuantity.value="";
            txtLineTotal.value="";



            cmbItem.style.border = initial;
            cmbRreason.style.border = initial;

            txtPurchasePrice.style.border = initial;
            txtQuantity.style.border = initial;
            txtLineTotal.style.border = initial;


            //inner Table
            fillInnerTable("tableInneritem",  supplierreturn.supplierreturnHasItemList  ,innerModify , innerDelete ,true )

            if( supplierreturn.supplierreturnHasItemList .length != 0){
                for(var index in  supplierreturn.supplierreturnHasItemList ){
                    totalamount = (parseFloat(totalamount) + parseFloat( supplierreturn.supplierreturnHasItemList [index].linetotal)).toFixed(2);

                }

                txttotalam.value = totalamount;
                supplierreturn.totalamount = txttotalam.value;
                if(oldsupplierreturn != null && supplierreturn.totalamount != oldsupplierreturn.totalamount){
                    txttotalam.style.border = updated;
                }else {
                    txttotalam.style.border = valid;

                }


            }
            btnInnerUpdate.disabled =true;
            btnInnerAdd.disabled = false;
        }
        function btnInnerAddMC(){

            var catext = false;
            for(var index in  supplierreturn.supplierreturnHasItemList ){
                if( supplierreturn.supplierreturnHasItemList [index].item_id.itemname == supplierreturnHasItem.item_id.itemname){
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


           }
           else {

                   supplierreturn.supplierreturnHasItemList.push(supplierreturnHasItem);
                   refreshInnerForm();




           }
        }
        function btnInnerClearMC(){
            if(supplierreturnHasItem.item_id != null ){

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
        function innerModify(ob,innrrowno){

            innrrow = innrrowno;
            supplierreturnHasItem = ob;

            btnInnerUpdate.disabled =false;
            btnInnerAdd.disabled = true;

            fillCombo(cmbItem,"Select Item", items ,"itemname",supplierreturnHasItem.item_id.itemname);
            cmbItem.disabled = true;
            fillCombo(cmbRreason,"Select Reason", returnreasons ,"name",supplierreturnHasItem.returnreason_id.name);
            cmbRreason.disabled = true;
            
            txtPurchasePrice.value = parseFloat(supplierreturnHasItem.purchaseprice).toFixed(2);
            txtPurchasePrice.disabled = true;
            txtQuantity.value = supplierreturnHasItem.qty ;
            txtQuantity.disabled = false;
            txtLineTotal.value = parseFloat(supplierreturnHasItem.linetotal).toFixed(2);
            txtLineTotal.disabled = true;

        }
        function btnInnerUpdateMC(){
            supplierreturn.supplierreturnHasItemList[innrrow] = supplierreturnHasItem;
            refreshInnerForm()
        }
        function innerDelete(innerob, innerrow) {

            swal({
                title: " Are you sure to remove Item?",
                text: "\n" +
                "Item Name :" + innerob.item_id.itemname,
                icon: "warning", buttons: true, dangerMode: true,
            }).then((willDelete) => {
                if (willDelete) {
                    supplierreturn.supplierreturnHasItemList.splice(innerrow,1);
                    refreshInnerForm()
                }

            });
        }
        function innerview() {


        }

        function setStyle(style) {

            txtSRcode.style.border = style;
            cmbSupllier.style.border = style;
            txttotalam.style.border = style;
            txtDes.style.border = style;
            dteAddeddate.style.border = style;
            cmbAddedBy.style.border = style;
            cmbSRStatus.style.border = style;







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
            for(index in supplierreturns){
                if(supplierreturns[index].supplierreturnstatus_id.name =="Deleted"){
                    tblSReturn.children[1].children[index].style.color = "#f00";
                    tblSReturn.children[1].children[index].style.border = "2px solid red";
                    tblSReturn.children[1].children[index].lastChild.children[1].disabled = true;
                    tblSReturn.children[1].children[index].lastChild.children[1].style.cursor = "not-allowed";

                }
            }

        }




        function getErrors() {

            var errors = "";
            addvalue = "";

            if (supplierreturn.supplierreturncode == null){
                txtSRcode.style.border = invalid;
                errors = errors + "\n" + "Supplier Return Code Not Enter";
            }

            else  addvalue = 1;

            if (supplierreturn.supplier_id  == null){
                cmbSupllier.style.border = invalid;
                errors = errors + "\n" + "Supplier Name Not  Enter";

            }
            else  addvalue = 1;



            if (supplierreturn.totalamount  == null){
                txttotalam.style.border = invalid;
                errors = errors + "\n" + "Total Amount Not Enter";

            }
            else  addvalue = 1;

            if (supplierreturn.addeddate  == null){
                dteAddeddate.style.border = invalid;
                errors = errors + "\n" + "Added Date Not Enter ";
            }

            else  addvalue = 1;


            if (supplierreturn.supplierreturnstatus_id   == null){
                cmbSRStatus.style.border = invalid;
                errors = errors + "\n" + "Supplier Return Status Not Selected";
            }

            else  addvalue = 1;

            if (supplierreturn.employee_id   == null){
                cmbAddedBy.style.border = invalid;
                errors = errors + "\n" + "Added By Not Selected";
            }

            else  addvalue = 1;


            if (supplierreturn.supplierreturnHasItemList.length == 0){

                cmbItem.style.border = invalid;


                errors = errors + "\n" + "Supplier Return Item  Not Added";
            }
            else  addvalue = 1;


            return errors;

        }


        function btnAddMC(){
            if(getErrors()==""){
                if(
                    txtDes.value =="" ){
                    swal({title: "Are you sure to continue...?",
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
                title: "Are you sure to add following Supplier Returns...?" ,
                 text : "\nSupplier Return Code : " + supplierreturn.supplierreturncode +
                       "\nSupplier Name : " + supplierreturn.supplier_id.suppliername  +

                     "\nTotal Amount : " + supplierreturn.totalamount  +
                      "\nAdded Date: " + supplierreturn.addeddate +
                      "\nDescription : " + supplierreturn.description +
                     "\nSupllier Return Status  : " + supplierreturn.supplierreturnstatus_id.name +
                     "\nAdded By : " + supplierreturn.employee_id.callingname,

                icon: "warning",
                buttons: true,
                dangerMode: true,
            }).then((willDelete) => {
                if (willDelete) {
                    var response = httpRequest("/supplierreturn", "POST", supplierreturn);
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

            if(oldsupplierreturn == null && addvalue == ""){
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

        function fillForm(sr,rowno){
            activerowno = rowno;

            if (oldsupplierreturn==null) {
                filldata(sr);
            } else {
                swal({
                    title: "Form has some values, updates values... Are you sure to discard the form ?",
                    text: "\n" ,
                    icon: "warning", buttons: true, dangerMode: true,
                }).then((willDelete) => {
                    if (willDelete) {
                        filldata(sr);
                    }

                });
            }

        }


        function filldata(sr) {
            clearSelection(tblSReturn);
            selectRow(tblSReturn,activerowno,active);

            supplierreturn = JSON.parse(JSON.stringify(sr));
            oldsupplierreturn = JSON.parse(JSON.stringify(sr));


            txtSRcode.value = supplierreturn.supplierreturncode;
            txttotalam.value = supplierreturn.totalamount ;
            if (supplierreturn.description != null)
                txtDes.value = supplierreturn.description;
            else txtDes.value = " --" ;
            dteAddeddate.value = supplierreturn.addeddate ;

            fillCombo(cmbSupllier,"Select Supplier",suppliers,"suppliername",supplierreturn.supplier_id.suppliername);

           


            fillCombo(cmbAddedBy,"",employees ,"callingname",supplierreturn.employee_id.callingname)
            fillCombo(cmbSRStatus,"",  supplierreturnstatuses,"name",supplierreturn.supplierreturnstatus_id.name);
            cmbSRStatus.disabled = false;

            disableButtons(true, false, false);
            setStyle(valid);

            if(supplierreturn.description == null)txtDes.style.border = initial ;




            refreshInnerForm()
            $('#formModal').modal('show')






        }

        function getUpdates() {

            var updates = "";

            if(supplierreturn!=null && oldsupplierreturn!=null) {

                if (supplierreturn.supplierreturncode != oldsupplierreturn.supplierreturncode)
                    updates = updates + "\nsupplierreturn Name is Changed, " + oldsupplierreturn.supplierreturncode + " into " + supplierreturn.supplierreturncode                                ;

                if (supplierreturn.supplier_id.suppliername != oldsupplierreturn.supplier_id.suppliername)
                    updates = updates + "\nSupplier Name is Changed"+ oldsupplierreturn.supplier_id.suppliername+ " into " + supplierreturn.supplier_id.suppliername;

                if (supplierreturn.totalamount  != oldsupplierreturn.totalamount )
                    updates = updates + "\nTotal Amount is Changed"+ oldsupplierreturn.totalamount + " into " + supplierreturn.totalamount ;

                if (supplierreturn.addeddate  != oldsupplierreturn.addeddate )
                    updates = updates + "\nAdded Date  is Changed"+ oldsupplierreturn.addeddate + " into " + supplierreturn.addeddate ;



                if (supplierreturn.description != oldsupplierreturn.description)
                    updates = updates + "\nDescription  is Changed"+ oldsupplierreturn.description+ " into " + supplierreturn.description;

                if (supplierreturn.supplierreturnstatus_id.name != oldsupplierreturn.supplierreturnstatus_id.name)
                    updates = updates + "\nsupplierreturn Status is Changed"+ oldsupplierreturn.supplierreturnstatus_id.name+ " into " + supplierreturn.supplierreturnstatus_id.name;

                if (isEqual(supplierreturn.supplierreturnHasItemList ,oldsupplierreturn.supplierreturnHasItemList,'item_id' ))
                    updates = updates + "\nsupplierreturn  item  is Changed";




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
                        title: "Are you sure to update following supplierreturn  details...?",
                        text: "\n"+ getUpdates(),
                        icon: "warning", buttons: true, dangerMode: true,
                    })
                        .then((willDelete) => {
                        if (willDelete) {
                            var response = httpRequest("/supplierreturn", "PUT", supplierreturn);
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

        function btnDeleteMC(sr) {
            supplierreturn = JSON.parse(JSON.stringify(sr));

            swal({
                title: "Are you sure to delete following supplier return ...?",
                text: "\nSupplier Return Code : " + supplierreturn.supplierreturncode +
                    "\nSupplier Name : " + supplierreturn.supplier_id.suppliername  +
                    "\nTotal Amount : " + supplierreturn.totalamount  +
                    "\nAdded Date: " + supplierreturn.addeddate +
                    "\nDescription : " + supplierreturn.description +
                    "\nSupllier Return Status  : " + supplierreturn.supplierreturnstatus_id.name +
                    "\nAdded By : " + supplierreturn.employee_id.callingname,


                icon: "warning", buttons: true, dangerMode: true,
            }).then((willDelete)=> {
                if (willDelete) {
                    var responce = httpRequest("/supplierreturn","DELETE",supplierreturn);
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

       function btnPrintTableMC(sr) {
            //open new table
            var newwindow=window.open();
            formattab = tblSReturn.outerHTML;

            //write print table
           newwindow.document.write("" +
                "<html>" +
                "<head><style type='text/css'>.google-visualization-table-th {text-align: left;} .modifybutton{display: none} .isort{display: none}</style>" +
                "<link rel='stylesheet' href='../resources/bootstrap/css/bootstrap.min.css'/></head>" +
                "<body><div style='margin-top: 50px; '> <h1>Supplier Return Details : </h1></div>" +
                "<div>"+ formattab+"</div>"+
               "</body>" +
                "</html>");

           setTimeout(function () {newwindow.print(); newwindow.close();},100) ;
        }

        /*function sortTable(cind) {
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

            if(oldsupplierreturn == null && addvalue == ""){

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