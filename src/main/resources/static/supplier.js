

 

        window.addEventListener("load", initialize);

        //Initializing Functions

        function initialize() {

            $('[data-toggle="tooltip"]').tooltip()

            btnAdd.addEventListener("click",btnAddMC);
            btnClear.addEventListener("click",btnClearMC);
            btnUpdate.addEventListener("click",btnUpdateMC);


            txtSearchName.addEventListener("keyup",btnSearchMC);

            privilages = httpRequest("../privilage?module=SUPPLIER","GET");


            //data list for fill combo box
            supplierstatuses = httpRequest("../supplierstatus/list","GET");
            employees = httpRequest("../employee/list","GET");


            //Data list  for inner fill combo box
            categories = httpRequest("../category/list","GET");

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
            suppliers = new Array();
          var data = httpRequest("/supplier/findAll?page="+page+"&size="+size+query,"GET");
            if(data.content!= undefined) suppliers = data.content;
            createPagination('pagination',data.totalPages, data.number+1,paginate);
            //filltable(tableid,datalist,refillfunction,deletefunction,dataviewfunction)
            fillTable('tblSupplier',suppliers,fillForm,btnDeleteMC,viewitem);
            clearSelection(tblSupplier);

            if(activerowno!="")selectRow(tblSupplier,activerowno,active);

        }

        function paginate(page) {
            var paginate;
            if(oldsupplier==null){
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

      function viewitem(sup,rowno) {
          viewsupplier = JSON.parse(JSON.stringify(sup));

           tdsregno.innerHTML = viewsupplier.regno;
           tdsname.innerHTML = viewsupplier.suppliername;
           tdcno.innerHTML = viewsupplier.contactno;
           tdemail.innerHTML = viewsupplier.email;
          if(viewsupplier.brn  != null)
           tdbrn.innerHTML = viewsupplier.brn;
          else tdbrn.innerHTML = "-";
           tdaddress.innerHTML = viewsupplier.address;
          if(viewsupplier.description  != null)
           tdsdes.innerHTML = viewsupplier.description;
          else tdsdes.innerHTML = "-";
           tdcpname.innerHTML = viewsupplier.cpname;
           tdcpmobile.innerHTML = viewsupplier.cpmobile;

          if(viewsupplier.creditlimit  != null)
              tdcredit.innerHTML = "Rs. "+toDecimal(viewsupplier.creditlimit);
          else tdcredit.innerHTML = "-";
          if(viewsupplier.arreasamount  != null)
              tdarreasam.innerHTML = "Rs. "+toDecimal(viewsupplier.arreasamount);
          else tdarreasam.innerHTML = "-";
          if(viewsupplier.bankname  != null)
           tdbank.innerHTML = viewsupplier.bankname;
          else tdbank.innerHTML = "-";
          if(viewsupplier.bankbranchname  != null)
           tdbbra.innerHTML = viewsupplier.bankbranchname;
          else tdbbra.innerHTML = "-";
          if(viewsupplier.bankaccname  != null)
           tdaccna.innerHTML = viewsupplier.bankaccname;
          else tdaccna.innerHTML = "-";
          if(viewsupplier.bankaccno  != null)
           tdbaccno.innerHTML = viewsupplier.bankaccno;
          else tdbaccno.innerHTML = "-";
          tddate.innerHTML = viewsupplier.addeddate;
          tdssta.innerHTML = viewsupplier.supplierstatus_id.name;
          tdadded.innerHTML = viewsupplier.employee_id.callingname;

          //inner Table
          fillInnerTable("tablePrintInnerCategory" , viewsupplier.supplierHasCategoryList ,innerModify , innerDelete ,innerview )

          $('#dataViewModal').modal('show');


         }

         function btnPrintRowMc(){
             var format = printformtable.outerHTML;

             var newwindow=window.open();
             newwindow.document.write("<html>" +
                 "<head><style type='text/css'>.google-visualization-table-th {text-align: left;}</style>" +
                 " <link rel='stylesheet' href='resources/bootstrap/css/bootstrap.min.css'>" +
                 "</head>" +
                 "<body><div style='margin-top: 100px'><h1>Supplier Details :</h1></div>" +
                 "<div>"+format+"</div>" +
                 "<script>printformtable.removeAttribute('style')</script>" +
                 "</body></html>");
             setTimeout(function () {newwindow.print(); newwindow.close();},100);

         }

        function loadForm() {
            supplier = new Object();
            oldsupplier = null;

            //create array list
             supplier.supplierHasCategoryList = new Array();
             //Auto combo box
            fillCombo(cmbSupStatus,"",  supplierstatuses,"name","New Supplier");
            fillCombo(cmbSAddedBy,"",employees ,"callingname",session.getObject("activeuser").employeeId.callingname);

            supplier.supplierstatus_id = JSON.parse(cmbSupStatus.value);
            cmbSupStatus.disabled = false;

            supplier.employee_id = JSON.parse(cmbSAddedBy.value);
            cmbSAddedBy.disabled = true;




            dteSAddeddate.value=getCurrenttDateTime('date');
             supplier.addeddate=dteSAddeddate.value;
            dteSAddeddate.disabled = true;

            // Get Next Number Form Data Base
            var nextNumber = httpRequest("/supplier/nextnumber", "GET");
            txtRegNo.value = nextNumber.regno;
            supplier.regno = txtRegNo.value;
            txtRegNo.disabled="disabled";




            txtSname.value = "";
            txtCno.value = "";
            txtSemail.value = "";
            txtSbrn.value = "";
            txtSAddress.value = "";
            txtSDes.value = "";
            txtCpname.value = "";
            txtCpmobile.value = "";
            txtCrelim.value = "";
            txtBname.value = "";
            txtBbranchn.value = "";
            txtAccname.value = "";
            txtAccno.value = "";




             setStyle(initial);
            dteSAddeddate.style.border=valid;
            cmbSupStatus.style.border=valid;
            cmbSAddedBy.style.border=valid;
            txtRegNo.style.border=valid;

             disableButtons(false, true, true);

             refreshInnerForm();
        }
        function refreshInnerForm(){
            supplierHasCategory = new Object();
            oldsupplierHasCategory = null;

            //auto fill
            fillCombo(cmbCategory,"Select Category", categories ,"name","");
            cmbCategory.style.border = initial;

            //inner Table
            fillInnerTable("tableInnerCategory" , supplier.supplierHasCategoryList ,innerModify , innerDelete ,false)
        }
        function btnInnerAddMC(){

            var catext = false;
            for(var index in supplier.supplierHasCategoryList){
                if(supplier.supplierHasCategoryList[index].category_id.name == supplierHasCategory.category_id.name){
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
            supplier.supplierHasCategoryList.push(supplierHasCategory);
            refreshInnerForm();
           }
        }
        function innerModify(){}
        function btnInnerClearMC(){
            if(supplierHasCategory.category_id != null ){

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
                title: " Are you sure to remove category?",
                text: "\n" +
                "Category Name :" + innerob.category_id.name,
                icon: "warning", buttons: true, dangerMode: true,
            }).then((willDelete) => {
                if (willDelete) {
                    supplier.supplierHasCategoryList.splice(innerrow,1);
                    refreshInnerForm()
                }

            });
        }
        function innerview() {}

        function setStyle(style) {

            

            txtRegNo.style.border = style;
            txtSname.style.border = style;
            txtCno.style.border = style;
            txtSemail.style.border = style;
            txtSbrn.style.border = style;
            txtSAddress.style.border = style;
            txtSDes.style.border = style;
            txtCpname.style.border = style;
            txtCpmobile.style.border = style;
            txtCrelim.style.border = style;
            txtBname.style.border = style;
            txtBbranchn.style.border = style;
            txtAccname.style.border = style;
            txtAccno.style.border = style;
            dteSAddeddate.style.border = style;
            cmbSupStatus.style.border = style;
            cmbSAddedBy.style.border = style;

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
            for(index in suppliers){
                if(suppliers[index].supplierstatus_id.name =="Deleted"){
                    tblSupplier.children[1].children[index].style.color = "#f00";
                    tblSupplier.children[1].children[index].style.border = "2px solid red";
                    tblSupplier.children[1].children[index].lastChild.children[1].disabled = true;
                    tblSupplier.children[1].children[index].lastChild.children[1].style.cursor = "not-allowed";

                }
            }

        }



        function getErrors() {

            var errors = "";
            addvalue = "";



            if (supplier.suppliername == null){
                txtSname.style.border = invalid;
                errors = errors + "\n" + "supplier name Enter";}

            else  addvalue = 1;

            if (supplier.contactno == null){
                txtCno.style.border = invalid;

                errors = errors + "\n" + "supplier Calling Name Enter";}

            else  addvalue = 1;

            if (supplier.email == null){
                txtSemail.style.border = invalid;

                errors = errors + "\n" + "Supplier Email Not Enter";}


            else  addvalue = 1;

            if (supplier.address == null){
                txtSAddress.style.border = invalid;

                errors = errors + "\n" + "Supplier Addres Not Enter";}

            else  addvalue = 1;

            if (supplier.cpname == null){
                txtCpname.style.border = invalid;

                errors = errors + "\n" + "CP Name Not Enter ";}

            else  addvalue = 1;

            if (supplier.cpmobile == null){
                txtCpmobile.style.border = invalid;

                errors = errors + "\n" + " CP Mobile Not Enter";}

            else  addvalue = 1;



            if (supplier.supplierstatus_id.name == null){
                cmbSupStatus.style.border = invalid;

                errors = errors + "\n" + "Supplier Status Not Selected";}

            else  addvalue = 1;

            if (supplier.supplierHasCategoryList.length == 0){

                cmbCategory.style.border = invalid;


                errors = errors + "\n" + "Supplier Category Not Added";
            }
            else  addvalue = 1;


            return errors;

        }

        function btnAddMC(){
            if(getErrors()==""){
                if(txtCrelim.value=="" || txtBname.value =="" || txtBbranchn.value =="" || txtAccname.value ==""|| txtAccno.value ==""|| txtSDes.value =="" ){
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
                  text :  "\nReg No : " + supplier.regno +
                    "\nSupplier Name : " + supplier.suppliername +
                    "\nContact No : " + supplier.contactno +

                    "\nEmail : " + supplier.email +
                    "\nAddress : " + supplier.address +
                    "\nCP Name : " + supplier.cpname +
                    "\nCP Mobile: " + supplier.cpmobile +
                    "\nAdded Date: " + supplier.addeddate +



                    "\nDescription : " + supplier.description +
                    "\nSupplier Status : " + supplier.supplierstatus_id.name,
                icon: "warning",
                buttons: true,
                dangerMode: true,
            }).then((willDelete) => {
                if (willDelete) {
                    var response = httpRequest("/supplier", "POST", supplier);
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

            if(oldsupplier == null && addvalue == ""){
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

        function fillForm(sup,rowno){
            activerowno = rowno;

            if (oldsupplier==null) {
                filldata(sup);
            } else {
                swal({
                    title: "Form has some values, updates values... Are you sure to discard the form ?",
                    text: "\n" ,
                    icon: "warning", buttons: true, dangerMode: true,
                }).then((willDelete) => {
                    if (willDelete) {
                        filldata(sup);
                    }

                });
            }

        }


        function filldata(sup) {
            clearSelection(tblSupplier);
            selectRow(tblSupplier,activerowno,active);

            supplier = JSON.parse(JSON.stringify(sup));
            oldsupplier = JSON.parse(JSON.stringify(sup));


            txtRegNo.value = supplier.regno ;
            txtSname.value = supplier.suppliername ;
            txtCno.value = supplier.contactno ;
            txtSemail.value = supplier.email ;

            if (supplier.brn != null)
                txtSbrn.value = supplier.brn;
            else txtSbrn.value = " --" ;

            txtSAddress.value = supplier.address ;

            if (supplier.description != null)
                txtSDes.value = supplier.description;
            else txtSDes.value = " --" ;
            txtCpname.value = supplier.cpname ;
            txtCpmobile.value = supplier.cpmobile ;
            if(supplier.creditlimit != null)
                txtCrelim.value = toDecimal(supplier.creditlimit);
            else txtCrelim.value = "--";

            if (supplier.bankname != null)
                txtBname.value = supplier.bankname;
            else txtBname.value = " --" ;


            if (supplier.bankbranchname != null)
                txtBbranchn.value = supplier.bankbranchname;
            else txtBbranchn.value = " --" ;


            if (supplier.bankaccno != null)
                txtAccno.value = supplier.bankaccno;
            else txtAccno.value = " --" ;


            dteSAddeddate.value = supplier.addeddate;


            fillCombo(cmbSAddedBy,"",employees ,"callingname",supplier.employee_id.callingname)
            fillCombo(cmbSupStatus,"",  supplierstatuses,"name",supplier.supplierstatus_id.name);
            cmbSupStatus.disabled = false;

            disableButtons(true, false, false);
            setStyle(valid);
            if(supplier.brn == null)txtSbrn.style.border = initial ;
            if(supplier.description == null)txtSDes.style.border = initial ;
            if(supplier.bankname == null)txtBname.style.border = initial ;
            if(supplier.bankaccname == null)txtAccname.style.border = initial ;
            if(supplier.bankaccno == null)txtAccno.style.border = initial ;
            if(supplier.creditlimit == null)txtCrelim.style.border = initial ;
            if(supplier.bankbranchname == null)txtBbranchn.style.border = initial ;



            refreshInnerForm()
            $('#formModal').modal('show')





        }

        function getUpdates() {

            var updates = "";

            if(supplier!=null && oldsupplier!=null) {


                if (supplier.suppliername != oldsupplier.suppliername)
                    updates = updates + "\nSupplier Name is Changed, " +    oldsupplier.suppliername+ " into " + supplier.suppliername;

                if (supplier.brn != oldsupplier.brn)
                    updates = updates + "\nBRN is Changed" +    oldsupplier.brn+ " into " + supplier.brn;

                if (supplier.contactno != oldsupplier.contactno)
                    updates = updates + "\nContact No is Changed"  + oldsupplier.contactno+ " into " + supplier.contactno;

                if (supplier.email != oldsupplier.email)
                    updates = updates + "\nEmail is Changed"  +    oldsupplier.email+ " into " + supplier.email;

                if (supplier.address != oldsupplier.address)
                    updates = updates + "\nAddress is Changed"  +   oldsupplier.address+ " into " + supplier.address;

                if (supplier.cpname != oldsupplier.cpname)
                    updates = updates + "\nContact Person Name is Changed" +   oldsupplier.cpname+ " into " + supplier.cpname;

                if (supplier.cpmobile != oldsupplier.cpmobile)
                    updates = updates + "\nContact Person Mobile is Changed" +   oldsupplier.cpmobile+ " into " + supplier.cpmobile;



                if (supplier.description != oldsupplier.description)
                    updates = updates + "\nDescription  is Changed" +   oldsupplier.description+ " into " + supplier.description;

                if (supplier.bankname != oldsupplier.bankname)
                    updates = updates + "\nBank Name  is Changed" +    oldsupplier.bankname+ " into " + supplier.bankname;

                if (supplier.bankaccno != oldsupplier.bankaccno)
                    updates = updates + "\nBank Account Number is Changed"  +    oldsupplier.bankaccno+ " into " + supplier.bankaccno;

                if (supplier.bankaccname != oldsupplier.bankaccname)
                    updates = updates + "\nBank Account Name is Changed"   +     oldsupplier.bankaccname+ " into " + supplier.bankaccname;


                if (supplier.bankbranchname != oldsupplier.bankbranchname)
                    updates = updates + "\nBank Branch Name is Changed"  +    oldsupplier.bankbranchname+ " into " + supplier.bankbranchname;

                if (supplier.creditlimit != oldsupplier.creditlimit)
                    updates = updates + "\nCredit Limit  is Changed"+   oldsupplier.creditlimit+ " into " + supplier.creditlimit;

                if (supplier.supplierstatus_id.name != oldsupplier.supplierstatus_id.name)
                    updates = updates + "\nSupllier Status is Changed"+   oldsupplier.supplierstatus_id.name+ " into " + supplier.supplierstatus_id.name;

                if (isEqual(supplier.supplierHasCategoryList ,oldsupplier.supplierHasCategoryList,'category_id' ))
                    updates = updates + "\nSupllier Category  is Changed";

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
                        title: "Are you sure to update following supplier details...?",
                        text: "\n"+ getUpdates(),
                        icon: "warning", buttons: true, dangerMode: true,
                    })
                        .then((willDelete) => {
                        if (willDelete) {
                            var response = httpRequest("/supplier", "PUT", supplier);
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

        function btnDeleteMC(sup) {
            supplier = JSON.parse(JSON.stringify(sup));

            swal({
                title: "Are you sure to delete following supplier...?",
                text: "\n Supplier Regno : " + supplier.regno +
                      "\n Supplier Name : " + supplier.suppliername +
                      "\n Contact No : " + supplier.contactno +
                      "\nEmail : " + supplier.email +
                      "\n Cp-name: " + supplier.cpname +
                      "\n Cp-Mobile  : " + supplier.cpmobile ,

                icon: "warning", buttons: true, dangerMode: true,
            }).then((willDelete)=> {
                if (willDelete) {
                    var responce = httpRequest("/supplier","DELETE",supplier);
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
            formattab = tblSupplier.outerHTML;

            //write print table
           newwindow.document.write("" +
                "<html>" +
                "<head><style type='text/css'>.google-visualization-table-th {text-align: left;} .modifybutton{display: none} .isort{display: none}</style>" +
                "<link rel='stylesheet' href='../resources/bootstrap/css/bootstrap.min.css'/></head>" +
                "<body><div style='margin-top: 150px; '> <h1>Supplier Details : </h1></div>" +
                "<div>"+ formattab+"</div>"+
               "</body>" +
                "</html>");

           setTimeout(function () {newwindow.print(); newwindow.close();},100) ;
        }



        function btnCloseModalMC() {

            //Get Cofirmation from the User window.confirm();
            checkerr = getErrors();

            if(oldsupplier == null && addvalue == ""){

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

        function contactNoBinder(){
           // console.log(txtCno.required)
            //txtCno, '^[0-9]{10}$','supplier','contactno','oldsupplier'

            var val = txtCno.value.trim();//create variable
            if( val != ""){//value is empty or not
                var regpatern = new RegExp('^[0-9]{10}$');
                if(regpatern.test(val)){
                    var responce = httpRequest("/supplier/bycontactno?contactno="+val,"GET")
                    if (responce == ""){
                        supplier.contactno = val;
                        if(oldsupplier != null && supplier.contactno != oldsupplier.contactno){
                            txtCno.style.border = updated;

                        }else {
                            txtCno.style.border = valid;

                        }

                    }else {

                        swal({
                            title: "Contact Number Already Ext....!",
                            text: "\n\n" ,
                            icon: "warning", button: false,timer:1500
                        });

                    }


                }else{
                    txtCno.style.border = invalid;
                    supplier.contactno = null;


                }

            }else {
                if(txtCno.required){
                    txtCno.style.border = invalid;


            }else {
                    txtCno.style.border = initial;

            }
                supplier.contactno = null;

        }
        }

        function emailBinder() {

            //txtSemail, '[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$','supplier','email','oldsupplier'
            var val = txtSemail.value.trim();
            if (val != "") {
                var regpatern = new RegExp('[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$');
                if(regpatern.test(val)){
                    var responce = httpRequest("/supplier/byemail?email="+val,"GET")
                    if (responce == ""){
                        supplier.email = val;
                        if(oldsupplier != null && supplier.email != oldsupplier.email){
                            txtSemail.style.border = updated;
                        }else{
                            txtSemail.style.border = valid;
                        }
                    }else {
                        swal({

                            title: "Email Already Ext....!",
                            text: "\n\n" ,
                            icon: "warning", button: false,timer:1500
                        });

                    }
                }else {
                    txtSemail.style.border = invalid;
                    supplier.email = null;
                }
            } else {

                if (txtSemail.required) {
                    txtSemail.style.border = invalid;

                } else {
                    txtSemail.style.border = initial;
                }
                supplier.email = null;
            }

        }

        function cpMobileBinder() {
            //txtCpmobile, '^[0][7][0-9]{8}$','supplier','cpmobile','oldsupplier'
            var val = txtCpmobile.value.trim();
            if (val != "") {
                var regpatern = new RegExp('^[0][7][0-9]{8}$');
                if(regpatern.test(val)){
                    var responce = httpRequest("/supplier/bycpmobile?cpmobile="+val,"GET")
                    if (responce == ""){
                        supplier.cpmobile= val;
                        if(oldsupplier != null && supplier.cpmobile!= oldsupplier.cpmobile){
                            txtCpmobile.style.border = updated;
                        }else{
                            txtCpmobile.style.border = valid;
                        }
                    }else {
                        swal({

                            title: "CP Mobile Already Ext....!",
                            text: "\n\n" ,
                            icon: "warning", button: false,timer:1500
                        });

                    }
                }else {
                    txtCpmobile.style.border = invalid;
                    supplier.cpmobile = null;
                }
            } else {

                if (txtCpmobile.required) {
                    txtCpmobile.style.border = invalid;

                } else {
                    txtCpmobile.style.border = initial;
                }
                supplier.cpmobile= null;
            }

        }

