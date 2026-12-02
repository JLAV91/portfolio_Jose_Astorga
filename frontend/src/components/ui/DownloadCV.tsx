type DownloadCVProps = {
    label?: string;
    compact?: boolean;
};

// En iOS y Android no se ofrece la descarga del CV.
export function DownloadCV(_props: DownloadCVProps) {
    return null;
}
