export async function findOne({
    model,
    filters = {},
    select = "",
    populate = false,
    populateField = "",
}) {
    let result;

    if (populate) {
        result = await model.findOne(filters).select(select).populate(populateField);
    }
    else {
        result = await model.findOne(filters).select(select);
    }

    return result;
}

export async function create({ model, insertedData, options = {} }) {
    const [result] = await model.create([insertedData], options);
    return result;
};

export async function findByIdAndUpdate({ model, id, updatedData, options = {} }) {

    const result = await model.findByIdAndUpdate(id, updatedData, options);

    return result;
};
export async function findOneAndUpdate({
    model,
    filters,
    updatedData,
    options = {},
})
    {
    return await model.findOneAndUpdate(
        filters,
        updatedData,
        options
    );
};

export async function findByIdAndDelete({ model, id }) {
    const result = await model.findByIdAndDelete(id);
    return result;
};

export async function findById({ model, id }) {
    if (!id) throw new Error("ID is required");
    const result = await model.findById(id);
    return result;
};

export async function replaceOne({
    model,
    filters,
    replacement,
    options = { new: true },
}) {
    return await model.findOneAndReplace(
        filters,
        replacement,
        options
    );
};

export async function updateMany({
    model,
    filters,
    updatedData,
    options = {},
}) {
    return await model.updateMany(
        filters,
        updatedData,
        options
    );
};

export async function findOneAndDelete({ model, filters }) {
    return await model.findOneAndDelete(filters);
};