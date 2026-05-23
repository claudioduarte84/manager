/**
 * pages/index.js
 * Serve o frontend HTML como resposta SSR do Next.js.
 * O HTML da aplicação fica em app/index.html e é lido no servidor.
 */

import fs   from 'fs'
import path from 'path'

// O componente nunca é renderizado — a resposta é enviada em getServerSideProps
export default function Page() {
  return null
}

export async function getServerSideProps({ res }) {
  const htmlPath = path.join(process.cwd(), 'app', 'index.html')
  const html     = fs.readFileSync(htmlPath, 'utf-8')

  res.setHeader('Content-Type',  'text/html; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.write(html)
  res.end()

  return { props: {} }
}
