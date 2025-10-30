class Category {
  constructor(id, title, color, subcategories = []) {
    this.id = id;
    this.title = title;
    this.color = color;
    this.subcategories = subcategories;
  }
}
