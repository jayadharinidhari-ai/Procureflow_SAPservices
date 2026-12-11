
using procureflow from '../db/schema';

service ProcurementService {

    entity Suppliers
        as projection on procureflow.Suppliers;

    entity PurchaseRequisitions
        as projection on procureflow.PurchaseRequisitions;

    entity PurchaseOrders
        as projection on procureflow.PurchaseOrders;

    entity GoodsReceipts
        as projection on procureflow.GoodsReceipts;

    entity SupplierInvoices
        as projection on procureflow.SupplierInvoices;

}
