import { ComplaintModel } from "../models/complaint.schema";

export class ComplaintRepository {
  async create(data: any) {
    return ComplaintModel.create(data);
  }

  async findById(id: string) {
    return ComplaintModel.findById(id);
  }

  async findAll(query: any, sort: any, skip: number, limit: number) {
    const complaints = await ComplaintModel.find(query)
      .sort(sort)
      .skip(skip)
      .limit(limit);

    const total = await ComplaintModel.countDocuments(query);

    return { complaints, total };
  }

  async updateById(id: string, data: any) {
    return ComplaintModel.findByIdAndUpdate(id, data, { new: true });
  }

  async deleteById(id: string) {
    return ComplaintModel.findByIdAndDelete(id);
  }
}
