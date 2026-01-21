

 

        window.addEventListener("load", initialize);

        //Initializing Functions

        function initialize() {

            $('[data-toggle="tooltip"]').tooltip()

            btnAdd.addEventListener("click",btnAddMC);
            btnClear.addEventListener("click",btnClearMC);
           // btnUpdate.addEventListener("click",btnUpdateMC);

            cmbItem.addEventListener("change",cmbItemCH);



            txtSearchName.addEventListener("keyup",btnSearchMC);

            txtQuantity.addEventListener("keyup",txtQuantityKU);
            cmbCregno.addEventListener("change",txtdiscountratioKU);


            privilages = httpRequest("../privilage?module=CUSTOMERINVOICE","GET");


            //data list for fill combo box
            customers =httpRequest("../customer/list","GET")
            corders = httpRequest("../corder/list","GET");
            citypes = httpRequest("../citype/list","GET");
            cpaymenttypes = httpRequest("../cpaymenttype/list","GET");
            cistatuses = httpRequest("../cistatus/list","GET");
            employees = httpRequest("../employee/list","GET");

            //Data list  for inner fill combo box
            items= httpRequest("../item/list","GET");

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
            customerinvoices = new Array();
          var data = httpRequest("/customerinvoice/findAll?page="+page+"&size="+size+query,"GET");
            if(data.content!= undefined) customerinvoices = data.content;
            createPagination('pagination',data.totalPages, data.number+1,paginate);
            //filltable(tableid,datalist,refillfunction,deletefunction,dataviewfunction)
            fillTable('tblCinvoice',customerinvoices,viewitem);
            clearSelection(tblCinvoice);

            if(activerowno!="")selectRow(tblCinvoice,activerowno,active);

        }

        function paginate(page) {
            var paginate;
            if(oldtblCinvoice==null){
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

        function viewitem(ci,rowno) {



            viewcustomerinvoice = JSON.parse(JSON.stringify(ci));

            tdctype.innerHTML = viewcustomerinvoice.citype_id.name;
            if(viewcustomerinvoice.customer_id.regno  != null)
                tdcregno.innerHTML =  viewcustomerinvoice.customer_id.regno ;
            else  tdcregno.innerHTML = "-";
            if(viewcustomerinvoice.corder_id.cordercode  != null)
                tdcorder.innerHTML =  viewcustomerinvoice.corder_id.cordercode  ;
            else  tdcorder.innerHTML = "-";
            if(viewcustomerinvoice.cname  != null)
                tdcname.innerHTML =  viewcustomerinvoice.cname ;
            else  tdcname.innerHTML = "-";
            if(viewcustomerinvoice.cmobile  != null)
                tdcmobile.innerHTML =  viewcustomerinvoice.cmobile ;
            else  tdcmobile.innerHTML = "-";
            tdinvoiceno.innerHTML = viewcustomerinvoice.invoiceno;
            tdpdate.innerHTML = viewcustomerinvoice.paiddatetime;


            tdtamount.innerHTML = "Rs. "+toDecimal(viewcustomerinvoice.totalamount);
            tddratio.innerHTML = "Rs. "+toDecimal(viewcustomerinvoice.discountratio);
            tdlprice.innerHTML = "Rs. "+toDecimal(viewcustomerinvoice.lastprice) ;
           /* if(viewcustomerinvoice.description  != null)
                tddes.innerHTML =  viewcustomerinvoice.description ;
            else  tddes.innerHTML = "-";*/
            tdpamount.innerHTML = "Rs. "+toDecimal(viewcustomerinvoice.paidamont);
            tdbamount.innerHTML = "Rs. "+toDecimal(viewcustomerinvoice.balanceamount)
            tdcista.innerHTML = viewcustomerinvoice.cistatus_id.name;
            tdptype.innerHTML = viewcustomerinvoice.cpaymenttype_id.name;
            tdadded.innerHTML = viewcustomerinvoice.employee_id.callingname;






            $('#dataViewModal').modal('show');


        }

         function btnPrintRowMc(){
             var format = printformtable.outerHTML;

             var newwindow=window.open();
             newwindow.document.write("<html>" +
                 "<head><style type='text/css'>.google-visualization-table-th {text-align: left;}</style>" +
                 " <link rel='stylesheet' href='resources/bootstrap/css/bootstrap.min.css'>" +
                 "</head>" +
                 "<body><div style='margin-top: 100px'><h1>Customer Invoice Details :</h1></div>" +
                 "<div>"+format+"</div>" +
                 "<script>printformtable.removeAttribute('style')</script>" +
                 "</body></html>");
             setTimeout(function () {newwindow.print(); newwindow.close();},100);

         }
        function cmbItemCH() {
            txtSalePrice.value = toDecimal(JSON.parse(cmbItem.value).saleprice,2);
            txtSalePrice .style.border = valid;
            txtSalePrice.disabled = true;
            customerinvoiceHasItem.saleprice = txtSalePrice.value;

            txtIdiscountratio.value = toDecimal(JSON.parse(cmbItem.value).discountratio,2);
            txtIdiscountratio .style.border = valid;
            customerinvoiceHasItem.discountratio = txtdiscountratio.value;
            txtIdiscountratio.disabled = true;

            txtLastPrice.value = ( parseFloat(txtSalePrice.value) - (parseFloat(txtSalePrice.value) * parseFloat(txtIdiscountratio.value) /100)).toFixed(2);
            txtLastPrice.style.border = valid
            txtLastPrice.disabled = true;

        }



        function txtdiscountratioKU(){
            if(JSON.parse(cmbCitype.value).name == "Registered"){



                if(cmbCregno.value  != ""){
                  var  cusLoyaltyPoint = parseFloat(JSON.parse(cmbCregno.value).point).toFixed(2);
                  var cusExtPointType = httpRequest("/loyaltypoint/bycuspoint?cuspoint="+cusLoyaltyPoint,"GET");
                    txtdiscountratio.value = parseFloat(cusExtPointType.discountratio).toFixed(2)
                    txtdiscountratio.style.border = valid;


                    txtlprice.value = ( parseFloat(txttotalam.value) - (parseFloat(txttotalam.value) * parseFloat(txtdiscountratio.value) /100)).toFixed(2);
                    txtlprice.disabled = true;
                    txtlprice.style.border = valid;


                }



            }else {




                txtlprice.value = ( parseFloat(txttotalam.value) - (parseFloat(txttotalam.value) * parseFloat(txtdiscountratio.value) /100)).toFixed(2);





                }



        }



        function txtQuantityKU(){

            if(txtQuantity.value != 0){
                txtLineTotal.value = (parseFloat(txtSalePrice.value) * parseFloat(txtQuantity.value)).toFixed(2);
                txtLineTotal.style.border = valid;
                customerinvoiceHasItem.linetotal = txtLineTotal.value;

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




        function loadForm() {
            customerinvoice = new Object();
            oldcustomerinvoice = null;

            //create array list
            customerinvoice.customerinvoiceHasItemList = new Array();

            //Auto combo boxw
            fillCombo(cmbCitype,"Select Customer Invoice Type",citypes,"name","");
            fillCombo(cmbCregno,"Select Customer Registration Number",customers,"regno","");
            fillCombo(cmbCOrdercode,"Select Customer Order",corders,"cordercode","");
            fillCombo(cmbptype,"Select Payment Type",cpaymenttypes,"name","");



            fillCombo(cmbCinvioceStatus,"",cistatuses ,"name","Created");
            fillCombo(cmbAddedBy,"",employees ,"callingname",session.getObject("activeuser").employeeId.callingname);

            customerinvoice.cistatus_id  = JSON.parse(cmbCinvioceStatus.value);
            cmbCinvioceStatus.disabled = false;

            customerinvoice.employee_id = JSON.parse(cmbAddedBy.value);
            cmbAddedBy.disabled = true;



            dtePaidD.value=getCurrenttDateTime('datetime');
            customerinvoice.paiddatetime=dtePaidD.value;
            dtePaidD.disabled = true;







            // Get Next Number Form Data Base
            var nextNumber = httpRequest("/customerinvoice/nextnumber", "GET");
            txtCinvoice.value = nextNumber.invoiceno;
            customerinvoice.invoiceno = txtCinvoice.value;
            txtCinvoice.disabled="disabled";


            txtFirstname.value = "";
            txtMobile.value = "";
            txttotalam.value = "";
            txtdiscountratio.value = "0";

            txtlprice.value = "";
            txtPamount.value = "";
            txtBamount.value = "";
            txtDes.value = "";



            setStyle(initial);

            cmbCinvioceStatus.style.border=valid;
            cmbAddedBy.style.border=valid;
            dtePaidD.style.border=valid;


            txtCinvoice.style.border=valid;

            disableButtons(false, true, true);

             refreshInnerForm();
        }
        function refreshInnerForm(){
            customerinvoiceHasItem = new Object();
            oldcustomerinvoiceHasItem= null;

            var totalamount = 0;


            //auto fill
            fillCombo(cmbItem,"Select Item", items ,"itemname","");
            cmbItem.style.border = initial;

            txtSalePrice.value = "";
            txtQuantity.value = "";
            txtLineTotal.value = "";
            txtIdiscountratio.value = "";
            txtLastPrice.value = "";

            txtSalePrice.style.border = initial;
            txtQuantity.style.border = initial;
            txtLineTotal.style.border = initial;
            txtLastPrice.style.border = initial;
            txtIdiscountratio.style.border = initial;


            //inner Table
            fillInnerTable("tableInneritem" , customerinvoice.customerinvoiceHasItemList ,innerModify , innerDelete ,true)

            for (var index in customerinvoice.customerinvoiceHasItemList){

                totalamount = (parseFloat(totalamount) + parseFloat(customerinvoice.customerinvoiceHasItemList[index].linetotal)).toFixed(2);
            }
            if(totalamount  != 0) {

                txttotalam.value = totalamount;
                customerinvoice.totalamount = txttotalam.value;

                if (oldcustomerinvoice != null && customerinvoice.totalamount != oldcustomerinvoice.totalamount) {
                    txttotalam.style.border = updated;
                } else {
                    txttotalam.style.border = valid;
                }
            }else {
                txttotalam.value = 0.00;
                txttotalam.disabled = true;
                customerinvoice.totalamount = null;
            }



        }






        function getErrorsFromInnerForm(){

            var errors = "";

            if (customerinvoiceHasItem.item_id == null){
                errors = errors + "\n" + "Item Not  Selected";
                cmbItem.style.border = invalid;
            }


            if (customerinvoiceHasItem.qty == null){
                errors = errors + "\n" + "Customer Invoice  Qty Not Entered";
                txtQuantity.style.border = invalid;
            }
            return errors;
        }


        function btnInnerAddMC() {

            if (getErrorsFromInnerForm() == "") {

                var itenext = false;

                for (var index in customerinvoice.customerinvoiceHasItemList) {
                    if (customerinvoice.customerinvoiceHasItemList[index].item_id.itemname == customerinvoiceHasItem.item_id.itemname) {
                        itenext = true;
                        break;
                    }
                }
                if (itenext) {


                    swal({
                        title: 'Allready Ext..!', icon: "warning",
                        text: '\n',
                        button: false,
                        timer: 1200
                    });
                } else {
                    customerinvoice.customerinvoiceHasItemList.push(customerinvoiceHasItem);
                    refreshInnerForm();
                }
            }
        }
        function innerModify(){}
        function btnInnerClearMC(){
            if(customerinvoiceHasItem.item_id != null ){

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

        function innerDelete(innerob, innerrow) {

            swal({
                title: " Are you sure to remove Item?",
                text: "\n" +
                    "Item Name :" + innerob.item_id.itemname,
                icon: "warning", buttons: true, dangerMode: true,
            }).then((willDelete) => {
                if (willDelete) {
                    customerinvoice.customerinvoiceHasItemList.splice(innerrow,1);
                    refreshInnerForm()
                }

            });
        }



        function setStyle(style) {



            txtCinvoice.style.border = style;
            txtFirstname.style.border = style;
            txtMobile.style.border = style;
            txttotalam.style.border = style;
            txtdiscountratio.style.border = style;
            txtlprice.style.border = style;
            txtPamount.style.border = style;
            txtBamount.style.border = style;
            dtePaidD.style.border = style;
            txtDes.style.border = style;
            cmbCitype.style.border = style;
            cmbCregno.style.border = style;
            cmbCOrdercode.style.border = style;
            cmbptype.style.border = style;
            cmbCinvioceStatus.style.border = style;
            cmbAddedBy.style.border = style;






        }
        //Button  Disabled by privilage and status
        function disableButtons(add, upd, del) {
           //set disable for add button
            if (add || !privilages.add) {
                btnAdd.setAttribute("disabled", "disabled");
                $('#btnAdd').css('cursor','not-allowed');
            }
            else {
                btnAdd.removeAttribute("disabled");
                $('#btnAdd').css('cursor','pointer')
            }



            //display only view button
            for(var index in customerinvoices){


                    tblCinvoice.children[1].children[index].lastChild.children[0].style.display = "none";
                    tblCinvoice.children[1].children[index].lastChild.children[1].style.cursor = "none";



            }

        }






        function getErrors() {

            var errors = "";
            addvalue = "";

            if (customerinvoice.invoiceno == null){
                txtCinvoice.style.border = invalid;

                errors = errors + "\n" + "customerinvoice Code Not Enter";
            }

            else  addvalue = 1;

            if (customerinvoice.citype_id  == null){
                cmbCitype.style.border = invalid;

                errors = errors + "\n" + "Customer Invoice Type Not  Enter";
            }

            else  addvalue = 1;

            if (customerinvoice.totalamount == null){
                txttotalam.style.border = invalid;
                errors = errors + "\n" + " Total Amount Not  Enter";
            }

            else  addvalue = 1;

            if (customerinvoice.discountratio == null){
                txtdiscountratio.style.border = invalid;

                errors = errors + "\n" + "Discount Ratio Not Enter";
            }

            else  addvalue = 1;

            if (customerinvoice.lastprice  == null){
                txtlprice.style.border = invalid;

                errors = errors + "\n" + "Last Price Not Enter";
            }

            else  addvalue = 1;

            if (customerinvoice.cpaymenttype_id  == null){
                cmbptype.style.border = invalid;

                errors = errors + "\n" + "Added Date Not Enter ";
            }

            else  addvalue = 1;




            if (customerinvoice.paidamount == null){
                txtPamount.style.border = invalid;

                errors = errors + "\n" + "Paid Amount Not Entered";
            }

            else  addvalue = 1;
            if (customerinvoice.balanceamount == null){
                txtBamount.style.border = invalid;

                errors = errors + "\n" + "Balance Amount Not Entered";
            }

            else  addvalue = 1;
            if (customerinvoice.paiddatetime == null){
                dtePaidD.style.border = invalid;

                errors = errors + "\n" + "Paid Date Not Entered";
            }

            else  addvalue = 1;
            if (customerinvoice.customerinvoicestatus_id == null){
                cmbCinvioceStatus.style.border = invalid;

                errors = errors + "\n" + "Customer Invioce Status Not Selected";
            }

            else  addvalue = 1;

            if (customerinvoice.customerinvoiceHasItemList.length == 0){

                cmbItem.style.border = invalid;


                errors = errors + "\n" + "customerinvoice Item  Not Added";
            }
            else  addvalue = 1;


            return errors;

        }

        function btnAddMC(){
            if(getErrors()==""){
                if( txtDes.value =="" || cmbCregno.value =="" || cmbCOrdercode.value =="" || txtFirstname.value =="" ||  txtMobile.value ==""   ){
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
                title: "Are you sure to add following Customer Invoice...?" ,
                text : "\nInvoice No : " + customerinvoice.invoiceno +
                    "\nCustomer Invoice Type : " + customerinvoice.citype_id.name  +
                    "\nCustomer Registration No: " + customerinvoice.customer_id.regno +
                    "\nCustomer Order Code : " + customerinvoice.corder_id.cordercode +
                    "\nCustomer Name : " + customerinvoice.cname +
                    "\nCustomer Mobile : " + customerinvoice.cmobile +
                    "\nTotal Amount : " + customerinvoice.totalamount  +
                    "\nDiscount Ratio : " + customerinvoice.discountratio  +
                    "\nLast Price : " + customerinvoice.lastprice  +
                    "\nCustomer Payment Type : " + customerinvoice.cpaymenttype_id.name +
                    "\nPaid Amount : " + customerinvoice.paidamount  +
                    "\nBalance Amount: " + customerinvoice.balanceamount  +
                    "\nPaid Date: " + customerinvoice.paiddatetime +
                    "\nDescription : " + customerinvoice.description +
                    "\nCustomer Invioce Status : " + customerinvoice.customerinvoicestatus_id.name +
                    "\nAdded By : " + customerinvoice.employee_id.callingname,

                icon: "warning",
                buttons: true,
                dangerMode: true,
            }).then((willDelete) => {
                if (willDelete) {
                    var response = httpRequest("/customerinvioce", "POST", customerinvioce);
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

            if(oldcustomerinvoice == null && addvalue == ""){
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

        function fillForm(ci,rowno){
            activerowno = rowno;

            if (oldcustomerinvoice==null) {
                filldata(ci);
            } else {
                swal({
                    title: "Form has some values, updates values... Are you sure to discard the form ?",
                    text: "\n" ,
                    icon: "warning", buttons: true, dangerMode: true,
                }).then((willDelete) => {
                    if (willDelete) {
                        filldata(ci);
                    }

                });
            }

        }


      /*  function filldata(co) {
            clearSelection(tblCorder);
            selectRow(tblCorder,activerowno,active);

            corder = JSON.parse(JSON.stringify(co));
            oldcorder = JSON.parse(JSON.stringify(co));


            txtCcode.value = corder.cordercode ;
            dteRequired.value = corder.requireddate ;
            txttotalam.value = corder.totalamount ;
            txtDiscountratio.value = corder.discountratio ;
            txtnetamount.value = corder.netamount ;

            if (corder.description != null)
                txtDes.value = corder.description;
            else txtDes.value = " --" ;


            dteAddeddate.value = corder.addeddate;

            fillCombo(cmbCustomer,"",customers,"regno","");
            fillCombo(cmbCorderStatus,"",corderstatuses,"name","Pending");
            cmbCorderStatus.disabled = false;
            fillCombo(cmbAddedBy,"",employees ,"callingname",session.getObject("activeuser").employeeId.callingname);
            cmbAddedBy.disabled = true;

            disableButtons(true, false, false);
            setStyle(valid);

            if(corder.description == null)txtDes.style.border = initial ;



            refreshInnerForm()
            $('#formModal').modal('show')





        }

        function getUpdates() {

            var updates = "";

            if(corder!=null && oldcorder!=null) {


                if (corder.cordercode != oldcorder.cordercode)
                    updates = updates + "\nCorder Code is Changed, " + oldcorder.cordercode+ " into " + corder.cordercode;

                if (corder.customer_id.regno != oldcorder.customer_id.regno)
                    updates = updates + "\nCustomer Reg No is Changed"+ oldcorder.customer_id.regno+ " into " + corder.customer_id.regno;

                if (corder.requireddate != oldcorder.requireddate)
                    updates = updates + "\nRequired date is Changed"+ oldcorder.requireddate+ " into " + corder.requireddate;

                if (corder.totalamount != oldcorder.totalamount)
                    updates = updates + "\nTotal Amount is Changed"+ oldcorder.totalamount+ " into " + corder.totalamount;

                if (corder.discountratio != oldcorder.discountratio)
                    updates = updates + "\nDiscount Ratio is Changed"+ oldcorder.discountratio+ " into " + corder.discountratio;

                if (corder.netamount != oldcorder.netamount)
                    updates = updates + "\nNet Amount  is Changed"+ oldcorder.netamount+ " into " + corder.netamount;





                if (corder.description != oldcorder.description)
                    updates = updates + "\nDescription  is Changed"+ oldcorder.description+ " into " + corder.description;



                if (corder.corderstatus_id.name != oldcorder.corderstatus_id.name)
                    updates = updates + "\nCorder Status is Changed"+ oldcorder.corderstatus_id.name+ " into " + corder.corderstatus_id.name;

                if (isEqual(corder.corderHasItemList ,oldcorder.corderHasItemList,'item_id' ))
                    updates = updates + "\nCorder item  is Changed";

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
                        title: "Are you sure to update following Customer Order details...?",
                        text: "\n"+ getUpdates(),
                        icon: "warning", buttons: true, dangerMode: true,
                    })
                        .then((willDelete) => {
                        if (willDelete) {
                            var response = httpRequest("/corder", "PUT", corder);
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

        }*/

        function btnDeleteMC(ci) {
            customerinvoice = JSON.parse(JSON.stringify(ci));

            swal({
                title: "Are you sure to delete following purchase order...?",
                text:   "\nInvoice No : " + customerinvoice.invoiceno +
                    "\nCustomer Invoice Type : " + customerinvoice.citype_id.name  +
                    "\nCustomer Registration No: " + customerinvoice.customer_id.regno +
                    "\nCustomer Order Code : " + customerinvoice.corder_id.cordercode +
                    "\nCustomer Name : " + customerinvoice.cname +
                    "\nCustomer Mobile : " + customerinvoice.cmobile +
                    "\nTotal Amount : " + customerinvoice.totalamount  +
                    "\nDiscount Ratio : " + customerinvoice.discountratio  +
                    "\nLast Price : " + customerinvoice.lastprice  +
                    "\nCustomer Payment Type : " + customerinvoice.cpaymenttype_id.name +
                    "\nPaid Amount : " + customerinvoice.paidamount  +
                    "\nBalance Amount: " + customerinvoice.balanceamount  +
                    "\nPaid Date: " + customerinvoice.paiddatetime +
                    "\nDescription : " + customerinvoice.description +
                    "\nCustomer Invioce Status : " + customerinvoice.cistatus_id.name +
                    "\nAdded By : " + customerinvoice.employee_id.callingname,

                icon: "warning", buttons: true, dangerMode: true,
            }).then((willDelete)=> {
                if (willDelete) {
                    var responce = httpRequest("/customerinvoice","DELETE",customerinvoice);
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

       function btnPrintTableMC(sup) {
            //open new table
            var newwindow=window.open();
            formattab = tblCorder.outerHTML;

            //write print table
           newwindow.document.write("" +
                "<html>" +
                "<head><style type='text/css'>.google-visualization-table-th {text-align: left;} .modifybutton{display: none} .isort{display: none}</style>" +
                "<link rel='stylesheet' href='../resources/bootstrap/css/bootstrap.min.css'/></head>" +
                "<body><div style='margin-top: 150px; '> <h1>Customer Order Details : </h1></div>" +
                "<div>"+ formattab+"</div>"+
               "</body>" +
                "</html>");

           setTimeout(function () {newwindow.print(); newwindow.close();},100) ;
        }


        function btnCloseModalMC() {

            //Get Cofirmation from the User window.confirm();
            checkerr = getErrors();

            if(oldcustomerinvoice == null && addvalue == ""){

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





