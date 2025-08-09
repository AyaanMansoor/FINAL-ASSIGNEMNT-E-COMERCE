import Blog from "../model/BlogModel.js";

export const addBlog = async (req, res) => {
  const { title, description, image, category } = req.body;
//   const author = req.user.id; 

  try {
    const newBlog = await Blog.create({ title, description, image, category });
    
    res.status(201).json(newBlog);
  } catch (err) {
    res.status(500).json({ error: 'Error creating blog!' });
  }
};


export const getBlogs = async (req, res) => {
    try {
     
      const blogs = await Blog.find();
  
      res.status(200).json(blogs);
    } catch (err) {
      res.status(500).json({ error: 'Error fetching blogs!' });
    }
  };
  

  export const updateBlog = async (req, res) => {
    const { title, description, image, category } = req.body;
  
    try {
      const blog = await Blog.findById(req.params.id);
      if (!blog) return res.status(404).json({ error: 'Blog not found!' });
  
      // Update blog fields
      blog.title = title || blog.title;
      blog.description = description || blog.description;
      blog.image = image || blog.image;
      blog.category = category || blog.category;
  
      await blog.save();
  
      res.status(200).json(blog);
    } catch (err) {
      res.status(500).json({ error: 'Error updating blog!' });
    }
  };
  

  export const deleteBlog = async (req, res) => {
    try {
      const blog = await Blog.findByIdAndDelete(req.params.id);
      if (!blog) return res.status(404).json({ error: 'Blog not found!' });
  
      
      
  
      res.status(200).json({ message: 'Blog deleted successfully!' });
    } catch (err) {
        console.error(err);
      res.status(500).json({ error: 'Error deleting blog!' });
    }
  };
  
