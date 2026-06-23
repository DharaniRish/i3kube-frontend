const asyncHandler = require('../utils/asyncHandler')
const slugify = require('../utils/slugify')
const Blog = require('../models/Blog')

const getBlogs = asyncHandler(async (_request, response) => {
  const blogs = await Blog.find().sort({ createdAt: -1 })
  response.json(blogs)
})

const createBlog = asyncHandler(async (request, response) => {
  const blog = await Blog.create({
    ...request.body,
    slug: slugify(request.body.title),
  })

  response.status(201).json(blog)
})

const updateBlog = asyncHandler(async (request, response) => {
  const blog = await Blog.findById(request.params.id)

  if (!blog) {
    response.status(404)
    throw new Error('Blog not found')
  }

  Object.assign(blog, request.body)
  blog.slug = slugify(request.body.title || blog.title)
  const updatedBlog = await blog.save()

  response.json(updatedBlog)
})

const deleteBlog = asyncHandler(async (request, response) => {
  const blog = await Blog.findById(request.params.id)

  if (!blog) {
    response.status(404)
    throw new Error('Blog not found')
  }

  await blog.deleteOne()
  response.json({ message: 'Blog deleted' })
})

module.exports = {
  getBlogs,
  createBlog,
  updateBlog,
  deleteBlog,
}
