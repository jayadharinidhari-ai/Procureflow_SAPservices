
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/m/Dialog",
    "sap/m/Label",
    "sap/m/Input",
    "sap/m/Button",
    "sap/m/VBox",
    "sap/m/Select",
    "sap/m/Text",
    "sap/ui/core/Item",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (
    Controller,
    MessageToast,
    MessageBox,
    Dialog,
    Label,
    Input,
    Button,
    VBox,
    Select,
    Text,
    Item,
    Filter,
    FilterOperator
) {
    "use strict";

    return Controller.extend("procureflow.ui.controller.App", {

        // ==========================================
        // INITIALIZATION
        // ==========================================

        onInit: function () {
            MessageToast.show("ProcureFlow is ready!");
        },


        // ==========================================
        // SUPPLIER MANAGEMENT
        // ==========================================

        onRefresh: function () {
            this.byId("supplierTable")
                .getBinding("items")
                .refresh();

            MessageToast.show("Supplier list refreshed");
        },

        createSupplierForm: function (title, saveText, saveFunction) {

            this.nameInput = new Input();
            this.emailInput = new Input({ type: "Email" });
            this.phoneInput = new Input({ type: "Tel" });
            this.addressInput = new Input();

            this.supplierDialog = new Dialog({
                title: title,
                contentWidth: "420px",

                content: [
                    new VBox({
                        class: "sapUiMediumMargin",
                        items: [
                            new Label({ text: "Supplier Name" }),
                            this.nameInput,

                            new Label({ text: "Email" }),
                            this.emailInput,

                            new Label({ text: "Phone" }),
                            this.phoneInput,

                            new Label({ text: "Address" }),
                            this.addressInput
                        ]
                    })
                ],

                beginButton: new Button({
                    text: saveText,
                    type: "Emphasized",
                    press: saveFunction.bind(this)
                }),

                endButton: new Button({
                    text: "Cancel",
                    press: function () {
                        this.supplierDialog.close();
                    }.bind(this)
                })
            });

            this.getView().addDependent(this.supplierDialog);
            this.supplierDialog.open();
        },

        onAddSupplier: function () {
            this.editContext = null;

            this.createSupplierForm(
                "Add New Supplier",
                "Save Supplier",
                this.onSaveSupplier
            );
        },

        onEditSupplier: function (event) {

            this.editContext = event.getSource()
                .getBindingContext();

            const supplier = this.editContext.getObject();

            this.createSupplierForm(
                "Edit Supplier",
                "Update Supplier",
                this.onUpdateSupplier
            );

            this.nameInput.setValue(supplier.supplierName);
            this.emailInput.setValue(supplier.email);
            this.phoneInput.setValue(supplier.phone);
            this.addressInput.setValue(supplier.address);
        },

        getSupplierData: function () {

            const name = this.nameInput.getValue().trim();
            const email = this.emailInput.getValue().trim();
            const phone = this.phoneInput.getValue().trim();
            const address = this.addressInput.getValue().trim();

            if (!name || !email || !phone || !address) {
                MessageBox.error("Please fill in all supplier fields.");
                return null;
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                MessageBox.error("Enter a valid email address.");
                return null;
            }

            return {
                supplierName: name,
                email: email,
                phone: phone,
                address: address
            };
        },

        onSaveSupplier: async function () {

            const data = this.getSupplierData();
            if (!data) return;

            try {
                const model = this.getView().getModel();
                const list = model.bindList("/Suppliers");

                const context = list.create({
                    ...data,
                    status: "ACTIVE"
                });

                await context.created();

                this.supplierDialog.close();

                this.byId("supplierTable")
                    .getBinding("items")
                    .refresh();

                MessageToast.show("Supplier added successfully!");

            } catch (error) {
                MessageBox.error("Unable to add supplier: " + error.message);
            }
        },

        onUpdateSupplier: async function () {

            const data = this.getSupplierData();
            if (!data) return;

            try {
                for (const [field, value] of Object.entries(data)) {
                    await this.editContext.setProperty(field, value);
                }

                this.supplierDialog.close();

                this.byId("supplierTable")
                    .getBinding("items")
                    .refresh();

                MessageToast.show("Supplier updated successfully!");

            } catch (error) {
                MessageBox.error("Unable to update supplier: " + error.message);
            }
        },

        onDeleteSupplier: function (event) {

            const context = event.getSource().getBindingContext();
            const supplier = context.getObject();

            MessageBox.confirm(
                "Delete supplier " + supplier.supplierName + "?",
                {
                    title: "Confirm Deletion",

                    onClose: async function (action) {

                        if (action !== MessageBox.Action.OK) return;

                        try {
                            await context.delete("$auto");

                            this.byId("supplierTable")
                                .getBinding("items")
                                .refresh();

                            MessageToast.show("Supplier deleted successfully!");

                        } catch (error) {
                            MessageBox.error(
                                "Unable to delete supplier: " + error.message
                            );
                        }

                    }.bind(this)
                }
            );
        },


        // ==========================================
        // PURCHASE REQUISITION MANAGEMENT
        // ==========================================

        onCreateRequisition: function () {

            this.reqRequester = new Input({
                placeholder: "Employee name"
            });

            this.reqDepartment = new Input({
                placeholder: "Department"
            });

            this.reqDescription = new Input({
                placeholder: "Material or item description"
            });

            this.reqQuantity = new Input({
                placeholder: "Quantity",
                type: "Number"
            });

            this.reqPrice = new Input({
                placeholder: "Estimated unit price",
                type: "Number"
            });

            this.reqDialog = new Dialog({
                title: "Create Purchase Requisition",
                contentWidth: "450px",

                content: [
                    new VBox({
                        class: "sapUiMediumMargin",
                        items: [
                            new Label({ text: "Requester" }),
                            this.reqRequester,

                            new Label({ text: "Department" }),
                            this.reqDepartment,

                            new Label({ text: "Material Description" }),
                            this.reqDescription,

                            new Label({ text: "Quantity" }),
                            this.reqQuantity,

                            new Label({ text: "Estimated Unit Price" }),
                            this.reqPrice
                        ]
                    })
                ],

                beginButton: new Button({
                    text: "Submit Request",
                    type: "Emphasized",
                    press: this.onSaveRequisition.bind(this)
                }),

                endButton: new Button({
                    text: "Cancel",
                    press: function () {
                        this.reqDialog.close();
                    }.bind(this)
                })
            });

            this.getView().addDependent(this.reqDialog);
            this.reqDialog.open();
        },

        onSaveRequisition: async function () {

            const requester = this.reqRequester.getValue().trim();
            const department = this.reqDepartment.getValue().trim();
            const description = this.reqDescription.getValue().trim();
            const quantityValue = this.reqQuantity.getValue().trim();
            const priceValue = this.reqPrice.getValue().trim();

            const quantity = Number(quantityValue);
            const estimatedPrice = Number(priceValue);

            if (
                !requester ||
                !department ||
                !description ||
                !quantityValue ||
                !priceValue
            ) {
                MessageBox.error("Please fill in all requisition fields.");
                return;
            }

            if (
                !Number.isInteger(quantity) ||
                quantity <= 0 ||
                !Number.isFinite(estimatedPrice) ||
                estimatedPrice <= 0
            ) {
                MessageBox.error(
                    "Enter a positive whole quantity and a positive price."
                );
                return;
            }

            try {
                const model = this.getView().getModel();
                const list = model.bindList("/PurchaseRequisitions");

                const context = list.create({
                    requester: requester,
                    department: department,
                    description: description,
                    quantity: quantity,
                    estimatedPrice: estimatedPrice,
                    status: "PENDING"
                });

                await context.created();

                this.reqDialog.close();

                this.byId("requisitionTable")
                    .getBinding("items")
                    .refresh();

                MessageToast.show(
                    "Purchase requisition submitted successfully!"
                );

            } catch (error) {
                MessageBox.error(
                    "Unable to submit requisition: " + error.message
                );
            }
        },

        onRefreshRequisitions: function () {
            this.byId("requisitionTable")
                .getBinding("items")
                .refresh();

            MessageToast.show("Requisitions refreshed");
        },


        // ==========================================
        // MANAGER APPROVAL
        // ==========================================

        onApproveRequisition: function (event) {

            const context = event.getSource().getBindingContext();
            const requisition = context.getObject();

            MessageBox.confirm(
                "Approve this purchase requisition?",
                {
                    title: "Confirm Approval",

                    onClose: async function (action) {

                        if (action !== MessageBox.Action.OK) return;

                        try {
                            if (requisition.status !== "PENDING") {
                                MessageBox.error(
                                    "Only pending requests can be approved."
                                );
                                return;
                            }

                            await context.setProperty("status", "APPROVED");

                            this.byId("requisitionTable")
                                .getBinding("items")
                                .refresh();

                            MessageToast.show(
                                "Requisition approved successfully!"
                            );

                        } catch (error) {
                            MessageBox.error(
                                "Approval failed: " + error.message
                            );
                        }

                    }.bind(this)
                }
            );
        },

        onRejectRequisition: function (event) {

            const context = event.getSource().getBindingContext();
            const requisition = context.getObject();

            MessageBox.confirm(
                "Reject this purchase requisition?",
                {
                    title: "Confirm Rejection",

                    onClose: async function (action) {

                        if (action !== MessageBox.Action.OK) return;

                        try {
                            if (requisition.status !== "PENDING") {
                                MessageBox.error(
                                    "Only pending requests can be rejected."
                                );
                                return;
                            }

                            await context.setProperty("status", "REJECTED");

                            this.byId("requisitionTable")
                                .getBinding("items")
                                .refresh();

                            MessageToast.show(
                                "Requisition rejected successfully!"
                            );

                        } catch (error) {
                            MessageBox.error(
                                "Rejection failed: " + error.message
                            );
                        }

                    }.bind(this)
                }
            );
        },


        // ==========================================
        // PURCHASE ORDER GENERATION
        // ==========================================

        onGeneratePurchaseOrder: function (event) {

            const context = event.getSource().getBindingContext();
            const requisition = context.getObject();

            if (requisition.status !== "APPROVED") {
                MessageBox.error(
                    "Only approved requisitions can generate purchase orders."
                );
                return;
            }

            this.poRequisitionContext = context;
            this.poRequisition = requisition;

            this.poSupplierSelect = new Select({
                width: "100%",
                forceSelection: false,

                items: {
                    path: "/Suppliers",
                    template: new Item({
                        key: "{ID}",
                        text: "{supplierName}"
                    }),
                    templateShareable: false
                }
            });

            this.poDialog = new Dialog({
                title: "Generate Purchase Order",
                contentWidth: "450px",

                content: [
                    new VBox({
                        class: "sapUiMediumMargin",
                        items: [
                            new Label({ text: "Requisition Item" }),
                            new Text({ text: requisition.description }),

                            new Label({ text: "Quantity" }),
                            new Text({ text: String(requisition.quantity) }),

                            new Label({ text: "Estimated Unit Price" }),
                            new Text({ text: String(requisition.estimatedPrice) }),

                            new Label({ text: "Select Supplier" }),
                            this.poSupplierSelect
                        ]
                    })
                ],

                beginButton: new Button({
                    text: "Generate Purchase Order",
                    type: "Emphasized",
                    press: this.onSavePurchaseOrder.bind(this)
                }),

                endButton: new Button({
                    text: "Cancel",
                    press: function () {
                        this.poDialog.close();
                    }.bind(this)
                })
            });

            this.getView().addDependent(this.poDialog);
            this.poDialog.open();
        },

        onSavePurchaseOrder: async function () {

            const supplierID = this.poSupplierSelect.getSelectedKey();

            if (!supplierID) {
                MessageBox.error("Please select a supplier.");
                return;
            }

            const requisition = this.poRequisition;

            if (!requisition.ID) {
                MessageBox.error("Requisition ID is missing.");
                return;
            }

            const quantity = Number(requisition.quantity);
            const unitPrice = Number(requisition.estimatedPrice);
            const totalAmount = Number((quantity * unitPrice).toFixed(2));

            if (
                !Number.isInteger(quantity) ||
                quantity <= 0 ||
                !Number.isFinite(totalAmount) ||
                totalAmount <= 0
            ) {
                MessageBox.error("Invalid requisition quantity or price.");
                return;
            }

            const orderNumber = "PO-" + Date.now();
            const orderDate = new Date().toISOString().slice(0, 10);

            try {
                const model = this.getView().getModel();
                const list = model.bindList("/PurchaseOrders");

                const purchaseOrder = list.create({
                    orderNumber: orderNumber,
                    orderDate: orderDate,
                    quantity: quantity,
                    totalAmount: totalAmount,
                    status: "CREATED",
                    requisition_ID: requisition.ID,
                    supplier_ID: supplierID
                });

                await purchaseOrder.created();

                await this.poRequisitionContext.setProperty(
                    "status",
                    "ORDERED"
                );

                this.poDialog.close();

                this.byId("requisitionTable")
                    .getBinding("items")
                    .refresh();

                this.byId("purchaseOrderTable")
                    .getBinding("items")
                    .refresh();

                MessageToast.show(
                    "Purchase Order " + orderNumber +
                    " generated successfully!"
                );

            } catch (error) {
                MessageBox.error(
                    "Unable to generate Purchase Order: " + error.message
                );
            }
        },

        onRefreshPurchaseOrders: function () {
            this.byId("purchaseOrderTable")
                .getBinding("items")
                .refresh();

            MessageToast.show("Purchase Orders refreshed");
        },


        // ==========================================
        // GOODS RECEIPT MANAGEMENT
        // ==========================================

        onCreateGoodsReceipt: function () {

            this.grPurchaseOrderSelect = new Select({
                width: "100%",
                forceSelection: false,

                items: {
                    path: "/PurchaseOrders",
                    filters: [
                        new Filter({
                            filters: [
                                new Filter(
                                    "status",
                                    FilterOperator.EQ,
                                    "CREATED"
                                ),
                                new Filter(
                                    "status",
                                    FilterOperator.EQ,
                                    "PARTIALLY_RECEIVED"
                                )
                            ],
                            and: false
                        })
                    ],
                    template: new Item({
                        key: "{ID}",
                        text: "{orderNumber}"
                    }),
                    templateShareable: false
                },

                change: function (event) {
                    const selectedItem = event.getParameter("selectedItem");

                    if (!selectedItem) return;

                    const po = selectedItem.getBindingContext().getObject();

                    this.grRemainingText.setText(
                        "Ordered quantity: " + po.quantity
                    );
                }.bind(this)
            });

            this.grQuantityInput = new Input({
                placeholder: "Enter received quantity",
                type: "Number"
            });

            this.grRemainingText = new Text({
                text: "Select a purchase order to view its ordered quantity."
            });

            this.grDialog = new Dialog({
                title: "Record Goods Receipt",
                contentWidth: "450px",

                content: [
                    new VBox({
                        class: "sapUiMediumMargin",
                        items: [
                            new Label({ text: "Purchase Order" }),
                            this.grPurchaseOrderSelect,

                            this.grRemainingText,

                            new Label({ text: "Received Quantity" }),
                            this.grQuantityInput
                        ]
                    })
                ],

                beginButton: new Button({
                    text: "Save Goods Receipt",
                    type: "Emphasized",
                    press: this.onSaveGoodsReceipt.bind(this)
                }),

                endButton: new Button({
                    text: "Cancel",
                    press: function () {
                        this.grDialog.close();
                    }.bind(this)
                })
            });

            this.getView().addDependent(this.grDialog);
            this.grDialog.open();
        },


        onSaveGoodsReceipt: async function () {

            const selectedItem =
                this.grPurchaseOrderSelect.getSelectedItem();

            if (!selectedItem) {
                MessageBox.error("Please select a purchase order.");
                return;
            }

            const poContext = selectedItem.getBindingContext();
            const purchaseOrder = poContext.getObject();

            const quantityValue =
                this.grQuantityInput.getValue().trim();

            const receivedQuantity = Number(quantityValue);

            if (!quantityValue) {
                MessageBox.error("Enter the received quantity.");
                return;
            }

            if (
                !Number.isInteger(receivedQuantity) ||
                receivedQuantity <= 0
            ) {
                MessageBox.error(
                    "Received quantity must be a positive whole number."
                );
                return;
            }

            try {

                const model = this.getView().getModel();

                // Find previous receipts for this purchase order.

                const receiptList = model.bindList(
                    "/GoodsReceipts",
                    undefined,
                    undefined,
                    [
                        new Filter(
                            "purchaseOrder_ID",
                            FilterOperator.EQ,
                            purchaseOrder.ID
                        )
                    ]
                );

                const receiptContexts =
                    await receiptList.requestContexts(0, 1000);

                let previouslyReceived = 0;

                receiptContexts.forEach(function (context) {
                    previouslyReceived += Number(
                        context.getObject().receivedQuantity
                    ) || 0;
                });

                const remainingQuantity =
                    Number(purchaseOrder.quantity) - previouslyReceived;

                if (receivedQuantity > remainingQuantity) {
                    MessageBox.error(
                        "You can receive only " +
                        remainingQuantity +
                        " more units for this purchase order."
                    );
                    return;
                }

                const totalReceived =
                    previouslyReceived + receivedQuantity;

                const finalStatus =
                    totalReceived >= Number(purchaseOrder.quantity)
                        ? "RECEIVED"
                        : "PARTIALLY_RECEIVED";

                const receiptDate =
                    new Date().toISOString().slice(0, 10);

                // Create the goods receipt.

                const goodsReceiptList =
                    model.bindList("/GoodsReceipts");

                const receiptContext = goodsReceiptList.create({
                    receiptDate: receiptDate,
                    receivedQuantity: receivedQuantity,
                    status: "RECEIVED",
                    purchaseOrder_ID: purchaseOrder.ID
                });

                await receiptContext.created();

                // Update the purchase order status.

                await poContext.setProperty(
                    "status",
                    finalStatus
                );

                this.grDialog.close();

                this.byId("goodsReceiptTable")
                    .getBinding("items")
                    .refresh();

                this.byId("purchaseOrderTable")
                    .getBinding("items")
                    .refresh();

                MessageToast.show(
                    "Goods receipt saved successfully!"
                );

            } catch (error) {
                MessageBox.error(
                    "Unable to save goods receipt: " + error.message
                );
            }
        },


        onRefreshGoodsReceipts: function () {

            this.byId("goodsReceiptTable")
                .getBinding("items")
                .refresh();

            MessageToast.show("Goods receipts refreshed");
        }

    });

});
