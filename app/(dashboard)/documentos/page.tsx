'use client';

import { useState, useEffect } from 'react';
import { FileText, Upload, Trash2, Search, Filter } from 'lucide-react';
import { Document, DocumentType } from '@/types/models';
import { documentService } from '@/services/document.service';
// import { authService } from '@/services/auth.service'; // Usaremos user mock por ahora si es necesario

export default function DocumentsPage() {
    const [documents, setDocuments] = useState<Document[]>([]);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [filterType, setFilterType] = useState<DocumentType | 'ALL'>('ALL');

    // Estado para el formulario de subida
    const [isUploadOpen, setIsUploadOpen] = useState(false);
    const [newDocTitle, setNewDocTitle] = useState('');
    const [newDocType, setNewDocType] = useState<DocumentType>('DTE');

    useEffect(() => {
        loadDocuments();
    }, []);

    const loadDocuments = async () => {
        setLoading(true);
        // Para demo, asumimos un establishmentId fijo o lo tomamos del user context
        // const user = await authService.getCurrentUser();
        // if (!user) return; 

        // Simular establishment ID
        const docs = await documentService.getByEstablishment('demo-establishment-id');
        setDocuments(docs);
        setLoading(false);
    };

    const handleUpload = async (e: React.FormEvent) => {
        e.preventDefault();
        setUploading(true);

        try {
            await documentService.upload({
                establishmentId: 'demo-establishment-id',
                title: newDocTitle,
                type: newDocType,
                date: new Date().toISOString(),
                status: 'VALID'
            });
            await loadDocuments();
            setIsUploadOpen(false);
            setNewDocTitle('');
        } catch (error) {
            console.error('Error uploading:', error);
        } finally {
            setUploading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (confirm('¿Estás seguro de eliminar este documento?')) {
            await documentService.deleteDocument(id);
            await loadDocuments();
        }
    };

    const filteredDocs = filterType === 'ALL'
        ? documents
        : documents.filter(d => d.type === filterType);

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Documentos</h1>
                    <p className="text-slate-500">Gestiona tus DTEs, facturas y recetas veterinarias.</p>
                </div>
                <button
                    onClick={() => setIsUploadOpen(!isUploadOpen)}
                    className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
                >
                    <Upload className="mr-2 h-4 w-4" />
                    Subir Documento
                </button>
            </div>

            {/* Upload Form - Simple Toggle for Demo */}
            {isUploadOpen && (
                <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm animate-in fade-in slide-in-from-top-4">
                    <h2 className="text-lg font-semibold mb-4">Nueva Carga</h2>
                    <form onSubmit={handleUpload} className="grid gap-4 sm:grid-cols-3 items-end">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Título</label>
                            <input
                                type="text"
                                required
                                value={newDocTitle}
                                onChange={e => setNewDocTitle(e.target.value)}
                                placeholder="Ej: DTE Traslado Lote 1"
                                className="flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Tipo</label>
                            <select
                                value={newDocType}
                                onChange={e => setNewDocType(e.target.value as DocumentType)}
                                className="flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                            >
                                <option value="DTE">DTE</option>
                                <option value="RECIPE">Receta</option>
                                <option value="INVOICE">Factura</option>
                                <option value="LAB_RESULT">Resultado Lab</option>
                                <option value="OTHER">Otro</option>
                            </select>
                        </div>
                        <button
                            type="submit"
                            disabled={uploading}
                            className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-slate-800 disabled:opacity-50"
                        >
                            {uploading ? 'Subiendo...' : 'Guardar'}
                        </button>
                    </form>
                </div>
            )}

            {/* Filters */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
                <Filter className="h-4 w-4 text-slate-500" />
                <span className="text-sm font-medium text-slate-700 mr-2">Filtrar:</span>
                {(['ALL', 'DTE', 'RECIPE', 'INVOICE', 'LAB_RESULT'] as const).map(type => (
                    <button
                        key={type}
                        onClick={() => setFilterType(type)}
                        className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${filterType === type
                                ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                            }`}
                    >
                        {type === 'ALL' ? 'Todos' : type}
                    </button>
                ))}
            </div>

            {/* Documents List */}
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                {loading ? (
                    <div className="p-8 text-center text-slate-500">Cargando documentos...</div>
                ) : filteredDocs.length === 0 ? (
                    <div className="p-12 text-center text-slate-500">
                        <FileText className="h-12 w-12 mx-auto mb-4 opacity-20" />
                        <p>No hay documentos registrados.</p>
                    </div>
                ) : (
                    <div className="divide-y divide-slate-100">
                        {filteredDocs.map((doc) => (
                            <div key={doc.id} className="p-4 hover:bg-slate-50 flex items-center justify-between transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${doc.type === 'DTE' ? 'bg-blue-100 text-blue-600' :
                                            doc.type === 'INVOICE' ? 'bg-green-100 text-green-600' :
                                                'bg-slate-100 text-slate-600'
                                        }`}>
                                        <FileText className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <h3 className="font-medium text-slate-900">{doc.title}</h3>
                                        <div className="flex items-center gap-2 text-xs text-slate-500">
                                            <span>{new Date(doc.date).toLocaleDateString()}</span>
                                            <span>•</span>
                                            <span>{doc.type}</span>
                                            <span>•</span>
                                            <span className={`px-1.5 py-0.5 rounded-full ${doc.status === 'VALID' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
                                                }`}>
                                                {doc.status}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <a
                                        href={doc.url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="p-2 text-slate-400 hover:text-emerald-600 transition-colors"
                                        title="Ver documento"
                                    >
                                        <FileText className="h-4 w-4" />
                                    </a>
                                    <button
                                        onClick={() => handleDelete(doc.id)}
                                        className="p-2 text-slate-400 hover:text-red-600 transition-colors"
                                        title="Eliminar"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
