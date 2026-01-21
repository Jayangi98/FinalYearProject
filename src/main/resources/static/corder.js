

 

        window.addEventListener("load", initialize);

        //Initializing Functions

        function initialize() {

            $('[data-toggle="tooltip"]').tooltip()

            btnAdd.addEventListener("click",btnAddMC);
            btnClear.addEventListener("click",btnClearMC);
            btnUpdate.addEventListener("click",btnUpdateMC);


            txtSearchName.addEventListener("keyup",btnSearchMC);

            txtQuantity.addEventListener("keyup",txtQuantityKU);
            dteRequired.addEventListener("keyup",dteRequiredKU);

            privilages = httpRequest("../privilage?module=CORDER","GET");


            //data list for fill combo box
            customers = httpRequest("../customer/list","GET");
            corderstatuses = httpRequest("../corderstatus/list","GET");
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
            corders = new Array();
          var data = httpRequest("/corder/findAll?page="+page+"&size="+size+query,"GET");
            if(data.content!= undefined) corders = data.content;
            createPagination('pagination',data.totalPages, data.number+1,paginate);
            //filltable(tableid,datalist,refillfunction,deletefunction,dataviewfunction)
            fillTable('tblCorder',corders,fillForm,btnDeleteMC,viewitem);
            clearSelection(tblCorder);

            if(activerowno!="")selectRow(tblCorder,activerowno,active);

        }

        function paginate(page) {
            var paginate;
            if(oldtblCorder==null){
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

      function viewitem(co,rowno) {
          viewcorder = JSON.parse(JSON.stringify(co));

          tdcordercode.innerHTML = viewcorder.regno;
          tdcregno.innerHTML = viewcorder.customer_id.regno;
          tdrdate.innerHTML = viewcorder.requireddate;
          tdtamount.innerHTML = "Rs. "+toDecimal(viewcorder.totalamount);
          tddisratio.innerHTML = toDecimal(viewcorder.discountratio)+" % " ;
          tdnamount.innerHTML = "Rs. "+toDecimal(viewcorder.netamount);
          if(viewcorder.description  != null)
              tddes.innerHTML = viewcorder.description;
          else tddes.innerHTML = "-";
          tddate.innerHTML = viewcorder.addeddate;
          tdcsta.innerHTML = viewcorder.corderstatus_id.name;
          tdadded.innerHTML = viewcorder.employee_id.callingname;

          //inner Table
          fillInnerTable("tablePrintInnerItem" , viewcorder.corderHasItemList ,innerModify , innerDelete ,innerview )

          $('#dataViewModal').modal('show');


         }

         function btnPrintRowMc(){
             var format = printformtable.outerHTML;

             var newwindow=window.open();
             newwindow.document.write("<html>" +
                 "<head><style type='text/css'>.google-visualization-table-th {text-align: left;}</style>" +
                 " <link rel='stylesheet' href='resources/bootstrap/css/bootstrap.min.css'>" +
                 "</head>" +
                 "<body><div style='margin-top: 100px'><h1>Customer Order Details :</h1></div>" +
                 "<div>"+format+"</div>" +
                 "<script>printformtable.removeAttribute('style')</script>" +
                 "</body></html>");
             setTimeout(function () {newwindow.print(); newwindow.close();},100);

         }

        function txtQuantityKU(){

            if(txtQuantity.value != 0){
                txtLineTotal.value = (parseFloat(txtSalePrice.value) * parseFloat(txtQuantity.value)).toFixed(2);
                txtLineTotal.style.border = valid;
                corderHasItem.linetotal = txtLineTotal.value;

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


        function loadForm() {
            corder = new Object();
            oldcorder = null;

            //create array list
             corder.corderHasItemList = new Array();

            fillCombo(cmbCustomer,"Select Customer RegNo",customers,"regno","");

            //Auto combo box

            fillCombo(cmbCorderStatus,"",corderstatuses,"name","Pending");
            fillCombo(cmbAddedBy,"",employees ,"callingname",session.getObject("activeuser").employeeId.callingname);

            corder.corderstatus_id = JSON.parse(cmbCorderStatus.value);
            cmbCorderStatus.disabled = false;

            corder.employee_id = JSON.parse(cmbAddedBy.value);
            cmbAddedBy.disabled = true;




            dteAddeddate.value=getCurrenttDateTime('date');
             corder.addeddate=dteAddeddate.value;
            dteAddeddate.disabled = true;

            // Get Next Number Form Data Base
            var nextNumber = httpRequest("/corder/nextnumber", "GET");
            txtCcode.value = nextNumber.cordercode;
            corder.cordercode = txtCcode.value;
            txtCcode.disabled="disabled";






            txttotalam.value = "";
            txtDiscountratio.value = "";
            txtnetamount.value = "";
            txtDes.value = "";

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
            dteRequired.value = "";





             setStyle(initial);
            dteAddeddate.style.border=valid;
            cmbCorderStatus.style.border=valid;
            cmbAddedBy.style.border=valid;
            txtCcode.style.border=valid;

             disableButtons(false, true, true);

             refreshInnerForm();
        }
        function refreshInnerForm(){
            corderHasItem = new Object();
            oldcorderHasItem = null;

            var totalamount = 0;

            btnInnerUpdate.disabled = true;
            btnInnerAdd.disabled = false;

            //auto fill
            fillCombo(cmbItem,"Select Item", items ,"itemname","");

            txtSalePrice.value = "";
            txtQuantity.value = "";
            txtLineTotal.value = "";


            cmbItem.style.border = initial;
            txtSalePrice.style.border = initial;
            txtQuantity.style.border = initial;
            txtLineTotal.style.border = initial;


            //inner Table
            fillInnerTable("tableInneritem" , corder.corderHasItemList ,innerModify , innerDelete ,true)

        for (var index in corder.corderHasItemList){

            totalamount = (parseFloat(totalamount) + parseFloat(corder.corderHasItemList[index].linetotal)).toFixed(2);
        }
        if(totalamount  != 0) {

            txttotalam.value = totalamount;
            corder.totalamount = txttotalam.value;

            if (oldcorder != null && corder.totalamount != oldcorder.totalamount) {
                txttotalam.style.border = updated;
            } else {
                txttotalam.style.border = valid;
            }
        }else {
            txttotalam.value = 0.00;
            txttotalam.disabled = true;
            corder.totalamount = null;


        }

        }







        function getErrorsFromInnerForm(){

            var errors = "";

            if (corderHasItem.item_id == null){
                errors = errors + "\n" + "Item Not  Selected";
                cmbItem.style.border = invalid;
            }


            if (corderHasItem.qty == null){
                errors = errors + "\n" + "Corder Qty Not Entered";
                txtQuantity.style.border = invalid;
            }

            if (corderHasItem.saleprice == null){
                errors = errors + "\n" + "Corder Sale Price Not Entered";
                txtSalePrice.style.border = invalid;
            }
            return errors;
        }
        function btnInnerAddMC() {


            if (getErrorsFromInnerForm() == "") {
                var catext = false;
                for(var index in corder.corderHasItemList){
                    if(corder.corderHasItemList[index].item_id.itemname == corderHasItem.item_id.itemname){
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
                    corder.corderHasItemList.push(corderHasItem);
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
            if(corderHasItem.item_id != null ){

                swal({
                    title: " Are you sure to Clear Inner Form?",
                    icon: "warning", buttons: true, dangerMode: true,
                    text: "\n" ,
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
            corderHasItem = ob;

            btnInnerUpdate.disabled =false;
            btnInnerAdd.disabled = true;

            fillCombo(cmbItem,"Select Item", items ,"itemname",corderHasItem.item_id.itemname);
            cmbItem.disabled = true;
            txtSalePrice.value = parseFloat(corderHasItem.saleprice).toFixed(2);
            txtSalePrice.disabled = true;
            txtQuantity.value = corderHasItem.qty ;
            txtQuantity.disabled = false;
            txtLineTotal.value = parseFloat(corderHasItem.linetotal).toFixed(2);
            txtLineTotal.disabled = true;

        }

        function btnInnerUpdateMC(){



            corder.corderHasItemList[innrrow] = corderHasItem;
            refreshInnerForm()
        }
        function innerDelete(innerob, innerrow) {

            swal({
                title: " Are you sure to remove category?",
                text: "\n" +
                "Item Name :" + innerob.item_id.itemname,
                icon: "warning", buttons: true, dangerMode: true,
            }).then((willDelete) => {
                if (willDelete) {
                    corder.corderHasItemList.splice(innerrow,1);
                    refreshInnerForm()
                }

            });
        }
        function innerview() {}

        function setStyle(style) {



            txtCcode.style.border = style;
            dteRequired.style.border = style;
            txttotalam.style.border = style;
            txtDiscountratio.style.border = style;
            txtnetamount.style.border = style;
            cmbCustomer.style.border = style;
            dteAddeddate.style.border = style;
            cmbCorderStatus.style.border = style;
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
            for(index in corders){
                if(corders[index].corderstatus_id.name =="Cancelled"){
                    tblCorder.children[1].children[index].style.color = "#f00";
                    tblCorder.children[1].children[index].style.border = "2px solid red";
                    tblCorder.children[1].children[index].lastChild.children[1].disabled = true;
                    tblCorder.children[1].children[index].lastChild.children[1].style.cursor = "not-allowed";

                }
            }

        }



        function getErrors() {

            var errors = "";
            addvalue = "";



            if (corder.cordercode == null){
                txtCcode.style.border = invalid;
                errors = errors + "\n" + "Customer Code Not Entered";}

            else  addvalue = 1;

            if (corder.customer_id == null){
                cmbCustomer.style.border = invalid;

                errors = errors + "\n" + "Customer Registration Number Not Selected";}

            else  addvalue = 1;

            if (corder.requireddate == null){
                dteRequired.style.border = invalid;

                errors = errors + "\n" + "Required Date Not Entered";}


            else  addvalue = 1;

            if (corder.totalamount == null){
                txttotalam.style.border = invalid;

                errors = errors + "\n" + "Total Amount  Not Entered";}

            else  addvalue = 1;

            if (corder.discountratio == null){
                txtDiscountratio.style.border = invalid;

                errors = errors + "\n" + "Discount Ratio Not Entered";}

            else  addvalue = 1;

            if (corder.netamount == null){
                txtnetamount.style.border = invalid;

                errors = errors + "\n" + "Net Amount Not Entered";}

            else  addvalue = 1;



            if (corder.corderstatus_id == null){
                cmbCorderStatus.style.border = invalid;

                errors = errors + "\n" + "Customer Order Status Not Selected";}

            else  addvalue = 1;

            if (corder.addeddate == null){
                dteAddeddate.style.border = invalid;

                errors = errors + "\n" + "Corder Added Date Not Entered";}

            else  addvalue = 1;

            if (corder.corderHasItemList.length == 0){

                cmbItem.style.border = invalid;


                errors = errors + "\n" + "Corder Item Not Added";
            }
            else  addvalue = 1;


            return errors;

        }

        function btnAddMC(){
            if(getErrors()==""){
                if(txtDes.value==""  ){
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
                title: "Are you sure to add following supplier...?" ,
                  text :  "\nCorder Code : " + corder.cordercode +
                    "\nCustomer Reg No: " + corder.customer_id.regno +
                    "\nRequired Date : " + corder.requireddate +

                    "\nTotal Amount : " + corder.totalamount +
                    "\nDiacount Ratio : " + corder.discountratio +
                    "\nNet Amount : " + corder.netamount +
                    "\nDescription: " + corder.description +
                    "\nAdded Date: " + corder.addeddate +
                      "\nCorder Status : " + corder.corderstatus_id.name+
                      "\nAdded By : " + corder.employee_id.callingname,
                icon: "warning",
                buttons: true,
                dangerMode: true,
            }).then((willDelete) => {
                if (willDelete) {
                    var response = httpRequest("/corder", "POST", corder);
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
                }else {loadForm();}
            });

        }

        function btnClearMC() {
            //Get Cofirmation from the User window.confirm();
            checkerr = getErrors();

            if(oldcorder == null && addvalue == ""){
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

        function fillForm(co,rowno){
            activerowno = rowno;

            if (oldcorder==null) {
                filldata(co);
            } else {
                swal({
                    title: "Form has some values, updates values... Are you sure to discard the form ?",
                    text: "\n" ,
                    icon: "warning", buttons: true, dangerMode: true,
                }).then((willDelete) => {
                    if (willDelete) {
                        filldata(co);
                    }

                });
            }

        }


        function filldata(co) {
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

        }

        function btnDeleteMC(co) {
            corder = JSON.parse(JSON.stringify(co));

            swal({
                title: "Are you sure to delete following corder...?",
                text :  "\nCorder Code : " + corder.cordercode +
                    "\nCustomer Reg No: " + corder.customer_id.regno +
                    "\nRequired Date : " + corder.requireddate +

                    "\nTotal Amount : " + corder.totalamount +
                    "\nDiacount Ratio : " + corder.discountratio +
                    "\nNet Amount : " + corder.netamount +
                    "\nDescription: " + corder.description +
                    "\nAdded Date: " + corder.addeddate +
                    "\nCorder Status : " + corder.corderstatus_id.name+
                    "\nAdded By : " + corder.employee_id.callingname,

                icon: "warning", buttons: true, dangerMode: true,
            }).then((willDelete)=> {
                if (willDelete) {
                    var responce = httpRequest("/corder","DELETE",corder);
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
                }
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

        function sortTable(cind) {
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



        }

        function btnCloseModalMC() {

            //Get Cofirmation from the User window.confirm();
            checkerr = getErrors();

            if(oldcorder == null && addvalue == ""){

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




