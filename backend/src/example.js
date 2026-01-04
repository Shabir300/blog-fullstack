import { initDatabase } from './db/init.js'
import { Post } from './db/models/post.js'

await initDatabase()

const newPost = new Post({
  title: 'JS / Nodejs Concurrency',
  author: 'Shabir Ahmed',
  content: 'See my video for nodejs concurrency',
  tags: [
    'js',
    'nodejs',
    'blocking/non-blocking',
    'async operations',
    'async programming',
  ],
})

await newPost.save()

const posts = await Post.find()
console.log(posts)
