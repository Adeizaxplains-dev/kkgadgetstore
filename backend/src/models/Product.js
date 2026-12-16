import mongoose from 'mongoose';
import slugify from 'slugify';

const imageSchema = new mongoose.Schema({
  url: { type: String, required: true },
  publicId: { type: String, required: true },
  alt: { type: String, trim: true, default: '' }
}, { _id: false });

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  slug: { type: String, unique: true, index: true },
  category: {
    type: String,
    required: true,
    enum: ['Smartphones', 'Laptops & Computing', 'Audio', 'Smartwatches', 'Accessories', 'Power solutions', 'Other electronics']
  },
  description: { type: String, required: true, trim: true, maxlength: 2500 },
  price: { type: Number, min: 0, default: null },
  priceOnRequest: { type: Boolean, default: false },
  images: { type: [imageSchema], validate: [arr => arr.length <= 8, 'Maximum 8 images per product'] },
  availability: { type: String, enum: ['in_stock', 'out_of_stock'], default: 'in_stock' },
  featured: { type: Boolean, default: false }
}, { timestamps: true });

productSchema.pre('validate', function () {
  if (this.name) this.slug = slugify(this.name, { lower: true, strict: true });
  if (!this.priceOnRequest && this.price == null) this.invalidate('price', 'Enter a price or enable price on request');
});

export default mongoose.model('Product', productSchema);
