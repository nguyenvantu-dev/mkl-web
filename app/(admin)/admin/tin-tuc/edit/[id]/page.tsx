'use client';

import { useState, useRef, useCallback, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { useArticles } from '@/hooks/use-articles';
import { compressImageIfNeeded } from '@/lib/image-compress';
import {
    ArrowLeft,
    Save,
    Image as ImageIcon,
    Bold,
    Italic,
    List,
    Link as LinkIcon,
    Heading1,
    Heading2,
    Eye,
    EyeOff,
    X,
    Newspaper
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function EditArticlePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const router = useRouter();
    const { getArticleById, updateArticle, isLoading } = useArticles();
    const editorRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const contentImageRef = useRef<HTMLInputElement>(null);

    const [title, setTitle] = useState('');
    const [excerpt, setExcerpt] = useState('');
    const [author, setAuthor] = useState('');
    const [thumbnail, setThumbnail] = useState('');
    const [published, setPublished] = useState(true);
    const [articleType, setArticleType] = useState<'MKL' | 'INDUSTRY'>('INDUSTRY');
    const [isSaving, setIsSaving] = useState(false);
    const [isCompressing, setIsCompressing] = useState(false);
    const [initialized, setInitialized] = useState(false);
    const [initialContent, setInitialContent] = useState('');

    useEffect(() => {
        if (!isLoading && !initialized) {
            const article = getArticleById(id);
            if (article) {
                setTitle(article.title);
                setExcerpt(article.excerpt);
                setAuthor(article.author);
                setThumbnail(article.thumbnail);
                setPublished(article.published);
                setArticleType((article.articleType as 'MKL' | 'INDUSTRY') || 'INDUSTRY');
                setInitialContent(article.content);
                setInitialized(true);
            } else {
                router.push('/admin/tin-tuc');
            }
        }
    }, [id, isLoading, initialized, getArticleById, router]);

    useEffect(() => {
        if (initialized && initialContent && editorRef.current) {
            editorRef.current.innerHTML = initialContent;
        }
    }, [initialized, initialContent]);

    const handleThumbnailChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setIsCompressing(true);
        try {
            const compressed = await compressImageIfNeeded(file, { maxSizeKB: 250 });
            setThumbnail(compressed);
        } catch (error) {
            console.error('Error compressing thumbnail:', error);
            const reader = new FileReader();
            reader.onload = (event) => setThumbnail(event.target?.result as string);
            reader.readAsDataURL(file);
        }
        setIsCompressing(false);
    };

    const execCommand = useCallback((command: string, value?: string) => {
        document.execCommand(command, false, value);
        editorRef.current?.focus();
    }, []);

    const insertImage = useCallback(() => {
        contentImageRef.current?.click();
    }, []);

    const handleContentImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setIsCompressing(true);
        try {
            const compressed = await compressImageIfNeeded(file, { maxSizeKB: 250 });
            const img = `<img src="${compressed}" alt="Hình ảnh" class="max-w-full h-auto rounded-lg my-4" />`;
            document.execCommand('insertHTML', false, img);
        } catch (error) {
            console.error('Error compressing content image:', error);
        }
        setIsCompressing(false);
    };

    const handleInsertLink = () => {
        const url = prompt('Nhập URL:');
        if (url) {
            execCommand('createLink', url);
        }
    };

    const handleSave = async () => {
        if (!title.trim()) {
            alert('Vui lòng nhập tiêu đề bài viết');
            return;
        }

        const content = editorRef.current?.innerHTML || '';
        if (!content.trim()) {
            alert('Vui lòng nhập nội dung bài viết');
            return;
        }

        setIsSaving(true);
        await new Promise(r => setTimeout(r, 500));

        await updateArticle(id, {
            title: title.trim(),
            content,
            excerpt: excerpt.trim() || title.trim().slice(0, 150),
            thumbnail,
            author,
            published,
            articleType,
        });

        router.push('/admin/tin-tuc');
        router.refresh();
    };

    if (isLoading || !initialized) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="w-8 h-8 border-4 border-[#00ADEF] border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center gap-4">
                            <Link
                                href="/admin/tin-tuc"
                                className="p-2 text-gray-500 hover:text-[#0b1f3f] hover:bg-gray-100 rounded-lg transition-all"
                            >
                                <ArrowLeft className="w-5 h-5" />
                            </Link>
                            <h1 className="text-lg font-bold text-[#0b1f3f]">Chỉnh sửa bài viết</h1>
                        </div>
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => setPublished(!published)}
                                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${published
                                    ? 'bg-green-50 text-green-600 hover:bg-green-100 border border-green-200'
                                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200 border border-gray-200'
                                    }`}
                            >
                                {published ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                                <span className="hidden sm:inline">{published ? 'Công khai' : 'Nháp'}</span>
                            </button>
                            <button
                                onClick={handleSave}
                                disabled={isSaving || isCompressing}
                                className="flex items-center gap-2 px-5 py-2 bg-[#00ADEF] text-white font-semibold rounded-xl hover:bg-[#008bc0] transition-all disabled:opacity-50 shadow-lg shadow-blue-200"
                            >
                                {isSaving ? (
                                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                ) : (
                                    <Save className="w-4 h-4" />
                                )}
                                Lưu
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="space-y-6">
                    {/* Title */}
                    <div className="bg-white rounded-xl border border-gray-200 p-4">
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Tiêu đề bài viết..."
                            className="w-full text-3xl font-bold bg-transparent border-none text-[#0b1f3f] placeholder-gray-400 focus:outline-none"
                        />
                    </div>

                    {/* Thumbnail */}
                    <div className="bg-white rounded-xl border border-gray-200 p-4">
                        <label className="block text-sm font-medium text-gray-700 mb-3">
                            Ảnh thumbnail
                        </label>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleThumbnailChange}
                            className="hidden"
                        />
                        {thumbnail ? (
                            <div className="relative group aspect-video">
                                <Image
                                    src={thumbnail}
                                    alt="Thumbnail"
                                    fill
                                    className="object-cover rounded-lg"
                                    unoptimized
                                />
                                <button
                                    onClick={() => setThumbnail('')}
                                    className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                        ) : (
                            <button
                                onClick={() => fileInputRef.current?.click()}
                                className="w-full h-40 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center text-gray-400 hover:border-[#00ADEF] hover:text-[#00ADEF] transition-all cursor-pointer"
                            >
                                <ImageIcon className="w-10 h-10 mb-2" />
                                <span>Click để chọn ảnh</span>
                            </button>
                        )}
                    </div>

                    {/* Excerpt */}
                    <div className="bg-white rounded-xl border border-gray-200 p-4">
                        <label className="block text-sm font-medium text-gray-700 mb-3">
                            Mô tả ngắn
                        </label>
                        <textarea
                            value={excerpt}
                            onChange={(e) => setExcerpt(e.target.value)}
                            placeholder="Mô tả ngắn gọn về bài viết (hiển thị ở trang danh sách)..."
                            rows={2}
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#00ADEF] resize-none"
                        />
                    </div>

                    {/* Author */}
                    <div className="bg-white rounded-xl border border-gray-200 p-4">
                        <label className="block text-sm font-medium text-gray-700 mb-3">
                            Tác giả
                        </label>
                        <input
                            type="text"
                            value={author}
                            onChange={(e) => setAuthor(e.target.value)}
                            placeholder="Tên tác giả..."
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#00ADEF]"
                        />
                    </div>

                    {/* Article Type */}
                    <div className="bg-white rounded-xl border border-gray-200 p-4">
                        <label className="block text-sm font-medium text-gray-700 mb-3">
                            <Newspaper className="w-4 h-4 inline mr-2" />
                            Loại bài viết
                        </label>
                        <div className="flex gap-3">
                            <button
                                type="button"
                                onClick={() => setArticleType('MKL')}
                                className={`flex-1 py-3 px-4 rounded-lg border-2 font-medium transition-all ${articleType === 'MKL'
                                        ? 'border-[#00ADEF] bg-blue-50 text-[#00ADEF]'
                                        : 'border-gray-200 bg-gray-50 text-gray-600 hover:border-gray-300'
                                    }`}
                            >
                                📰 Tin tức MKL
                            </button>
                            <button
                                type="button"
                                onClick={() => setArticleType('INDUSTRY')}
                                className={`flex-1 py-3 px-4 rounded-lg border-2 font-medium transition-all ${articleType === 'INDUSTRY'
                                        ? 'border-[#00ADEF] bg-blue-50 text-[#00ADEF]'
                                        : 'border-gray-200 bg-gray-50 text-gray-600 hover:border-gray-300'
                                    }`}
                            >
                                🏭 Tin tức ngành
                            </button>
                        </div>
                    </div>

                    {/* Rich Text Editor */}
                    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                        {/* Toolbar */}
                        <div className="flex flex-wrap items-center gap-1 p-2 border-b border-gray-200 bg-gray-50">
                            <button
                                onClick={() => execCommand('bold')}
                                className="p-2 text-gray-500 hover:text-[#00ADEF] hover:bg-blue-50 rounded-lg transition-all"
                                title="Bold"
                            >
                                <Bold className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => execCommand('italic')}
                                className="p-2 text-gray-500 hover:text-[#00ADEF] hover:bg-blue-50 rounded-lg transition-all"
                                title="Italic"
                            >
                                <Italic className="w-4 h-4" />
                            </button>
                            <div className="w-px h-6 bg-gray-300 mx-1" />
                            <button
                                onClick={() => execCommand('formatBlock', 'h2')}
                                className="p-2 text-gray-500 hover:text-[#00ADEF] hover:bg-blue-50 rounded-lg transition-all"
                                title="Heading 2"
                            >
                                <Heading1 className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => execCommand('formatBlock', 'h3')}
                                className="p-2 text-gray-500 hover:text-[#00ADEF] hover:bg-blue-50 rounded-lg transition-all"
                                title="Heading 3"
                            >
                                <Heading2 className="w-4 h-4" />
                            </button>
                            <div className="w-px h-6 bg-gray-300 mx-1" />
                            <button
                                onClick={() => execCommand('insertUnorderedList')}
                                className="p-2 text-gray-500 hover:text-[#00ADEF] hover:bg-blue-50 rounded-lg transition-all"
                                title="List"
                            >
                                <List className="w-4 h-4" />
                            </button>
                            <button
                                onClick={handleInsertLink}
                                className="p-2 text-gray-500 hover:text-[#00ADEF] hover:bg-blue-50 rounded-lg transition-all"
                                title="Link"
                            >
                                <LinkIcon className="w-4 h-4" />
                            </button>
                            <div className="w-px h-6 bg-gray-300 mx-1" />
                            <button
                                onClick={insertImage}
                                className="p-2 text-gray-500 hover:text-[#00ADEF] hover:bg-blue-50 rounded-lg transition-all"
                                title="Image"
                            >
                                <ImageIcon className="w-4 h-4" />
                            </button>
                            <input
                                ref={contentImageRef}
                                type="file"
                                accept="image/*"
                                onChange={handleContentImageChange}
                                className="hidden"
                            />
                        </div>

                        {/* Editor */}
                        <div
                            ref={editorRef}
                            contentEditable
                            className="min-h-[400px] p-6 text-gray-900 focus:outline-none prose max-w-none"
                            style={{
                                lineHeight: '1.8',
                            }}
                            data-placeholder="Bắt đầu viết nội dung bài viết..."
                        />
                    </div>
                </div>
            </main>

            <style jsx global>{`
        [contenteditable]:empty:before {
          content: attr(data-placeholder);
          color: #9ca3af;
        }
        [contenteditable] img {
          max-width: 100%;
          height: auto;
          border-radius: 0.5rem;
          margin: 1rem 0;
        }
        [contenteditable] h2 {
          font-size: 1.5rem;
          font-weight: 700;
          margin-top: 1.5rem;
          margin-bottom: 0.75rem;
          color: #0b1f3f;
        }
        [contenteditable] h3 {
          font-size: 1.25rem;
          font-weight: 600;
          margin-top: 1.25rem;
          margin-bottom: 0.5rem;
          color: #0b1f3f;
        }
        [contenteditable] ul {
          list-style-type: disc;
          padding-left: 1.5rem;
          margin: 1rem 0;
        }
        [contenteditable] a {
          color: #00ADEF;
          text-decoration: underline;
        }
      `}</style>
        </div>
    );
}
