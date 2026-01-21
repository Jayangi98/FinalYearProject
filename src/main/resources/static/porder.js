

 

        window.addEventListener("load", initialize);

        //Initializing Functions

        function initialize() {
            //tooltip
            $('[data-toggle="tooltip"]').tooltip();
            //select2
          //  $('.js-example-basic-single').select2();

            //Event handler function binding

            btnAdd.addEventListener("click",btnAddMC);
            btnClear.addEventListener("click",btnClearMC);
            btnUpdate.addEventListener("click",btnUpdateMC);

            //Event handler function binding

            cmbSupplier.addEventListener("change",cmbSupplierCH);
            cmbQcode.addEventListener("change",cmbQuotationCH);
            cmbItem.addEventListener("change",cmbItemCH);



            //Search feild event handler binder
            txtSearchName.addEventListener("keyup",btnSearchMC);

            txtQuantity.addEventListener("keyup",txtQuantityKU);
            dteRequired.addEventListener("keyup",dteRequiredKU);

            //get privilage object for given module
            privilages = httpRequest("../privilage?module=PORDER","GET");


            //data list for fill combo box
            quotations =httpRequest("../quotation/list","GET")
            suppliers = httpRequest("../supplier/list","GET");
            porderstatuses = httpRequest("../porderstatus/list","GET");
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
            porders = new Array();
          var data = httpRequest("/porder/findAll?page="+page+"&size="+size+query,"GET");
            if(data.content!= undefined) porders = data.content;
            createPagination('pagination',data.totalPages, data.number+1,paginate);
            //filltable(tableid,datalist,refillfunction,deletefunction,dataviewfunction)
            fillTable('tblPorder',porders,fillForm,btnDeleteMC,viewitem);
            clearSelection(tblPorder);

            if(activerowno!="")selectRow(tblPorder,activerowno,active);

        }

        function paginate(page) {
            var paginate;
            if(oldporder==null){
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

      function viewitem(po,rowno) {



            viewporder = JSON.parse(JSON.stringify(po));

          tdpordercode.innerHTML = viewporder.pordercode;
          tdsname.innerHTML = viewporder.supplier_id.suppliername;
          tdqcode.innerHTML = viewporder.quotation_id.quotationcode;
          tdrdate.innerHTML = viewporder.requireddate;
          tdtamount.innerHTML = "Rs. "+toDecimal(viewporder.totalamount) ;
          if(viewporder.description  != null)
              tddes.innerHTML =  viewporder.description ;
          else  tddes.innerHTML = "-";
          tddate.innerHTML = viewporder.addeddate;
          tdpsta.innerHTML = viewporder.porderstatus_id.name;
          tdadded.innerHTML = viewporder.employee_id.callingname;



          //inner Table
          fillInnerTable("tablePrintInnerItem" , viewporder.porderHasItemList ,innerModify , innerDelete ,innerview )

         $('#dataViewModal').modal('show');


         }

         function btnPrintRowMc(){
             var format = printformtable.outerHTML;

             var newwindow=window.open();
             newwindow.document.write("<html>" +
                 "<head><style type='text/css'>.google-visualization-table-th {text-align: left;}</style>" +
                 " <link rel='stylesheet' href='resources/bootstrap/css/bootstrap.min.css'>" +
                 "</head>" +
                 "<body><div style='margin-top: 100px'><h1>Purchase Order Details :</h1></div>" +
                 "<div>"+format+"</div>" +
                 "<script>printformtable.removeAttribute('style')</script>" +
                 "</body></html>");
             setTimeout(function () {newwindow.print(); newwindow.close();},100);

         }
        function cmbSupplierCH() {

            cmbQcode.disabled = false;

            quotationlistbysupplier = httpRequest("../quotation/listbysupplier?supplierid="+JSON.parse(cmbSupplier.value).id,"GET");
            fillCombo(cmbQcode,"Select Qrcode",quotationlistbysupplier,"quotationcode","");


            if (oldporder!= null && oldporder.supplier_id.suppliername != JSON.parse(cmbSupplier.value).id) {

                cmbSupplier.style.border = updated;

            } else {

                cmbSupplier.style.border = valid;
            }


        }

        function cmbQuotationCH(){

            cmbItem.disabled = false;
            txtPurchasePrice.disabled = false;
            txtQuantity.disabled = false;
            txtLineTotal.disabled = true;


            itemsbysupplier = httpRequest("../item/listbysupplier?supplierid="+JSON.parse(cmbSupplier.value).id,"GET");
            fillCombo(cmbItem,"Select Item", itemsbysupplier,"itemname","");

        }

        function txtQuantityKU(){

            if(txtQuantity.value != 0){
                txtLineTotal.value = (parseFloat(txtPurchasePrice.value) * parseFloat(txtQuantity.value)).toFixed(2);
                txtLineTotal.style.border = valid;
                porderHasItem.linetotal = txtLineTotal.value;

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



        function dteRequiredKU(){

            var mindate = new Date(dteRequired.min);
            var maxdate = new Date(dteRequired.max);
            var requireddate   = new Date(dteRequired.value);

            if( mindate.getTime() <= requireddate.getTime() && requireddate.getTime() <= maxdate.getTime()  ){
                //valid
                dteRequired.style.border = valid;

            }else {
                dteRequired.style.border = invalid;


            }


        }

        function cmbItemCH() {
            quotationhasitem = httpRequest("../quotationhasitem/byquotationitem?quotationid="+JSON.parse(cmbQcode.value).id+"&itemid="+JSON.parse(cmbItem.value).id,"GET");
            txtPurchasePrice.value = toDecimal(quotationhasitem.purchaseprice,2);
            txtPurchasePrice.style.border = valid;
            porderHasItem.purchaseprice = txtPurchasePrice.value;

        }


        function loadForm() {
            porder = new Object();
            oldporder = null;

            //create array list
            porder.porderHasItemList = new Array();
             //Auto combo boxw
            fillCombo(cmbSupplier,"Select Supplier",suppliers,"suppliername","");
            fillCombo(cmbQcode,"Select Qcode",quotations,"quotationcode","");
            cmbQcode.disabled = true;


            fillCombo(cmbPorderStatus,"",porderstatuses ,"name","Ordered");
            fillCombo(cmbAddedBy,"",employees ,"callingname",session.getObject("activeuser").employeeId.callingname);

            porder.porderstatus_id  = JSON.parse(cmbPorderStatus.value);
            cmbPorderStatus.disabled = false;

            porder.employee_id = JSON.parse(cmbAddedBy.value);
            cmbAddedBy.disabled = true;




            dteAddeddate.value=getCurrenttDateTime('date');
            porder.addeddate=dteAddeddate.value;
            dteAddeddate.disabled = true;

            // Get Next Number Form Data Base
            var nextpordercode = httpRequest("/porder/nextpordercode", "GET");
            txtPcode.value = nextpordercode.pordercode;
            porder.pordercode = txtPcode.value;
            txtPcode.disabled="disabled";

            //text field empty

            dteRequired.value="";
            //set min date for required date
            dteRequired.min=getCurrenttDateTime('date');
            let today = new Date;
            let afteronweek = new Date();
            afteronweek.setDate(today.getDate()+7);
            let month = afteronweek.getMonth()+1;//[0-11]
            if(month < 10) month = "0"+month;
            let day = afteronweek.getDate();//range[1-31]
            if(day < 10) day = "0" +day;
            //set max date
            dteRequired.max= afteronweek.getFullYear()+"-"+month+"-"+day;
            txttotalam.value="";
            txtDes.value="";


            setStyle(initial);

            cmbPorderStatus.style.border=valid;
            cmbAddedBy.style.border=valid;
            dteAddeddate.style.border=valid;
            txtPcode.style.border=valid;

             disableButtons(false, true, true);

             refreshInnerForm();
        }
        function refreshInnerForm() {
            porderHasItem = new Object();
            oldporderHasItem = null;
 
            var totalamount = 0;

            btnInnerUpdate.disabled = true;
            btnInnerAdd.disabled = false;


            //auto fill
            if (cmbQcode.value != "") {

                cmbQuotationCH()


            } else {
                fillCombo(cmbItem, "Select Item", items, "itemname", "");
                cmbItem.disabled = true;
                txtPurchasePrice.disabled = true;
                txtQuantity.disabled = true;
                txtLineTotal.disabled = true;


            }


            txtPurchasePrice.value = "";
            txtQuantity.value = "";
            txtLineTotal.value = "";


            cmbItem.style.border = initial;
            txtPurchasePrice.style.border = initial;
            txtQuantity.style.border = initial;
            txtLineTotal.style.border = initial;


            //inner Table
            fillInnerTable("tableInneritem", porder.porderHasItemList, innerModify, innerDelete, true)


            for (var index in porder.porderHasItemList){

                totalamount = (parseFloat(totalamount) + parseFloat(porder.porderHasItemList[index].linetotal)).toFixed(2);
            }
            if(totalamount  != 0) {

                txttotalam.value = totalamount;
                porder.totalamount = txttotalam.value;

                if (oldporder != null && porder.totalamount != oldporder.totalamount) {
                    txttotalam.style.border = updated;
                } else {
                    txttotalam.style.border = valid;
                }
            }else {
                txttotalam.value = 0.00;
                txttotalam.disabled = true;
                porder.totalamount = null;


            }




            
        }

        function getErrorsFromInnerForm(){

            var errors = "";

            if (porderHasItem.item_id == null){
                errors = errors + "\n" + "Item Not  Selected";
                cmbItem.style.border = invalid;
            }


            if (porderHasItem.qty == null){
                errors = errors + "\n" + "Porder Qty Not Entered";
                txtQuantity.style.border = invalid;
            }
            return errors;
        }

        function checkCreditLimit(){

            var creditallowedornot = true;
            balancecredit = 0;
            var creditlimit = parseFloat(JSON.parse(cmbSupplier.value).creditlimit); //0.00
            var arreasamount = parseFloat(JSON.parse(cmbSupplier.value).arreasamount);
            var aloowedlimit = creditlimit - arreasamount;//orderd karapu ewath ekka
            balancecredit = aloowedlimit;
            var currenttotalamount = 0;
            if(porder.porderHasItemList.length == 0){

                currenttotalamount = parseFloat(porderHasItem.linetotal);
                balancecredit = balancecredit - currenttotalamount;
            }else {
               balancecredit = balancecredit - parseFloat(txttotalam.value);
                currenttotalamount = parseFloat(porderHasItem.linetotal) + parseFloat(txttotalam.value);
            }

            if(aloowedlimit >= currenttotalamount){

                creditallowedornot = true;
            }else {

                creditallowedornot = false;
            }

            return creditallowedornot;
        }
        function btnInnerAddMC() {

            if (getErrorsFromInnerForm() == "") {

                var itenext = false;

                for (var index in porder.porderHasItemList) {
                    if (porder.porderHasItemList[index].itemname == porderHasItem.item_id.itemname) {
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



                        porder.porderHasItemList.push(porderHasItem);
                        refreshInnerForm();
                    }




            }else {
                swal({
                    title: "You have following errors",
                    text: "\n" + getErrorsFromInnerForm(),
                    icon: "error",
                    button: true,
                });

            }

            }
        function btnInnerClearMC(){
            if(porderHasItem.item_id != null ){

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
            porderHasItem = ob;

            btnInnerUpdate.disabled =false;
            btnInnerAdd.disabled = true;

            fillCombo(cmbItem,"Select Item", items ,"itemname",porderHasItem.item_id.itemname);
            cmbItem.disabled = true;
            txtPurchasePrice.value = parseFloat(porderHasItem.purchaseprice).toFixed(2);
            txtPurchasePrice.disabled = true;
            txtQuantity.value = porderHasItem.qty ;
            txtQuantity.disabled = false;
            txtLineTotal.value = parseFloat(porderHasItem.linetotal).toFixed(2);
            txtLineTotal.disabled = true;

        }
        function btnInnerUpdateMC(){



            if (checkCreditLimit()) {

                porder.porderHasItemList[innertableactiverowno] = porderHasItem;
                swal({
                    title: "Are you sure to update following supplier details...?",
                    text: "\n"+ getUpdates(),
                    icon: "warning", buttons: true, dangerMode: true,
                })
                    .then((willDelete) => {
                        if (willDelete) {
                            refreshInnerForm();
                        }
                    });

            } else {

                swal({
                    title: "Credit Limt Ext....!", icon: "warning",
                    text: "\n Avalible Credit : " + "Rs. "+ toDecimal(balancecredit),
                    button: false,
                    timer: 1200
                });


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
                    porder.porderHasItemList.splice(innerrow,1);
                    refreshInnerForm()
                }

            });
        }
        function innerview() {}

        function setStyle(style) {

            txtPcode.style.border = style;
            cmbSupplier.style.border = style;
            cmbQcode.style.border = style;
            dteRequired.style.border = style;
            txttotalam.style.border = style;
            txtDes.style.border = style;
            dteAddeddate.style.border = style;
            cmbAddedBy.style.border = style;
            cmbPorderStatus.style.border = style;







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
            for(index in porders){
                if(porders[index].porderstatus_id.name =="Deleted"){
                    tblPorder.children[1].children[index].style.color = "#f00";
                    tblPorder.children[1].children[index].style.border = "2px solid red";
                    tblPorder.children[1].children[index].lastChild.children[1].disabled = true;
                    tblPorder.children[1].children[index].lastChild.children[1].style.cursor = "not-allowed";

                }
            }

        }




        function getErrors() {

            var errors = "";
            addvalue = "";

            if (porder.pordercode == null){
                txtPcode.style.border = invalid;

                errors = errors + "\n" + "Porder Code Not Enter";
            }

            else  addvalue = 1;

            if (porder.supplier_id  == null){
                cmbSupplier.style.border = invalid;

                errors = errors + "\n" + "Supplier Name Not  Enter";
            }

            else  addvalue = 1;

            if (porder.quotation_id == null){
                cmbQcode.style.border = invalid;
                errors = errors + "\n" + " Quotation Code Not  Enter";
            }

            else  addvalue = 1;

            if (porder.requireddate == null){
                dteRequired.style.border = invalid;

                errors = errors + "\n" + "Required Date Not Enter";
            }

            else  addvalue = 1;

            if (porder.totalamount  == null){
                txttotalam.style.border = invalid;

                errors = errors + "\n" + "Total Amount Not Enter";
            }

            else  addvalue = 1;

            if (porder.addeddate  == null){
                dteAddeddate.style.border = invalid;

                errors = errors + "\n" + "Added Date Not Enter ";
            }

            else  addvalue = 1;




            if (porder.porderstatus_id == null){
                cmbPorderStatus.style.border = invalid;

                errors = errors + "\n" + "Porder Status Not Selected";
            }

            else  addvalue = 1;

            if (porder.porderHasItemList.length == 0){

                cmbItem.style.border = invalid;


                errors = errors + "\n" + "Porder Item  Not Added";
            }
            else  addvalue = 1;


            return errors;

        }


        function btnAddMC(){
            if(getErrors()==""){
                if( txtDes.value =="" ){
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
                title: "Are you sure to add following Porders...?" ,
                 text : "\nPorder Code : " + porder.pordercode +
                       "\nSupplier Name : " + porder.supplier_id.suppliername  +
                      "\nQuotation Code : " + porder.quotation_id.quotationcode +
                      "\nRequired Date : " + porder.requireddate +
                      "\nTotal Amount : " + porder.totalamount  +
                      "\nAdded Date: " + porder.addeddate +
                      "\nDescription : " + porder.description +
                     "\nPorder Status : " + porder.porderstatus_id.name +
                     "\nAdded By : " + porder.employee_id.callingname,

                icon: "warning",
                buttons: true,
                dangerMode: true,
            }).then((willDelete) => {
                if (willDelete) {
                    var response = httpRequest("/porder", "POST", porder);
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

            if(oldporder == null && addvalue == ""){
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

        function fillForm(po,rowno){
            activerowno = rowno;

            if (oldporder==null) {
                filldata(po);
            } else {
                swal({
                    title: "Form has some values, updates values... Are you sure to discard the form ?",
                    text: "\n" ,
                    icon: "warning", buttons: true, dangerMode: true,
                }).then((willDelete) => {
                    if (willDelete) {
                        filldata(po);
                    }

                });
            }

        }


        function filldata(po) {
            clearSelection(tblPorder);
            selectRow(tblPorder,activerowno,active);

            porder = JSON.parse(JSON.stringify(po));
            oldporder = JSON.parse(JSON.stringify(po));

            txtPcode.value = porder.pordercode;
            dteRequired.value = porder.requireddate;
            txttotalam.value = porder.totalamount ;
            if (porder.description != null)
                txtDes.value = porder.description;
            else txtDes.value = " --" ;
            dteAddeddate.value = porder.addeddate ;

            fillCombo(cmbSupplier,"Select Supplier",suppliers,"suppliername",porder.supplier_id.suppliername);
            fillCombo(cmbQcode,"Select Qcode",quotations,"quotationcode",porder.quotation_id.quotationcode);





            fillCombo(cmbAddedBy,"",employees ,"callingname",porder.employee_id.callingname);
            cmbAddedBy.disabled = true;
            fillCombo(cmbPorderStatus,"",porderstatuses,"name",porder.porderstatus_id.name);
            cmbPorderStatus.disabled = false;

            disableButtons(true, false, false);
            setStyle(valid);
            if(porder.description == null)txtDes.style.border = initial ;

            refreshInnerForm()


            $('#formModal').modal('show')





        }

        function getUpdates() {

            var updates = "";

            if(porder!=null && oldporder!=null) {


                if (porder.pordercode != oldporder.pordercode)
                    updates = updates + "\nPorder Name is Changed, " + oldporder.pordercode + " into " + porder.pordercode                                ;

                if (porder.supplier_id.suppliername != oldporder.supplier_id.suppliername)
                    updates = updates + "\nSupplier Name is Changed"+ oldporder.supplier_id.suppliername+ " into " + porder.supplier_id.suppliername;

                if (porder.quotation_id.quotationcode != oldporder.quotation_id.quotationcode)
                    updates = updates + "\nQuotation Code  is Changed"+ oldporder.quotation_id.quotationcode+ " into " + porder.quotation_id.quotationcode;

                if (porder.requireddate != oldporder.requireddate)
                    updates = updates + "\nRequired Date is Changed"+ oldporder.requireddate+ " into " + porder.requireddate;

                if (porder.totalamount  != oldporder.totalamount )
                    updates = updates + "\nTotal Amount is Changed"+ oldporder.totalamount + " into " + porder.totalamount ;

                if (porder.addeddate  != oldporder.addeddate )
                    updates = updates + "\nAdded Date  is Changed"+ oldporder.addeddate + " into " + porder.addeddate ;



                if (porder.description != oldporder.description)
                    updates = updates + "\nDescription  is Changed"+ oldporder.description+ " into " + porder.description;
                
                if (porder.porderstatus_id.name != oldporder.porderstatus_id.name)
                    updates = updates + "\nPorder Status is Changed"+ oldporder.porderstatus_id.name+ " into " + porder.porderstatus_id.name;

                if (isEqual(porder.porderHasItemList ,oldporder.porderHasItemList,'item_id' ))
                    updates = updates + "\nPorder  item  is Changed";

            }

            return updates;
            {}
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
                        title: "Are you sure to update following Purchase Order details...?",
                        text: "\n"+ getUpdates(),
                        icon: "warning", buttons: true, dangerMode: true,
                    })
                        .then((willDelete) => {
                        if (willDelete) {
                            var response = httpRequest("/porder", "PUT", porder);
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

        function btnDeleteMC(po) {
            porder = JSON.parse(JSON.stringify(po));

            swal({
                title: "Are you sure to delete following purchase order...?",
                text:  "\nPorder Code : " + porder.pordercode +
                    "\nSupplier Name : " + porder.supplier_id.suppliername  +
                    "\nQuotation Code : " + porder.quotation_id.quotationcode +
                    "\nRequired Date : " + porder.requireddate +
                    "\nTotal Amount : " + porder.totalamount  +
                    "\nAdded Date: " + porder.addeddate +
                    "\nDescription : " + porder.description +
                    "\nPorder Status : " + porder.porderstatus_id.name +
                    "\nAdded By : " + porder.employee_id.callingname,

                icon: "warning", buttons: true, dangerMode: true,
            }).then((willDelete)=> {
                if (willDelete) {
                    var responce = httpRequest("/porder","DELETE",porder);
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

       function btnPrintTableMC(po) {
            //open new table
            var newwindow=window.open();
            formattab = tblPorder.outerHTML;

            //write print table
           newwindow.document.write("" +
                "<html>" +
                "<head><style type='text/css'>.google-visualization-table-th {text-align: left;} .modifybutton{display: none} .isort{display: none}</style>" +
                "<link rel='stylesheet' href='../resources/bootstrap/css/bootstrap.min.css'/></head>" +
                "<body><div style='margin-top: 150px; '> <h1>Purchase Order Details : </h1></div>" +
                "<div>"+ formattab+"</div>"+
               "</body>" +
                "</html>");

           setTimeout(function () {newwindow.print(); newwindow.close();},100) ;
        }


        function btnCloseModalMC() {

            //Get Cofirmation from the User window.confirm();
            checkerr = getErrors();

            if(oldporder == null && addvalue == ""){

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