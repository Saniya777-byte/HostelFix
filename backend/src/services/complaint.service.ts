import { ComplaintRepository } from "../repositories/complaint.repository";

export class ComplaintService {
  private complaintRepository: ComplaintRepository;

  constructor() {
    this.complaintRepository = new ComplaintRepository();
  }

  async createComplaint(data: any) {
    if (!data.studentName || !data.roomNo || !data.complaintType || !data.description) {
      throw new Error("All required fields must be provided");
    }

    return this.complaintRepository.create(data);
  }

  async getComplaintById(id: string) {
    const complaint = await this.complaintRepository.findById(id);

    if (!complaint) {
      throw new Error("Complaint not found");
    }

    return complaint;
  }

  async getAllComplaints(queryParams: any) {
    const {
      search,
      status,
      priority,
      complaintType,
      sortBy = "createdAt",
      order = "desc",
      page = "1",
      limit = "10",
    } = queryParams;

    const query: any = {};

    if (search) {
      query.$or = [
        { studentName: { $regex: search, $options: "i" } },
        { roomNo: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    if (status) query.status = status;
    if (priority) query.priority = priority;
    if (complaintType) query.complaintType = complaintType;

    const sort: any = { [sortBy]: order === "asc" ? 1 : -1 };

    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 10;
    const skip = (pageNum - 1) * limitNum;

    return this.complaintRepository.findAll(query, sort, skip, limitNum);
  }

  async updateComplaint(id: string, data: any) {
    const updated = await this.complaintRepository.updateById(id, data);

    if (!updated) {
      throw new Error("Complaint not found");
    }

    return updated;
  }

  async deleteComplaint(id: string) {
    const deleted = await this.complaintRepository.deleteById(id);

    if (!deleted) {
      throw new Error("Complaint not found");
    }

    return deleted;
  }
}
