const { test, describe } = require('node:test')
const assert = require('node:assert')
const listHelper = require('../utils/list_helper')

describe('dummy', () => {
  test('dummy returns one', () => {
    const blogs = []

    const result = listHelper.dummy(blogs)
    assert.strictEqual(result, 1)
  })
})

describe('total likes', () => {
  const listWithOneBlog = [
    {
      _id: '5a422aa71b54a676234d17f8',
      title: 'Go To Statement Considered Harmful',
      author: 'Edsger W. Dijkstra',
      url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra68.pdf',
      likes: 5,
      __v: 0
    }
  ]

  test('when list has only one blog, equals the likes of that', () => {
    const result = listHelper.totalLikes(listWithOneBlog)
    assert.strictEqual(result, 5)
  })
})

describe('favorite blog', () => {
  const listWithManyBlogs = [
    {
      _id: '5a422aa71b54a676234d17f8',
      title: 'Go To Statement Considered Harmful',
      author: 'Edsger W. Dijkstra',
      url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra68.pdf',
      likes: 5,
      __v: 0
    },
    {
      _id: '5a422aa71b54a676234d17f9',
      title: 'Canonical string reduction',
      author: 'Edsger W. Dijkstra',
      url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra70.pdf',
      likes: 12,
      __v: 0
    }
  ]

  test('when list has multiple blogs, returns the blog with the most likes', () => {
    const result = listHelper.favoriteBlog(listWithManyBlogs)
    assert.strictEqual(result.likes, 12)
  })
})

describe('most blogs', () => {
  const listWithManyBlogs = [
    {
      _id: '5a422aa71b54a676234d17f8',
      title: 'Go To Statement Considered Harmful',
      author: 'Edsger W. Dijkstra',
      url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra68.pdf',
      likes: 5,
      __v: 0
    },
    {
      _id: '5a422aa71b54a676234d17f9',
      title: 'Canonical string reduction',
      author: 'Edsger W. Dijkstra',
      url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra70.pdf',
      likes: 12,
      __v: 0
    },
    {
      _id: '5a422aa71b54a676234d17fa',
      title: 'On the cruelty of really teaching programming',
      author: 'Edsger W. Dijkstra',
      url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra72.pdf',
      likes: 8,
      __v: 0
    },
    {
      _id: '5a422aa71b54a676234d17fb',
      title: 'On the cruelty of really teaching programming',
      author: 'Jackson',
      url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra72.pdf',
      likes: 8,
      __v: 0
    }
  ]

  test('when list has multiple blogs, returns the author with the most blogs', () => {
    const result = listHelper.mostBlogs(listWithManyBlogs)
    assert.strictEqual(result.author, 'Edsger W. Dijkstra')
    assert.strictEqual(result.blogs, 3)
  })
})

describe('most likes', () => {
  const listWithManyBlogs = [
    {
      _id: '5a422aa71b54a676234d17f8',
      title: 'Go To Statement Considered Harmful',
      author: 'Edsger W. Dijkstra',
      url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra68.pdf',
      likes: 5,
      __v: 0
    },
    {
      _id: '5a422aa71b54a676234d17f9',
      title: 'Canonical string reduction',
      author: 'Edsger W. Dijkstra',
      url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra70.pdf',
      likes: 12,
      __v: 0
    },
    {
      _id: '5a422aa71b54a676234d17fa',
      title: 'On the cruelty of really teaching programming',
      author: 'Edsger W. Dijkstra',
      url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra72.pdf',
      likes: 8,
      __v: 0
    },
    {
      _id: '5a422aa71b54a676234d17fb',
      title: 'On the cruelty of really teaching programming',
      author: 'Jackson',
      url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra72.pdf',
      likes: 8,
      __v: 0
    }
  ]

  test('when list has multiple blogs, returns the author with the most likes', () => {
    const result = listHelper.mostLikes(listWithManyBlogs)
    assert.strictEqual(result.author, 'Edsger W. Dijkstra')
    assert.strictEqual(result.likes, 25)
  })
})