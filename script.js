const year = document.getElementById('year');
if (year) {
  year.textContent = new Date().getFullYear();
}

const uploadInput = document.getElementById('uploadInput');
const uploadPreview = document.getElementById('uploadPreview');
const reportForm = document.getElementById('reportForm');

if (uploadInput && uploadPreview) {
  uploadInput.addEventListener('change', (event) => {
    const files = Array.from(event.target.files || []);
    uploadPreview.innerHTML = '';

    files.forEach((file) => {
      const previewItem = document.createElement('div');
      previewItem.className = 'preview-item';

      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const img = document.createElement('img');
          img.src = e.target.result;
          img.alt = file.name;
          previewItem.appendChild(img);
        };
        reader.readAsDataURL(file);
      } else {
        previewItem.textContent = file.name;
      }

      uploadPreview.appendChild(previewItem);
    });
  });
}

if (reportForm) {
  reportForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const button = reportForm.querySelector('button');
    if (button) {
      button.textContent = 'Report Submitted';
      button.disabled = true;
    }

    const successMessage = document.createElement('p');
    successMessage.style.color = '#2bd18b';
    successMessage.style.marginTop = '8px';
    successMessage.textContent = 'Your report has been securely submitted. A case ID will be shared shortly.';
    reportForm.appendChild(successMessage);
  });
}
