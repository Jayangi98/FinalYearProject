

 

        window.addEventListener("load", initialize);

        //Initializing Functions

        function initialize() {

            $('[data-toggle="tooltip"]').tooltip()



            txtSearchName.addEventListener("keyup",btnSearchMC);

            privilages = httpRequest("../privilage?module=ITEMINVENTORY","GET");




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
            iteminventories = new Array();
          var data = httpRequest("/iteminventory/findAll?page="+page+"&size="+size+query,"GET");
            if(data.content!= undefined)  iteminventories  = data.content;
            createPagination('pagination',data.totalPages, data.number+1,paginate);

            fillTable('tblInventory', iteminventories ,viewitem);
            clearSelection(tblInventory);

            if(activerowno!="")selectRow(tblInventory,activerowno,active);

        }

        function paginate(page) {
            checkerr = getErrors();

            if(olditeminventory== null && addvalue == ""){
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


            tdiname.innerHTML = viewquotationrequest.qrcode   ;
            tdaqty.innerHTML = viewquotationrequest.requireddate   ;
            tdtqty.innerHTML = viewquotationrequest.addeddate   ;
            tdrqty.innerHTML = viewquotationrequest.description   ;
            tdistatus.innerHTML = viewquotationrequest.supplier_id.suppliername  ;


            var format = printformtable.outerHTML;

            var newwindow=window.open();
            newwindow.document.write("<html>" +
                "<head><style type='text/css' '>.google-visualization-table-th {text-align: left;}</style>" +
                " <link rel='stylesheet' href='resources/bootstrap/css/bootstrap.min.css'>" +
                "</head>" +
                "<body><div style='margin-top: 150px'><h1>Item Inventory Details :</h1></div>" +
                "<div>"+format+"</div>" +
                "<script>printformtable.removeAttribute('style')</script>" +
                "</body></html>");
            setTimeout(function () {newwindow.print(); newwindow.close();},1200);
         }

        function loadForm() {
            iteminventory= new Object();
            olditeminventory = null;


                   disableButtons(false, true, true);
        }



        function disableButtons(add, upd, del) {


            // select deleted data row
            for(index in iteminventories){

                tblInventory.children[1].children[index].lastChild.children[0].style.display = "none";
                tblInventory.children[1].children[index].lastChild.children[1].style.display = "none";


                if ( iteminventories[index].inventorystatus_id.name =="Low Inventory"){
                    tblInventory.children[1].children[index].style.backgroundColor = "#f00";
                    tblInventory.children[1].children[index].style.color = "#ffffff";

                }
                if ( iteminventories[index].inventorystatus_id.name =="Available"){
                    tblInventory.children[1].children[index].style.color = "#37ff00";
                    tblInventory.children[1].children[index].style.border = "2px solid red";

                }

                if ( iteminventories[index].inventorystatus_id.name =="Not-Available"){
                    tblInventory.children[1].children[index].style.color = "#ffcc66";
                    tblInventory.children[1].children[index].style.border = "2px solid red";

                }
            }

        }





      /*  function getErrors() {

            var errors = "";
            addvalue = "";

            if (quotationrequest.qrcode == null)
                errors = errors + "\n" + "QR Code Not Enter";
            else  addvalue = 1;

            if (quotationrequest.requireddate == null)
                errors = errors + "\n" + "Required Date Not Enter";
            else  addvalue = 1;

            if (quotationrequest.addeddate == null)
                errors = errors + "\n" + "Added Date Not  Enter";
            else  addvalue = 1;

            if (quotationrequest.supplier_id == null)
                errors = errors + "\n" + "Supplier Not Enter";
            else  addvalue = 1;



            if (quotationrequest.quotationrequeststatus_id== null)
                errors = errors + "\n" + "Quotation Status Not Enter ";
            else  addvalue = 1;



            if (quotationrequest.employee_id == null)
                errors = errors + "\n" + "Added By Not Selected";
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
                          "\nRequired Date: " +quotationrequest.requireddate+
                          "\nQuotation Request Description: " + quotationrequest.description+
                          "\nSupplier: " + quotationrequest.supplier_id.suppliername +
                          "\nQuotation Request Status: " + quotationrequest.quotationrequeststatus_id.name +
                          "\nAdded Date : " + quotationrequest.addeddate +



                          "\nAdded By: " + quotationrequest.employee_id.name ,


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

        }*/

         //refill data into form
        function filldata(qrs) {
            clearSelection(tblQrequest);
            selectRow(tblQrequest,activerowno,active);

            quotationrequest = JSON.parse(JSON.stringify(qrs));
            oldquotationrequest = JSON.parse(JSON.stringify(qrs));

            txtQrCode.value=quotationrequest.qrcode;
            dteRequiredDate.value = quotationrequest.requireddate;
            txtDescription.value= quotationrequest.description;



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
       /* function getUpdates() {

            var updates = "";

            if(quotationrequest!=null && oldquotationrequest!=null) {

                if (quotationrequest.qrcode != oldquotationrequest.qrcode)
                    updates = updates + "\nQR Code   is Changed" + oldquotationrequest.qrcode+ " into "  +quotationrequest.qrcode;



                if (quotationrequest.requireddate != oldquotationrequest.requireddate)
                    updates = updates + "\nRequired Date is Changed  "+ oldquotationrequest.requireddate+ " into "  +quotationrequest.requireddate;


                if (quotationrequest.description !=oldquotationrequest.description)
                    updates = updates + "\n Description is Changed  "+ oldquotationrequest.description + " into "  +quotationrequest.description;

                if (quotationrequest.supplier_id.suppliername!= oldquotationrequest.supplier_id.suppliername)
                    updates = updates + "\nSupplier  is Changed  "+ oldquotationrequest.supplier_id.suppliername+ " into "  +quotationrequest.supplier_id.suppliername;


                if (quotationrequest.addeddate != oldquotationrequest.addeddate)
                    updates = updates + "\n Added Date is Changed " + oldquotationrequest.addeddate  + " into "  +quotationrequest.addeddate;



                if (quotationrequest.quotationrequeststatus_id.name != oldquotationrequest.quotationrequeststatus_id.name)
                    updates = updates + "\nQuotation Request Status  is Changed  "+oldquotationrequest.quotationrequeststatus_id.name + " into "  +quotationrequest.quotationrequeststatus_id.name ;



                if (quotationrequest.employee_id.name != oldquotationrequest.employee_id.name)
                    updates = updates + "\nAdded By is Changed "+ oldquotationrequest.employee_id.name + "  into  "  + quotationrequest.employee_id.name;
            }

            return updates;

        }*/
        //update function
      /*  function btnUpdateMC() {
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

        }*/

       /* function btnDeleteMC(qrs) {
            quotationrequest = JSON.parse(JSON.stringify(qrs));

            swal({
                title: "Are you sure to delete following Quotation Request\..?",
                text: "\n QR Code : " + quotationrequest.qrcode +
                "\n Required Date : " + quotationrequest.requireddate +
                    "\n Added Date : " + quotationrequest.addeddate,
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
                }
            });

       }*/

        function loadSearchedTable() {

            var searchtext = txtSearchName.value;

            var query ="&searchtext=";

            if(searchtext!="")
                query = "&searchtext=" + searchtext;
            //window.alert(query);
            //for load table
            loadTable(activepage, cmbPageSize.value, query);

        }

        function btnSearchMC(){
            activepage=1;
            loadSearchedTable();
        }

        function btnSearchClearMC(){
               loadView();
        }

       function btnPrintTableMC(iteminventory) {

            var newwindow=window.open();
            formattab = tblInventory.outerHTML;

           newwindow.document.write("" +
                "<html>" +
                "<head><style type='text/css'>.google-visualization-table-th {text-align: left;} .modifybutton{display: none} .isort{display: none}</style>" +
                "<link rel='stylesheet' href='../resources/bootstrap/css/bootstrap.min.css'/></head>" +
                "<body><div style='margin-top: 150px; '> <h1>Item Inventory Details : </h1></div>" +
                "<div>"+ formattab+"</div>"+
               "</body>" +
                "</html>");
           setTimeout(function () {newwindow.print(); newwindow.close();},100) ;
        }



