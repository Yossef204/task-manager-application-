

export class DBRepository {
  model;
  constructor(modelName) {
    this.model = modelName;
  }

  async create(data) {
    return await this.model.insertOne(data); // {} | null
  }

  async update(filter, data, options = {}) {
    return await this.model.findOneAndUpdate(filter, { $set: data }, options);
  }

  async delete(filter) {
    return await this.model.deleteOne(filter); // deletedCount
  }

  async find(filter) {
    return await this.model.findOne(filter);
  }

  async findAll(filter) {
    return await this.model.find(filter).toArray();
  }
  async aggregate(pipeline) {
    return await this.model.aggregate(pipeline).toArray();
  }
}
