"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Download, FileText, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./Button";
import { scaleIn } from "@/lib/animations";
import { siteConfig } from "@/lib/data";

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({ open, onClose }: CvModalProps) {
  const [fileExists, setFileExists] = useState(true);
  const [isChecking, setIsChecking] = useState(false);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    
    if (open) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
      
      // Check if file exists when modal opens
      setIsChecking(true);
      console.log("Checking for CV at path:", siteConfig.cvPath);
      
      fetch(siteConfig.cvPath, { method: 'HEAD' })
        .then(res => {
          console.log("File exists status:", res.ok, "Status code:", res.status);
          setFileExists(res.ok);
          setIsChecking(false);
        })
        .catch((error) => {
          console.error("Error checking CV file:", error);
          setFileExists(false);
          setIsChecking(false);
        });
    }
    
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const handleDownload = () => {
    if (!fileExists) {
      console.error("Cannot download: CV file does not exist");
      return;
    }
    
    try {
      console.log("Downloading from:", siteConfig.cvPath);
      const link = document.createElement("a");
      link.href = siteConfig.cvPath;
      link.download = "CV_ERTI_HOXHA.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      console.log("Download initiated successfully");
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            exit="exit"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cv-modal-title"
            className="relative w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-2xl"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-foreground"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-muted text-accent">
              <FileText className="h-6 w-6" />
            </div>

            <h2
              id="cv-modal-title"
              className="text-xl font-semibold tracking-tight text-foreground"
            >
              Download CV
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Get a copy of my resume with experience, education, and selected
              projects. 
            </p>

            {isChecking && (
              <p className="mt-2 text-sm text-blue-500">
                Checking for CV file...
              </p>
            )}

            {!isChecking && !fileExists && (
              <div className="mt-3 rounded-lg bg-red-500/10 p-3">
                <p className="text-sm text-red-500">
                  ⚠️ CV file not found at: <code className="bg-red-500/20 px-1 rounded">{siteConfig.cvPath}</code>
                </p>
                <p className="text-xs text-red-400 mt-2">
                  Please add your PDF to the <strong>public/cv/</strong> folder and ensure the filename matches your configuration.
                </p>
              </div>
            )}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button 
                onClick={handleDownload} 
                className="flex-1"
                disabled={!fileExists || isChecking}
              >
                <Download className="h-4 w-4" />
                Download PDF
              </Button>
              <Button variant="secondary" onClick={onClose} className="flex-1">
                Close
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}