

 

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


            //event handler function binding
            cmbSupllier.addEventListener("change",cmbSupplierCH);
            cmbPOrder.addEventListener("change",cmbPOrderCH);
            cmbItem.addEventListener("change",cmbItemCH);

            //Search feild event handler binder
            txtSearchName.addEventListener("keyup",btnSearchMC);

            txtQuantity.addEventListener("keyup",txtQuantityKU);
            dteReceived.addEventListener("keyup",dteReceivedKU);

            //get privilage object for given module
            privilages = httpRequest("../privilage?module=GRN","GET");


            //data list for fill combo box
            porders =httpRequest("../porder/list","GET")
            suppliers = httpRequest("../supplier/list","GET");
            supplierreturns =httpRequest("../supplierreturn/list","GET")
            grnstatuses = httpRequest("../grnstatus/list","GET");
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
            grns = new Array();
          var data = httpRequest("/grn/findAll?page="+page+"&size="+size+query,"GET");
            if(data.content!= undefined) grns = data.content;
            createPagination('pagination',data.totalPages, data.number+1,paginate);
            //filltable(tableid,datalist,refillfunction,deletefunction,dataviewfunction)
            fillTable('tblGRN',grns,fillForm,btnDeleteMC,viewitem);
            clearSelection(tblGRN);

            if(activerowno!="")selectRow(tblGRN,activerowno,active);

        }

        function paginate(page) {
            var paginate;
            if(oldgrn==null){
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

      function viewitem(gr,rowno) {



            viewgrn = JSON.parse(JSON.stringify(gr));

          tdgrncode.innerHTML = viewgrn.grncode ;
          tdsname.innerHTML = viewgrn.supplier_id.suppliername;
          tdpcode.innerHTML = viewgrn.porder_id.pordercode;
          tdsrcode.innerHTML = viewgrn.supplierreturn_id.supplierreturncode;
          tdsupplierbill.innerHTML = viewgrn.supplierbillno  ;
          tdrdate.innerHTML = viewgrn.receiveddate ;
          tdtamount.innerHTML = "Rs. "+toDecimal(viewgrn.totalamount);
          tddiacount.innerHTML = toDecimal(viewgrn.discountratio)+" % " ;
          tdnamount.innerHTML = "Rs. "+toDecimal(viewgrn.netamount) ;
          tddes.innerHTML = viewgrn.description ;
          if(viewgrn.description  != null)
              tddes.innerHTML =  viewgrn.description ;
          else  tddes.innerHTML = "--";
          tddate.innerHTML = viewgrn.addeddate;
          tdgsta.innerHTML = viewgrn.grnstatus_id.name;
          tdadded.innerHTML = viewgrn.employee_id.callingname;



          //inner Table
          fillInnerTable("tablePrintInnerItem" , viewgrn.grnHasItemList ,innerModify , innerDelete ,innerview )

         $('#dataViewModal').modal('show');


         }

         function btnPrintRowMc(){
             var format = printformtable.outerHTML;

             var newwindow=window.open();
             newwindow.document.write("<html>" +
                 "<head><style type='text/css'>.google-visualization-table-th {text-align: left;}</style>" +
                 " <link rel='stylesheet' href='resources/bootstrap/css/bootstrap.min.css'>" +
                 "</head>" +
                 "<body><div style='margin-top: 100px'><h1>GRN Details :</h1></div>" +
                 "<div>"+format+"</div>" +
                 "<script>printformtable.removeAttribute('style')</script>" +
                 "</body></html>");
             setTimeout(function () {newwindow.print(); newwindow.close();},100);

         }

        function cmbSupplierCH() {

            cmbPOrder.disabled = false;

            porderlistbysupplier = httpRequest("../porder/listbysupplier?supplierid="+JSON.parse(cmbSupllier.value).id,"GET");
            fillCombo(cmbPOrder,"Select Porder",porderlistbysupplier,"pordercode","");


            if (oldgrn!= null && oldgrn.supplier_id.suppliername != JSON.parse(cmbSupplier.value).id) {

                cmbSupllier.style.border = updated;

            } else {

                cmbSupllier.style.border = valid;
            }


        }

        function cmbPOrderCH(){

            cmbItem.disabled = false;
            txtPurchasePrice.disabled = false;
            txtQuantity.disabled = false;
            txtLineTotal.disabled = true;
            txtFQuantity.disabled = false;



            itemsbysupplier = httpRequest("../item/listbysupplier?supplierid="+JSON.parse(cmbSupllier.value).id,"GET");
            fillCombo(cmbItem,"Select Item", itemsbysupplier,"itemname","");
        }

        function txtQuantityKU(){
             if(txtQuantity.value != 0){
                 txtLineTotal.value = (parseFloat(txtPurchasePrice.value) * parseFloat(txtQuantity.value)).toFixed(2);
                 txtLineTotal.style.border = valid;
                 grnHasItem.linetotal = txtLineTotal.value;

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

        function dteReceivedKU(){

            var mindate = new Date(dteReceived.min);
            var maxdate = new Date(dteReceived.max);
            var requireddate   = new Date(dteReceived.value);

            if( mindate.getTime() <= requireddate.getTime() && requireddate.getTime() <= maxdate.getTime()  ){
                //valid
                dteReceived.style.border = valid;

            }else {
                dteReceived.style.border = invalid;


            }


        }

        function cmbItemCH() {
            porderhasitem = httpRequest("../porderhasitem/byporderitem?porderid="+JSON.parse(cmbPOrder.value).id+"&itemid="+JSON.parse(cmbItem.value).id,"GET");
            txtPurchasePrice.value = toDecimal(porderhasitem.purchaseprice,2);
            txtPurchasePrice.style.border = valid;
            grnHasItem.purchaseprice = txtPurchasePrice.value;

        }





        function loadForm() {
            grn = new Object();
            oldgrn = null;

            //create array list
            grn.grnHasItemList = new Array();
             //Auto combo boxw
            fillCombo(cmbSupllier,"Select Supplier",suppliers,"suppliername","");
            fillCombo(cmbPOrder,"Select Pcode",porders,"pordercode","");
            cmbPOrder.disabled = true;
            fillCombo(cmbSreturn,"Select Srcode",supplierreturns,"supplierreturncode","");


            fillCombo(cmbGRNStatus,"",grnstatuses ,"name","Return");
            fillCombo(cmbAddedBy,"",employees ,"callingname",session.getObject("activeuser").employeeId.callingname);

            grn.grnstatus_id   = JSON.parse(cmbGRNStatus.value);
            cmbGRNStatus.disabled = false;

            grn.employee_id = JSON.parse(cmbAddedBy.value);
            cmbAddedBy.disabled = true;


            dteAddeddate.value=getCurrenttDateTime('date');
            grn.addeddate=dteAddeddate.value;
            dteAddeddate.disabled = true;

            // Get Next Number Form Data Base
           var nextNumber = httpRequest("/grn/nextnumber", "GET");
            txtGRNcode.value = nextNumber.grncode;
            grn.grncode = txtGRNcode.value;
            txtGRNcode.disabled="disabled";

            //text field empty

            txtSbiilno.value="";
            dteReceived.value="";
            //set min date for required date
            dteReceived.min=getCurrenttDateTime('date');
            let today = new Date;
            let afteronweek = new Date();
            afteronweek.setDate(today.getDate()+7);
            let month = afteronweek.getMonth()+1;//[0-11]
            if(month < 10) month = "0"+month;
            let day = afteronweek.getDate();//range[1-31]
            if(day < 10) day = "0" +day;
            //set max date
            dteReceived.max= afteronweek.getFullYear()+"-"+month+"-"+day;
            txttotalam.value="";
            txtDiscountratio.value="";
            txtnetamount.value="";
            txtDes.value="";
            dteAddeddate.value="";



            setStyle(initial);

            cmbGRNStatus.style.border=valid;
            cmbAddedBy.style.border=valid;
            dteAddeddate.style.border=valid;
            txtGRNcode.style.border = valid;

             disableButtons(false, true, true);

             refreshInnerForm();
        }
        function refreshInnerForm(){
            grnHasItem = new Object();
            oldgrnHasItem = null;

            totalamount = 0;

            //auto fill
            //auto fill
            if (cmbPOrder.value != "") {

                cmbPOrderCH()


            } else {
                fillCombo(cmbItem, "Select Item", items, "itemname", "");
                cmbItem.disabled = true;
                txtPurchasePrice.disabled = true;
                txtQuantity.disabled = true;
                txtLineTotal.disabled = true;


            }

            txtPurchasePrice.value="";
            txtQuantity.value="";
            txtLineTotal.value="";
            txtTQuantity.value="";
            txtFQuantity.value="";


            cmbItem.style.border = initial;
            txtPurchasePrice.style.border = initial;
            txtQuantity.style.border = initial;
            txtLineTotal.style.border = initial;
            txtTQuantity.style.border = initial;
            txtFQuantity.style.border = initial;

            //inner Table
            fillInnerTable("tableInneritem", grn.grnHasItemList ,innerModify , innerDelete ,true )

            if(grn.grnHasItemList.length != 0){
                for(var index in grn.grnHasItemList){
                    totalamount = (parseFloat(totalamount) + parseFloat(grn.grnHasItemList[index].linetotal)).toFixed(2);

                }

                txttotalam.value = totalamount;
                grn.totalamount = txttotalam.value;
                if(oldgrn != null && grn.totalamount != oldgrn.totalamount){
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
            for(var index in  grn.grnHasItemList){
                if( grn.grnHasItemList[index].item_id.itemname == grnHasItem.item_id.itemname){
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
               var totallineamout = 0
               if(grn.grnHasItemList.length != 0){

                   for (var ind in grn.grnHasItemList){

                       totallineamout = (parseFloat(totallineamout) + parseFloat(grn.grnHasItemList[index].linetotal)).toFixed(2)

                   }
               }
                   totallineamout = (parseFloat(totallineamout) + parseFloat(grnHasItem.linetotal)).toFixed(2);

               var creditlimit = parseFloat(JSON.parse(cmbSupllier.value).creditlimit);
               var arreasamount = parseFloat(JSON.parse(cmbSupllier.value).arreasamount);

               totallineamout = parseFloat(totallineamout)  + parseFloat(arreasamount) ;




               if(totallineamout  <= creditlimit)  {
                   grn.grnHasItemList.push(grnHasItem);
                   refreshInnerForm();


               }else{
                   swal({
                       title: 'Credit Limit Allready Ext..!',icon: "warning",
                       text: '\n',
                       button: false,
                       timer: 1200});



               }

            }
        }
        function btnInnerClearMC(){
            if(grnHasItem.item_id != null ){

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
            grnHasItem  = ob;

            btnInnerUpdate.disabled =false;
            btnInnerAdd.disabled = true;

            fillCombo(cmbItem,"Select Item", items ,"itemname",grnHasItem .item_id.itemname);
            cmbItem.disabled = true;
            txtPurchasePrice.value = parseFloat(grnHasItem.purchaseprice).toFixed(2);
            txtPurchasePrice.disabled = true;
            txtLineTotal.value = parseFloat(grnHasItem.linetotal).toFixed(2);
            txtLineTotal.disabled = true;
            txtQuantity.value = grnHasItem.qty ;
            txtQuantity.disabled = false;
            txtFQuantity.value = grnHasItem.freeqty ;
            txtFQuantity.disabled = false;
            txtTQuantity.value = grnHasItem.totalqty ;
            txtTQuantity.disabled = false;



        }


        function btnInnerUpdateMC(){
            grn.grnHasItemList[innrrow] = grnHasItem ;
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
                    grn.grnHasItemList.splice(innerrow,1);
                    refreshInnerForm()
                }

            });
        }
        function innerview() {}

        function setStyle(style) {

            txtGRNcode.style.border = style;
            txtSbiilno.style.border = style;
            dteReceived.style.border = style;
            txttotalam.style.border = style;
            txtDiscountratio.style.border = style;
            txtnetamount.style.border = style;
            txtDes.style.border = style;
            dteAddeddate.style.border = style;
            cmbSupllier.style.border = style;
            cmbPOrder.style.border = style;
            cmbSreturn.style.border = style;
            cmbGRNStatus.style.border = style;
            cmbAddedBy.style.border = style;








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
            for(index in grns){
                if(grns[index].grnstatus_id.name =="Deleted"){
                    tblGRN.children[1].children[index].style.color = "#f00";
                    tblGRN.children[1].children[index].style.border = "2px solid red";
                    tblGRN.children[1].children[index].lastChild.children[1].disabled = true;
                    tblGRN.children[1].children[index].lastChild.children[1].style.cursor = "not-allowed";

                }
            }

        }




        function getErrors() {

            var errors = "";
            addvalue = "";

            if (grn.grncode == null)
                errors = errors + "\n" + "GRN Code Not Enter";
            else  addvalue = 1;

            if (grn.supplier_id  == null)
                errors = errors + "\n" + "Supplier Name Not  Selected";
            else  addvalue = 1;


            if (grn.porder_id  == null)
                errors = errors + "\n" + " Poder Code Not  Selected";
            else  addvalue = 1;


            if (grn.supplierbillno   == null)
                errors = errors + "\n" + "Supplier  Bill No Not Enter";
            else  addvalue = 1;

            if (grn.receiveddate  == null)
                errors = errors + "\n" + "Received Date Not Enter";
            else  addvalue = 1;

            if (grn.totalamount  == null)
                errors = errors + "\n" + "Total Amount Not Enter";
            else  addvalue = 1;
            if (grn.discountratio    == null)
                errors = errors + "\n" + "Discount Ratio Not Enter";
            else  addvalue = 1;
            if (grn.netamount    == null)
                errors = errors + "\n" + "Net Amount Not Enter";
            else  addvalue = 1;


            if (grn.addeddate  == null)
                errors = errors + "\n" + "Added Date Not Enter ";
            else  addvalue = 1;

            if (grn.grnstatus_id == null)
                errors = errors + "\n" + "GRN Status Not Selected";
            else  addvalue = 1;
            if (grn.employee_id  == null)
                errors = errors + "\n" + "Added Date Not Enter ";
            else  addvalue = 1;

            if (grn.grnHasItemList.length == 0){

                cmbItem.style.border = invalid;


                errors = errors + "\n" + "Grn Item  Not Added";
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
                title: "Are you sure to add following grns...?" ,
                 text : "\nGrn Code : " + grn.grncode +
                       "\nSupplier Name : " + grn.supplier_id.suppliername  +
                      "\nPorder Code : " + grn.porder_id.pordercode +
                     "\nSupplier Return  Code : " + grn.supplierreturn_id.supplierreturncode +
                     "\nSupplier Bill No : " + grn.supplierbillno   +
                      "\nReceived Date  : " + grn.receiveddate  +
                      "\nTotal Amount : " + grn.totalamount  +
                     "\nDiscount Ratio : " + grn.discountratio    +
                     "\nNet Amount : " + grn.netamount    +
                      "\nAdded Date: " + grn.addeddate +
                      "\nDescription : " + grn.description +
                     "\nGrn Status : " + grn.grnstatus_id.name +
                     "\nAdded By : " + grn.employee_id.callingname,

                icon: "warning",
                buttons: true,
                dangerMode: true,
            }).then((willDelete) => {
                if (willDelete) {
                    var response = httpRequest("/grn", "POST", grn);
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

            if(oldgrn == null && addvalue == ""){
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

        function fillForm(gr,rowno){
            activerowno = rowno;

            if (oldgrn==null) {
                filldata(gr);
            } else {
                swal({
                    title: "Form has some values, updates values... Are you sure to discard the form ?",
                    text: "\n" ,
                    icon: "warning", buttons: true, dangerMode: true,
                }).then((willDelete) => {
                    if (willDelete) {
                        filldata(gr);
                    }

                });
            }

        }


        function filldata(gr) {
            clearSelection(tblGRN);
            selectRow(tblGRN,activerowno,active);

            grn = JSON.parse(JSON.stringify(gr));
            oldgrn = JSON.parse(JSON.stringify(gr));

            txtGRNcode.value = grn.grncode  ;
            txtSbiilno.value = grn.supplierbillno   ;
            dteReceived.value = grn.receiveddate  ;
            txttotalam.value = grn.totalamount ;
            txtDiscountratio.value = grn.discountratio ;
            txtnetamount.value = grn.netamount    ;

            if (grn.description != null)
                txtDes.value = grn.description;
            else txtDes.value = " --" ;
            dteAddeddate.value = grn.addeddate  ;




            fillCombo(cmbSupllier,"Select Supplier",suppliers,"suppliername",grn.supplier_id.suppliername);
            fillCombo(cmbPOrder,"Select Porder code",porders,"pordercode",grn.porder_id .pordercode);
            fillCombo(cmbSreturn,"Select Porder code",supplierreturns,"supplierreturncode",grn.supplierreturn_id.supplierreturncode);





            fillCombo(cmbAddedBy,"",employees ,"callingname",grn.employee_id.callingname);
            cmbAddedBy.disabled = true;
            fillCombo(cmbGRNStatus,"",grnstatuses,"name",grn.grnstatus_id.name);
            cmbGRNStatus.disabled = false;

            disableButtons(true, false, false);
            setStyle(valid);
            if(grn.description == null)txtDes.style.border = initial ;

            refreshInnerForm()


            $('#formModal').modal('show')





        }

        function getUpdates() {

            var updates = "";

            if(grn!=null && oldgrn!=null) {


                if (grn.grncode != oldgrn.grncode)
                    updates = updates + "\nGrn Name is Changed, " + oldgrn.grncode + " into " + grn.grncode                                ;

                if (grn.supplier_id.suppliername != oldgrn.supplier_id.suppliername)
                    updates = updates + "\nSupplier Name is Changed"+ oldgrn.supplier_id.suppliername+ " into " + grn.supplier_id.suppliername;

                if (grn.porder_id .pordercode != oldgrn.porder_id .pordercode)
                    updates = updates + "\nPorder Code  is Changed"+ oldgrn.porder_id .pordercode+ " into " + grn.porder_id .pordercode;

                if (grn.supplierreturn_id.supplierreturncode != oldgrn.supplierreturn_id.supplierreturncode)
                    updates = updates + "\nSupplier Return Code is Changed"+ oldgrn.supplierreturn_id.supplierreturncode+ " into " + grn.supplierreturn_id.supplierreturncode;

                if (grn.receiveddate  != oldgrn.receiveddate )
                    updates = updates + "\nReceived Date is Changed"+ oldgrn.receiveddate + " into " + grn.receiveddate ;

                if (grn.totalamount  != oldgrn.totalamount )
                    updates = updates + "\nTotal Amount is Changed"+ oldgrn.totalamount + " into " + grn.totalamount ;

                if (grn.discountratio    != oldgrn.discountratio   )
                    updates = updates + "\n Discount Ratio is Changed"+ oldgrn.discountratio   + " into " + grn.discountratio   ;

                if (grn.netamount    != oldgrn.netamount   )
                    updates = updates + "\nNet Amount is Changed"+ oldgrn.netamount   + " into " + grn.netamount   ;



                if (grn.addeddate  != oldgrn.addeddate )
                    updates = updates + "\nAdded Date  is Changed"+ oldgrn.addeddate + " into " + grn.addeddate ;



                if (grn.description != oldgrn.description)
                    updates = updates + "\nDescription  is Changed"+ oldgrn.description+ " into " + grn.description;
                
                if (grn.grnstatus_id.name != oldgrn.grnstatus_id.name)
                    updates = updates + "\nGrn Status is Changed"+ oldgrn.grnstatus_id.name+ " into " + grn.grnstatus_id.name;

                if (isEqual(grn.grnHasItemList ,oldgrn.grnHasItemList,'item_id' ))
                    updates = updates + "\nGrn  item  is Changed";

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
                        title: "Are you sure to update following GRn details...?",
                        text: "\n"+ getUpdates(),
                        icon: "warning", buttons: true, dangerMode: true,
                    })
                        .then((willDelete) => {
                        if (willDelete) {
                            var response = httpRequest("/grn", "PUT", grn);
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

        function btnDeleteMC(gr) {
            grn = JSON.parse(JSON.stringify(gr));

            swal({
                title: "Are you sure to delete following Grn...?",
                text: "\nGrn Code : " + grn.grncode +
                    "\nSupplier Name : " + grn.supplier_id.suppliername  +
                    "\nPorder Code : " + grn.porder_id.pordercode +
                    "\nSupplier Return  Code : " + grn.supplierreturn_id.supplierreturncode +
                    "\nSupplier Bill No : " + grn.supplierbillno   +
                    "\nReceived Date  : " + grn.receiveddate  +
                    "\nTotal Amount : " + grn.totalamount  +
                    "\nDiscount Ratio : " + grn.discountratio    +
                    "\nNet Amount : " + grn.netamount    +
                    "\nAdded Date: " + grn.addeddate +
                    "\nDescription : " + grn.description +
                    "\nGrn Status : " + grn.grnstatus_id.name +
                    "\nAdded By : " + grn.employee_id.callingname,

                icon: "warning", buttons: true, dangerMode: true,
            }).then((willDelete)=> {
                if (willDelete) {
                    var responce = httpRequest("/grn","DELETE",grn);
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

       function btnPrintTableMC(gr) {
            //open new table
            var newwindow=window.open();
            formattab = tblGRN.outerHTML;

            //write print table
           newwindow.document.write("" +
                "<html>" +
                "<head><style type='text/css'>.google-visualization-table-th {text-align: left;} .modifybutton{display: none} .isort{display: none}</style>" +
                "<link rel='stylesheet' href='../resources/bootstrap/css/bootstrap.min.css'/></head>" +
                "<body><div style='margin-top: 150px; '> <h1>Grn Details : </h1></div>" +
                "<div>"+ formattab+"</div>"+
               "</body>" +
                "</html>");

           setTimeout(function () {newwindow.print(); newwindow.close();},100) ;
        }


        function btnCloseModalMC() {

            //Get Cofirmation from the User window.confirm();
            checkerr = getErrors();

            if(oldgrn == null && addvalue == ""){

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