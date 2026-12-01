const Header = () => {
  return (
    <header>
      <h1>This is my header</h1>
    </header>
  )
}
const Post = () => {
  return (
    <article>
      <h2>This is my post</h2>
      <p>This is the content of my post.</p>
    </article>
  )
}
 const Footer = () => {
  return (
    <footer>
      <p>&copy; 2026 My Website. All rights reserved.</p>
    </footer>
  )
}
const BlogLayout = () => {
  return (
    <div>
      <Header />
      <main>
        <Post />
      </main>
      <Footer />
    </div>
  )
}
export default BlogLayout;