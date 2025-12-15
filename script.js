document.addEventListener('DOMContentLoaded', () => {
    const downloadButton = document.getElementById('download-button');
    const tiktokLinkInput = document.getElementById('tiktok-link');
    const resultArea = document.getElementById('result-area');

    downloadButton.addEventListener('click', async () => {
        const url = tiktokLinkInput.value.trim();

        if (!url) {
            alert('Mohon tempelkan tautan video TikTok terlebih dahulu.');
            return;
        }

        // Tampilkan pesan loading
        resultArea.innerHTML = 'Memproses video Anda... Mohon tunggu.';
        resultArea.style.display = 'block';

        // --- BAGIAN PENTING: PANGGILAN KE API BACKEND ANDA ---
        try {
            // Ganti '/api/download' dengan endpoint server backend Anda
            const response = await fetch('/api/download', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ tiktok_url: url }),
            });

            const data = await response.json();

            if (response.ok && data.success) {
                // Tampilkan tautan unduhan
                resultArea.innerHTML = `
                    <h3>✅ Video Siap!</h3>
                    <p>Klik tombol di bawah untuk mengunduh video Tanpa Tanda Air (No Watermark).</p>
                    <a href="${data.download_link}" class="download-link" download>
                        Unduh Video HD
                    </a>
                `;
            } else {
                // Tangani error dari server
                resultArea.innerHTML = `<h3 style="color: red;">❌ Gagal Unduh</h3><p>${data.message || 'Tautan tidak valid atau terjadi kesalahan server.'}</p>`;
            }

        } catch (error) {
            console.error('Error saat melakukan fetch:', error);
            resultArea.innerHTML = `<h3 style="color: red;">❌ Terjadi Kesalahan</h3><p>Tidak dapat terhubung ke layanan ORION.</p>`;
        }
    });
});
