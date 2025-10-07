import sample from '../../data/sample/news.json'

export default function FeaturesPage() {
  const features = sample.articles.filter((a: any) => a.type === 'feature')
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Features</h1>
      <div className="space-y-6">
        {features.map((f: any, i: number) => (
          <article key={i} className="prose">
            <h2>{f.title}</h2>
            <p>{f.body}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
