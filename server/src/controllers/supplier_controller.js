import * as supplierService from "../services/supplier_service.js";

export const createSupplier = async (req, res) => {
  try {
    const { name, phone, address } = req.body;

    if (!name || !phone) {
      return res.status(400).json({
        status: "fail",
        message: "Supplier name and phone are required",
      });
    }

    const newSupplier = await supplierService.createSupplier({ name, phone, address });

    return res.status(201).json({
      status: "success",
      message: "Supplier created successfully",
      data: newSupplier,
    });
  } catch (error) {
    return res.status(400).json({ status: "error", message: error.message });
  }
};

export const getAllSuppliers = async (req, res) => {
  try {
    const suppliers = await supplierService.getAllSuppliers();
    return res.status(200).json({ status: "success", data: suppliers });
  } catch (error) {
    return res.status(500).json({ status: "error", message: error.message });
  }
};

export const getSupplierById = async (req, res) => {
  try {
    const supplier = await supplierService.getSupplierById(req.params.id);
    return res.status(200).json({ status: "success", data: supplier });
  } catch (error) {
    return res.status(404).json({ status: "error", message: error.message });
  }
};

export const updateSupplier = async (req, res) => {
  try {
    const updatedSupplier = await supplierService.updateSupplier(req.params.id, req.body);
    return res.status(200).json({
      status: "success",
      message: "Supplier updated successfully",
      data: updatedSupplier,
    });
  } catch (error) {
    return res.status(400).json({ status: "error", message: error.message });
  }
};

export const deleteSupplier = async (req, res) => {
  try {
    await supplierService.deleteSupplier(req.params.id);
    return res.status(200).json({
      status: "success",
      message: "Supplier deleted successfully",
    });
  } catch (error) {
    return res.status(400).json({ status: "error", message: error.message });
  }
};
