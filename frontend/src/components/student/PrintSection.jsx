import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import Navbar from '../../components/common/Navbar';
import { FiUpload, FiFile, FiTrash2, FiEdit, FiPrinter, FiCheck } from 'react-icons/fi';
import { useDropzone } from 'react-dropzone';
import toast from 'react-hot-toast';

const PrintSection = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [files, setFiles] = useState([]);
  const [printSettings, setPrintSettings] = useState({
    quantity: 1,
    colorMode: 'bw',
    printMethod: 'normal',
    pageRange: 'all'
  });

  // File upload handler
  const onDrop = (acceptedFiles) => {
    const newFiles = acceptedFiles.map(file => ({
      id: Date.now() + Math.random(),
      name: file.name,
      size: file.size,
      type: file.type,
      file: file,
      preview: URL.createObjectURL(file)
    }));
    setFiles([...files, ...newFiles]);
    toast.success(`${acceptedFiles.length} file(s) uploaded`);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'image/*': ['.png', '.jpg', '.jpeg'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    },
    maxSize: 10485760 // 10MB
  });

  const removeFile = (id) => {
    setFiles(files.filter(file => file.id !== id));
    toast.success('File removed');
  };

  const handlePrintBook = () => {
    if (files.length === 0) {
      toast.error('Please upload at least one file');
      return;
    }
    const printRate = printSettings.colorMode === 'color' ? 5 : 2;
    const finishingFee = { normal: 0, binding: 30, spiral: 40, book: 60 }[printSettings.printMethod];
    const price = files.length * printSettings.quantity * printRate + finishingFee;
    addToCart({
      id: `print-${Date.now()}`,
      type: 'print',
      name: `Print order (${files.length} file${files.length > 1 ? 's' : ''})`,
      price,
      quantity: 1,
      files: files.map((file) => ({ name: file.name, type: file.type })),
      specifications: { ...printSettings, fileName: files.map((file) => file.name).join(', ') }
    });
    navigate('/cart');
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="pt-24 px-4 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold gradient-text">Print Services</h1>
              <p className="text-gray-400 mt-1">Upload documents and customize your print order</p>
            </div>
            <div className="flex items-center space-x-2 text-gray-400">
              <FiPrinter className="text-xl" />
              <span>Upload & Print</span>
            </div>
          </div>

          {/* File Upload Area */}
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all
              ${isDragActive ? 'border-purple-500 bg-purple-500/10' : 'border-white/20 hover:border-purple-400'}`}
          >
            <input {...getInputProps()} />
            <FiUpload className="text-5xl text-gray-400 mx-auto mb-4" />
            <p className="text-gray-300">
              {isDragActive ? 'Drop your files here' : 'Drag & drop files here, or click to select'}
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Supports: PDF, DOC, DOCX, PNG, JPG (Max 10MB)
            </p>
          </div>

          {/* Uploaded Files */}
          {files.length > 0 && (
            <div className="mt-8">
              <h3 className="text-lg font-semibold text-white mb-4">Uploaded Files ({files.length})</h3>
              <div className="space-y-3">
                {files.map((file) => (
                  <motion.div
                    key={file.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="glass-card-dark p-4 flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-4">
                      <FiFile className="text-2xl text-purple-400" />
                      <div>
                        <p className="text-white font-medium">{file.name}</p>
                        <p className="text-sm text-gray-400">
                          {(file.size / 1024).toFixed(2)} KB
                        </p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-all">
                        <FiEdit />
                      </button>
                      <button
                        onClick={() => removeFile(file.id)}
                        className="p-2 hover:bg-red-500/20 rounded-lg text-red-400 hover:text-red-300 transition-all"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Print Settings */}
          {files.length > 0 && (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Quantity</label>
                <input
                  type="number"
                  value={printSettings.quantity}
                  onChange={(e) => setPrintSettings({ ...printSettings, quantity: parseInt(e.target.value) || 1 })}
                  min="1"
                  className="input-glass"
                />
              </div>
              
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Color Mode</label>
                <select
                  value={printSettings.colorMode}
                  onChange={(e) => setPrintSettings({ ...printSettings, colorMode: e.target.value })}
                  className="input-glass"
                >
                  <option value="bw">Black & White</option>
                  <option value="color">Color</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Print Method</label>
                <select
                  value={printSettings.printMethod}
                  onChange={(e) => setPrintSettings({ ...printSettings, printMethod: e.target.value })}
                  className="input-glass"
                >
                  <option value="normal">Normal</option>
                  <option value="binding">Binding</option>
                  <option value="spiral">Spiral</option>
                  <option value="book">Book</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Page Range</label>
                <input
                  type="text"
                  value={printSettings.pageRange}
                  onChange={(e) => setPrintSettings({ ...printSettings, pageRange: e.target.value })}
                  className="input-glass"
                  placeholder="e.g., 1-10 or all"
                />
              </div>
            </div>
          )}

          {/* Book Order Button */}
          {files.length > 0 && (
            <div className="mt-8">
              <button onClick={handlePrintBook} className="btn-primary w-full text-lg py-4">
                <FiCheck className="inline mr-2" />
                Book My Order
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default PrintSection;
