document.addEventListener('DOMContentLoaded', function() {
    // ===== DOWNLOAD (clique no badge "Baixar") =====
    const downloadBadges = document.querySelectorAll('.download-badge');

    downloadBadges.forEach(badge => {
        badge.addEventListener('click', function(e) {
            e.stopPropagation();
            const card = this.closest('.document-card');
            if (!card) return;

            const pdfName = card.dataset.pdf;
            if (!pdfName) return;

            const pdfPath = `data/${pdfName}`;

            // Mostra modal de carregamento
            Swal.fire({
                title: 'Baixando...',
                allowOutsideClick: false,
                didOpen: () => {
                    Swal.showLoading();
                }
            });

            // Inicia o download via link
            const link = document.createElement('a');
            link.href = pdfPath;
            link.download = pdfName;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            // Após 1 segundo, fecha o loading e exibe toast de sucesso
            setTimeout(() => {
                Swal.close();
                Swal.fire({
                    icon: 'success',
                    title: 'Download concluído!',
                    toast: true,
                    position: 'top-end',
                    showConfirmButton: false,
                    timer: 2500,
                    timerProgressBar: true
                });
            }, 1000);
        });
    });

    // ===== VISUALIZAR (clique no badge "Visualizar") =====
    const viewBadges = document.querySelectorAll('.view-badge');

    viewBadges.forEach(badge => {
        badge.addEventListener('click', function(e) {
            e.stopPropagation();
            const card = this.closest('.document-card');
            if (!card) return;

            const pdfName = card.dataset.pdf;
            if (!pdfName) return;

            const pdfPath = `data/${pdfName}`;

            // Abre o PDF em nova aba
            window.open(pdfPath, '_blank');
        });
    });
});g