import Product from '../models/Product.js';
import cloudinary from '../config/cloudinary.js';
import slugify from 'slugify';

export async function listProducts(req, res, next) {
  try {
    const { category, search, featured, availability } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (availability) filter.availability = availability;
    if (featured === 'true') filter.featured = true;
    if (search) filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } }
    ];
    const products = await Product.find(filter).sort({ featured: -1, createdAt: -1 }).lean();
    res.json({ products });
  } catch (error) { next(error); }
}

export async function getProduct(req, res, next) {
  try {
    const product = await Product.findOne({ slug: req.params.slug }).lean();
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json({ product });
  } catch (error) { next(error); }
}

export async function createProduct(req, res, next) {
  try {
    const product = await Product.create({ ...req.body, images: req.body.images || [] });
    res.status(201).json({ product });
  } catch (error) { next(error); }
}

export async function updateProduct(req, res, next) {
  try {
    const updates = { ...req.body };
    if (updates.name) updates.slug = slugify(updates.name, { lower: true, strict: true });
    const product = await Product.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json({ product });
  } catch (error) { next(error); }
}

export async function deleteProduct(req, res, next) {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    await Promise.all((product.images || []).map(image => cloudinary.uploader.destroy(image.publicId)));
    await product.deleteOne();
    res.json({ message: 'Product deleted' });
  } catch (error) { next(error); }
}

export async function setAvailability(req, res, next) {
  try {
    const { availability } = req.body;
    if (!['in_stock', 'out_of_stock'].includes(availability)) return res.status(400).json({ message: 'Invalid availability' });
    const product = await Product.findByIdAndUpdate(req.params.id, { availability }, { new: true, runValidators: true });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json({ product });
  } catch (error) { next(error); }
}
