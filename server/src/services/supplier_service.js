import * as supplierRepository from "../repositories/supplier_repository.js";

export const createSupplier = async (supplierData) => {
  const existingSupplier = await supplierRepository.findSupplierByPhone(supplierData.phone);
  if (existingSupplier) {
    throw new Error("A supplier with this phone number already exists");
  }

  return await supplierRepository.createSupplier(supplierData);
};

export const getAllSuppliers = async () => {
  return await supplierRepository.findAllSuppliers();
};

export const getSupplierById = async (id) => {
  const supplier = await supplierRepository.findSupplierById(id);
  if (!supplier) {
    throw new Error("Supplier not found");
  }
  return supplier;
};

export const updateSupplier = async (id, updateData) => {
  await getSupplierById(id);

  if (updateData.phone) {
    const phoneConflict = await supplierRepository.findSupplierByPhone(updateData.phone);
    if (phoneConflict && phoneConflict.id !== parseInt(id)) {
      throw new Error("Another supplier is already using this phone number");
    }
  }

  return await supplierRepository.updateSupplier(id, updateData);
};

export const deleteSupplier = async (id) => {
  await getSupplierById(id);
  return await supplierRepository.removeSupplier(id);
};
