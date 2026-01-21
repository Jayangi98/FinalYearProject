

 

        window.addEventListener("load", initialize);

        //Initializing Functions

        function initialize() {

            $('[data-toggle="tooltip"]').tooltip()

            //add/clear/update button Event handler
            btnAdd.addEventListener("click",btnAddMC);
            btnClear.addEventListener("click",btnClearMC);
            btnUpdate.addEventListener("click",btnUpdateMC);

            cmbItemSize.addEventListener("change",cmbItemSizeCH)
            cmbBrand.addEventListener("change", cmbItemSizeCH)
            cmbItemType.addEventListener("change", cmbItemSizeCH)


            txtSearchName.addEventListener("keyup",btnSearchMC);

            privilages = httpRequest("../privilage?module=ITEM","GET");

            brands= httpRequest("../brand/list","GET");
            categories = httpRequest("../category/list","GET");
            itemtypes = httpRequest("../itemtype/list","GET");
            itemsizes = httpRequest("../itemsize/list","GET");
            itemstatuses = httpRequest("../itemstatus/list","GET");
            employees = httpRequest("../employee/list","GET");

            valid = "2px solid green";
            invalid = "2px solid red";
            initial = "2px solid #d6d6c2";
            updated = "2px solid #ff9900";
            active = "#ff9900";


            //calling Load view function for load view side
            loadView();

            //calling Load Form function for refresh from side
            loadForm();

            //load for tab
            changeTab('form');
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
            items = new Array();
          var data = httpRequest("/item/findAll?page="+page+"&size="+size+query,"GET");
            if(data.content!= undefined)items = data.content;
            createPagination('pagination',data.totalPages, data.number+1,paginate);

            fillTable('tblItem',items,fillForm,btnDeleteMC,viewitem);
            clearSelection(tblItem);

            if(activerowno!="")selectRow(tblItem,activerowno,active);

        }

        function paginate(page) {

            checkerr = getErrors();

            if(olditem == null && addvalue == ""){
                activepage=page;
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
                        activepage=page;
                        activerowno=""
                        loadSearchedTable();
                        loadForm();
                    }

                });
            }

            if(paginate) {

            }

        }

        function viewitem(itm,rowno) {

            itemview = JSON.parse(JSON.stringify(itm));



            tdicode.innerHTML =  itemview.itemcode ;

            tdiname.innerHTML =  itemview.itemname ;
            tdprofit.innerHTML =  itemview.profitratio +" %";
            tdsalepri.innerHTML = "Rs. "+ toDecimal(itemview.saleprice );
            if(itemview.description  != null)
            tdidesc.innerHTML =  itemview.description ;
            else  tdidesc.innerHTML = "-";
            if(itemview.rop  != null)
            tdrop.innerHTML =  itemview.rop ;
            else tdrop.innerHTML = "-";
            if(itemview.roq  != null)
            tdroq.innerHTML =  itemview.roq ;
            else tdroq.innerHTML = "-";
            tdaddate.innerHTML =  itemview.addeddate ;
            tdistatus.innerHTML =  itemview.itemstatus_id.name ;
            tdadby.innerHTML =  itemview.employee_id.callingname ;
           if( itemview.photo==null)
                tdphoto.src= 'resources/image/noimage.png';
             else
          tdphoto.src = atob( itemview.photo);


            var format = printformtable.outerHTML;

            var newwindow=window.open();
            newwindow.document.write("<html>" +
                "<head><style type='text/css'>.google-visualization-table-th {text-align: left;}</style>" +
                " <link rel='stylesheet' href='resources/bootstrap/css/bootstrap.min.css'>" +
                "</head>" +
                "<body><div style='margin-top: 150px'><h1>Item Details :</h1></div>" +
                "<div>"+format+"</div>" +
                "<script>printformtable.removeAttribute('style')</script>" +
                "</body></html>");

            setTimeout(function () {
                // newwindow.print();

                },1000);
         }


        function cmbCategoryCH(){
            brandsbycategory = httpRequest("../brand/listbycategory?categoryid="+JSON.parse(cmbCategory.value).id , "GET");
            fillCombo(cmbBrand,"Select Brand",brandsbycategory,"name","");
            cmbBrand.style.border= valid;



            itemtypesbycategory = httpRequest("../itemtype/listbycategory?categoryid="+JSON.parse(cmbCategory.value).id , "GET");
            fillCombo(cmbItemType,"Select Item Type",itemtypesbycategory,"name","");
            cmbItemType.style.border= valid;

            itemsizesbycategory = httpRequest("../itemsize/listbycategory?categoryid="+JSON.parse(cmbCategory.value).id , "GET");
            fillCombo(cmbItemSize,"Select Item Size",itemsizesbycategory,"name","");
            cmbItemSize.style.border= valid;

            if(olditem != null && olditem.category_id.name != JSON.parse(cmbCategory.value).name){

                cmbCategory.style.border = updated;

            }else {

                cmbCategory.style.border = valid;
            }

            fillCombo(cmbItemSize,"Select Item Size",itemsizesbycategory,"name","");
            txtItemName.value = "";



            cmbBrand.style.border = initial;
            cmbItemType.style.border = initial;
            cmbItemSize.style.border = initial;
            txtItemName.style.border = initial;


            item.brand_id = null;
            item.itemtype_id = null;
            item.itemsize_id = null;
            item.itemname = null;

        }
        function cmbItemSizeCH(){

            if( item.brand_id != null && item.category_id != null && item.itemtype_id != null &&  item.itemsize_id != null  ) {
                txtItemName.value =item.brand_id.name + "  " + item.category_id.name + " " + item.itemtype_id.name + " " +  item.itemsize_id.name;
                item.itemname = txtItemName.value;

                if (olditem != null && item.itemname != olditem.itemname) {

                    txtItemName.style.border = updated;

                } else {

                    txtItemName.style.border = valid;
                }


            }

        }
        function loadForm() {
            item = new Object();
            olditem = null;

            //fill data into combo box
            //fillCombo(feildid , message ,datalist , displayproperty , selected value)
            fillCombo(cmbCategory,"Select Category",categories,"name","");
            fillCombo(cmbBrand,"Select Brand",brands,"name","");
            fillCombo(cmbItemType,"Select Item Type",itemtypes,"name","");
            fillCombo(cmbItemSize,"Select Item Size",itemsizes,"name","");



             //fill and auto select /auto bind
            fillCombo(cmbItemStatus,"",itemstatuses,"name","Available");
            fillCombo(cmbAddedBy,"",employees ,"callingname",session.getObject("activeuser").employeeId.callingname);

            item.itemstatus_id = JSON.parse(cmbItemStatus.value);
            cmbItemStatus.disabled = false;

            item.employee_id = JSON.parse(cmbAddedBy.value);
            cmbAddedBy.disabled = true;



            //create date object
            var today = new Date();
            //get month  --> array(0-11)
             var month = today.getMonth()+1;
             if(month<10) month = "0"+month;//YYYY-MM-DD
            //get date --> array(1-30)
             var date = today.getDate();
             if(date<10) date = "0"+date;

            dteAddeddate.value=today.getFullYear()+"-"+month+"-"+date;
             item.addeddate=dteAddeddate.value;
            dteAddeddate.disabled = true;


            // Get Next Number Form Data Base
            var nextNumber = httpRequest("/item/nextnumber", "GET");
            txtItemCode.value = nextNumber.itemcode;
            item.itemcode= txtItemCode.value;
            txtItemCode.disabled="disabled";

             //text feild empty


            txtItemName.value = "";
            txtProfitratio.value = "";
            txtSalesPrice.value = "";
            txtDescription.value = "";
            txtROP.value = "";
            txtROQ.value = "";


            removeFile('flePhoto');





            //set auto load field initial color
             setStyle(initial);
            txtItemCode.style.border=valid;
            dteAddeddate.style.border=valid;
            cmbItemStatus.style.border=valid;
            cmbAddedBy.style.border=valid;

             disableButtons(false, true, true);
        }

        function setStyle(style) {


            txtItemCode.style.border = style;
            txtItemName.style.border = style;
            txtProfitratio.style.border = style;
            txtSalesPrice.style.border = style;
            txtDescription.style.border = style;
            txtROP.style.border = style;
            txtROQ.style.border = style;
            cmbBrand.style.border = style;
            cmbItemType.style.border = style;
            cmbCategory.style.border = style;
            cmbItemSize.style.border = style;
            dteAddeddate.style.border = style;
            cmbItemStatus.style.border = style;
            cmbAddedBy.style.border = style;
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
            for(index in items){
                if(items[index].itemstatus_id.name =="Deleted"){
                    tblItem.children[1].children[index].style.color = "#f00";
                    tblItem.children[1].children[index].style.border = "2px solid red";
                    tblItem.children[1].children[index].lastChild.children[1].disabled = true;
                    tblItem.children[1].children[index].lastChild.children[1].style.cursor = "not-allowed";

                }
            }

        }







        function getErrors() {

            var errors = "";
            addvalue = "";


            if (item.itemname == null){
                txtItemName.style.border = invalid;
                errors = errors + "\n" + "Item Name Not Enter";
            } else  addvalue = 1;

            if (item.itemcode == null){
                txtItemCode.style.border = invalid;

                errors = errors + "\n" + "Item Code Not Enter";
            }

            else addvalue = 1;
            if (cmbCategory.value == ""){
                cmbCategory.style.border = invalid;
                errors = errors + "\n" + "Category Not Selected";}
            else addvalue = 1;
            if (item.itemtype_id == null){
                cmbItemType.style.border = invalid;

                errors = errors + "\n" + "Item Type Not Selected";}

            else  addvalue = 1;
            if (item.itemsize_id == null){
                cmbItemSize.style.border = invalid;

                errors = errors + "\n" + "Item Size Not Selected";}

            else  addvalue = 1;

            if (item.brand_id == null){
                cmbBrand.style.border = invalid;

                errors = errors + "\n" + "Brand Not Selected";}

            else  addvalue = 1;

            if (item.profitratio == null){
                txtProfitratio.style.border = invalid;

                errors = errors + "\n" + "Item Profit ratio Not Enter";}

            else  addvalue = 1;

            if (item.saleprice == null){
                txtSalesPrice.style.border = invalid;

                errors = errors + "\n" + "Item Sale Price Not Enter";}

            else  addvalue = 1;

            if (item.itemstatus_id == null){
                cmbItemStatus.style.border = invalid;

                errors = errors + "\n" + "Item status Not Selected";}

            else  addvalue = 1;

            if (item.addeddate == null){
                dteAddeddate.style.border = invalid;

                errors = errors + "\n" + "Added Date not Selected";}

            else  addvalue = 1;

            if (item.employee_id == null){
                cmbAddedBy.style.border = invalid;

                errors = errors + "\n" + "Added By Not Selected";}

            else  addvalue = 1;



            return errors;

        }

        function btnAddMC(){
            if(getErrors()==""){
                if(txtDescription.value=="" || txtROP.value =="" || txtROQ.value ==""){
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
                title: "Are you sure to add following Item...?" ,
                text :  "\n Item Code : " + item.itemcode +
                    "\n Item Name : " + item.itemname +
                    "\n Item Category : " + item.category_id.name +
                    "\n Item Type : " + item.itemtype_id.name +
                    "\n Item Size : " + item.itemsize_id.name +
                    "\n Item Brand : " + item.brand_id.name +
                    "\n Sale price : " + item.saleprice +
                    "\n Profit Ratio : " + item.profitratio +
                    "\n ROP : " + item.rop +
                    "\n ROQ : " + item.roq +
                    "\nItem Status : " + item.itemstatus_id.name +
                    "\n Added Date : " + item.addeddate ,


                icon: "warning",
                buttons: true,
                dangerMode: true,
            }).then((willDelete) => {
                if (willDelete) {
                    var response = httpRequest("/item", "POST", item);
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

            if(olditem == null && addvalue == ""){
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
        //refill form
        function fillForm(itm,rowno){
            activerowno = rowno;

            if (olditem==null) {

                filldata(itm);


            } else {
                swal({
                    title: "Form has some values, updates values... Are you sure to discard the form ?",
                    text: "\n" ,
                    icon: "warning", buttons: true, dangerMode: true,
                }).then((willDelete) => {
                    if (willDelete) {
                        filldata(itm);
                    }

                });
            }

        }

        // Re fill data into form
        function filldata(itm) {
            clearSelection(tblItem);
            selectRow(tblItem,activerowno,active);

            item = JSON.parse(JSON.stringify(itm));
            olditem = JSON.parse(JSON.stringify(itm));

            
            txtItemCode.value = item.itemcode ;
            txtItemName.value = item.itemname ;
            txtProfitratio.value = item.profitratio ;
            txtSalesPrice.value = toDecimal(item.saleprice ,2);
            if (item.description != null)
            txtDescription.value = item.description;
            else txtDescription.value = " --" ;
            txtROP.value = item.rop ;
            txtROQ.value = item.roq ;
            dteAddeddate.value = item.addeddate ;

            setDefaultFile('flePhoto', item.photo);

            fillCombo(cmbCategory,"Select Category",categories,"name",item.category_id.name);

            brandsbycategory = httpRequest("../brand/listbycategory?categoryid="+JSON.parse(cmbCategory.value).id , "GET");
            itemtypesbycategory = httpRequest("../itemtype/listbycategory?categoryid="+JSON.parse(cmbCategory.value).id , "GET");
            itemsizesbycategory = httpRequest("../itemsize/listbycategory?categoryid="+JSON.parse(cmbCategory.value).id , "GET");

            fillCombo(cmbBrand,"Select Brand",brandsbycategory,"name",item.brand_id.name);
            fillCombo(cmbItemType,"Select Item Type",itemtypesbycategory,"name",item.itemtype_id.name);
            fillCombo(cmbItemSize,"Select Item Size",itemsizesbycategory,"name",item.itemsize_id.name);

            fillCombo(cmbItemStatus,"",itemstatuses,"name",item.itemstatus_id.name);
            cmbItemStatus.disabled= false;
            fillCombo(cmbAddedBy,"",employees ,"callingname",item.employee_id.callingname);
            cmbAddedBy.disabled = true;
            //setDefaultFile('flePhoto', item.photo);

            disableButtons(true, false, false);
            setStyle(valid);
            changeTab('form');

            //optional field

            if(item.description == null)
            txtDescription.style.border= initial ;

            if(item.rop == null)
                txtROP.style.border= initial ;

                if(item.roq == null)
                txtROQ.style.border= initial ;

        }

        function getUpdates() {

            var updates = "";

            if(item!=null && olditem!=null) {

                if (item.itemcode != olditem.itemcode)
                    updates = updates + "\nItemcode is Changed... " +olditem.itemcode  + " into " +  item.itemcode;

                if (item.brand_id.name!= olditem.brand_id.name)
                    updates = updates + "\nBrand is Changed... " +olditem.brand_id.name  + " into " +  item.brand_id.name;

                if (item.itemtype_id.name != olditem.itemtype_id.name)
                    updates = updates + "\nItem Type is Changed..." +olditem.itemtype_id.name  + " into " +   item.itemtype_id.name   ;

                if (item.category_id.name!= olditem.category_id.name)
                    updates = updates + "\nItem Category is Changed..." +olditem.category_id.name  + " into " + item.category_id.name;

                if (item.itemsize_id.name != olditem.itemsize_id.name)
                    updates = updates + "\nItem Size is Changed..." +olditem.itemsize_id.name  + " into " + item.itemsize_id.name;

                if (item.itemname != olditem.itemname)
                    updates = updates + "\nItem Name is Changed..." +olditem.itemname  + " into " +item.itemname;

                if (item.profitratio != olditem.profitratio)
                    updates = updates + "\nProfit Ratio is Changed..." +olditem.profitratio  + " into " +item.profitratio;

                if (item.photo != olditem.photo)
                   updates = updates + "\nPhoto is Changed...";

                if (item.saleprice != olditem.saleprice)
                    updates = updates + "\nSale Price is Changed..." +olditem.saleprice  + " into " +item.saleprice;

                if (item.rop!= olditem.rop)
                    updates = updates + "\nROP  is Changed..." +olditem.rop  + " into " +item.rop;

                if (item.roq != olditem.roq)
                    updates = updates + "\nROQ  is Changed..." +olditem.roq + " into " +item.roq;

               // if (item.addeddate != olditem.addeddatee)
               //     updates = updates + "\nAdded Date is Changed..." +olditem.addeddate  + "into" +item.addeddate;

                if (item.description!= olditem.description)
                    updates = updates + "\nDescription of Assignment is Changed..." +olditem.description  + "  into " +item.description;



                if (item.itemstatus_id.name != olditem.itemstatus_id.name)
                    updates = updates + "\nItemstatus is Changed..." +olditem.itemstatus_id.name  + " into " +item.itemstatus_id.name;


                if (item.employee_id.name != olditem.employee_id.name)
                    updates = updates + "\nAdded BY  is Changed..." +olditem.employee_id.name  + " into " +item.employee_id.name;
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
                        title: "Are you sure to update following item details...?",
                        text: "\n"+updates,
                        icon: "warning", buttons: true, dangerMode: true,
                    })
                        .then((willDelete) => {
                        if (willDelete) {
                            var response = httpRequest("/item", "PUT", item);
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
                        }else {loadForm();}
                        });
                }
            }
            else
                swal({
                    title: 'You have following errors in your form',icon: "error",
                    text: '\n '+getErrors(),
                    button: true});

        }

        function btnDeleteMC(itm) {
            item = JSON.parse(JSON.stringify(itm));

            swal({
                title: "Are you sure to delete following item...?",
                text :  "\n Item Code : " + item.itemcode +
                    "\n Item Name : " + item.itemname +
                    "\n Item Category : " + item.category_id.name +
                    "\n Item Type : " + item.itemtype_id.name +
                    "\n Item Brand : " + item.brand_id.name +
                    "\n Item Size : " + item.itemsize_id.name +
                    "\n Sale price : " + item.saleprice +
                    "\n Added Date : " + item.addeddate ,
                icon: "warning", buttons: true, dangerMode: true,
            }).then((willDelete)=> {
                if (willDelete) {
                    var responce = httpRequest("/item","DELETE",item);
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

       function btnPrintTableMC(item) {

            var newwindow=window.open();
            formattab = tblItem.outerHTML;

           newwindow.document.write("" +
                "<html>" +
                "<head><style type='text/css'>.google-visualization-table-th {text-align: left;} .modifybutton{display: none} .isort{display: none}</style>" +
                "<link rel='stylesheet' href='../resources/bootstrap/css/bootstrap.min.css'/></head>" +
                "<body><div style='margin-top: 150px; '> <h1>Item Details : </h1></div>" +
                "<div>"+ formattab+"</div>"+
               "</body>" +
                "</html>");
           setTimeout(function () {newwindow.print(); newwindow.close();},1000) ;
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



        function ItemBinder() {
            //(txtItemName, '^.*$','item','itemname','olditem')
            var val = txtItemName.value.trim();
            if (val != "") {
                var regpatern = new RegExp('^.*$');
                if(regpatern.test(val)){
                    var responce = httpRequest("/item/byitem?item="+val,"GET")
                    if (responce == ""){
                        item.itemname= val;
                        if(olditem != null && item.itemname!= olditem.itemname){
                            txtItemName.style.border = updated;
                        }else{
                            txtItemName.style.border = valid;
                        }
                    }else {
                        swal({

                            title: "Item name Already Ext....!",
                            text: "\n\n" ,
                            icon: "warning", button: false,timer:1500
                        });

                    }
                }else {
                    txtItemName.style.border = invalid;
                    item.itemname = null;
                }
            } else {

                if (txtItemName.required) {
                    txtItemName.style.border = invalid;

                } else {
                    txtItemName.style.border = initial;
                }
                item.itemname= null;
            }

        }
