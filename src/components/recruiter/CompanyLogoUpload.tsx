import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Loader2, X } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useToast } from '@/hooks/use-toast';

interface CompanyLogoUploadProps {
  currentLogoUrl: string | null | undefined;
  companyId: string;
  onUploadSuccess: (url: string) => void;
}

export function CompanyLogoUpload({ currentLogoUrl, companyId, onUploadSuccess }: CompanyLogoUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast({ 
        title: 'Invalid file type', 
        description: 'Please select an image file (JPG, PNG, etc.)', 
        variant: 'destructive' 
      });
      return;
    }

    // Validate file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      toast({ 
        title: 'File too large', 
        description: 'Please select an image under 2MB', 
        variant: 'destructive' 
      });
      return;
    }

    // Show preview
    const reader = new FileReader();
    reader.onload = (event) => {
      setPreviewUrl(event.target?.result as string);
    };
    reader.readAsDataURL(file);

    // Upload to Supabase Storage
    setUploading(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${companyId}-${Date.now()}.${fileExt}`;
      const filePath = `company-logos/${fileName}`;

      // Upload file to logos bucket
      const { error: uploadError } = await supabase.storage
        .from('logos')
        .upload(filePath, file, { upsert: true });

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('logos')
        .getPublicUrl(filePath);

      // Update company record
      const { error: updateError } = await supabase
        .from('companies')
        .update({ logo_url: publicUrl })
        .eq('id', companyId);

      if (updateError) throw updateError;

      onUploadSuccess(publicUrl);
      toast({ title: 'Success', description: 'Company logo updated successfully' });
    } catch (error: any) {
      console.error('Logo upload error:', error);
      toast({ 
        title: 'Upload failed', 
        description: error.message || 'Failed to upload logo', 
        variant: 'destructive' 
      });
      setPreviewUrl(null);
    } finally {
      setUploading(false);
    }
  };

  const handleRemoveLogo = async () => {
    setUploading(true);
    try {
      const { error } = await supabase
        .from('companies')
        .update({ logo_url: null })
        .eq('id', companyId);

      if (error) throw error;

      setPreviewUrl(null);
      onUploadSuccess('');
      toast({ title: 'Success', description: 'Company logo removed' });
    } catch {
      toast({
        title: 'Error', 
        description: 'Failed to remove logo', 
        variant: 'destructive' 
      });
    } finally {
      setUploading(false);
    }
  };

  const displayUrl = previewUrl || currentLogoUrl;

  return (
    <div className="relative">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />
      
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => fileInputRef.current?.click()}
        disabled={uploading}
        className="relative w-16 h-16 bg-white/10 rounded-xl flex items-center justify-center overflow-hidden group cursor-pointer border-2 border-dashed border-white/30 hover:border-white/50 transition-colors"
      >
        <AnimatePresence mode="wait">
          {uploading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Loader2 className="w-6 h-6 text-white animate-spin" />
            </motion.div>
          ) : displayUrl ? (
            <motion.img
              key="image"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              src={displayUrl}
              alt="Company logo"
              className="w-full h-full object-cover rounded-xl"
            />
          ) : (
            <motion.div
              key="placeholder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center"
            >
              <Camera className="w-5 h-5 text-white/70" />
              <span className="text-[8px] text-white/50 mt-0.5">Add Logo</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Overlay on hover */}
        {displayUrl && !uploading && (
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-xl">
            <Camera className="w-5 h-5 text-white" />
          </div>
        )}
      </motion.button>

      {/* Remove button */}
      {displayUrl && !uploading && (
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={(e) => {
            e.stopPropagation();
            handleRemoveLogo();
          }}
          className="absolute -top-1 -right-1 w-5 h-5 bg-destructive rounded-full flex items-center justify-center shadow-lg"
        >
          <X className="w-3 h-3 text-white" />
        </motion.button>
      )}
    </div>
  );
}
