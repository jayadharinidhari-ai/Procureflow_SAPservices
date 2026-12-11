
namespace procureflow;

using { cuid, managed } from '@sap/cds/common';

entity Suppliers : cuid, managed {
    supplierName : String(100);
    email        : String(100);
    phone        : String(20);
    address      : String(200);
    status       : String(20) default 'ACTIVE';
}

entity PurchaseRequisitions : cuid, managed {
    requester    : String(100);
    department   : String(100);
    description  : String(255);
    quantity     : Integer;
    estimatedPrice : Decimal(12,2);
    status       : String(30) default 'PENDING';
    supplier     : Association to Suppliers;
}

entity PurchaseOrders : cuid, managed {
    orderNumber  : String(30);
    orderDate    : Date;
    quantity     : Integer;
    totalAmount  : Decimal(12,2);
    status       : String(30) default 'CREATED';
    requisition  : Association to PurchaseRequisitions;
    supplier     : Association to Suppliers;
}

entity GoodsReceipts : cuid, managed {
    receiptDate  : Date;
    receivedQuantity : Integer;
    status       : String(30);
    purchaseOrder : Association to PurchaseOrders;
}

entity SupplierInvoices : cuid, managed {
    invoiceNumber : String(50);
    invoiceDate   : Date;
    invoiceAmount : Decimal(12,2);
    status        : String(30) default 'PENDING';
    purchaseOrder : Association to PurchaseOrders;
}
