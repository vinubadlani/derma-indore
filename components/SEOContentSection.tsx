interface SEOContentSectionProps {
  title: string;
  content: string;
}

export default function SEOContentSection({ title, content }: SEOContentSectionProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8 mb-8">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{title}</h1>
      <div className="prose prose-blue max-w-none">
        <p className="text-gray-700 leading-relaxed">{content}</p>
      </div>
    </div>
  );
}
