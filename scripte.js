// Disable right-click context menu
document.addEventListener('contextmenu', function(event) {
  event.preventDefault();
});

// Disable certain keyboard shortcuts like F12, Ctrl+Shift+I, Ctrl+U, Ctrl+Shift+J
document.addEventListener('keydown', function(event) {
  // F12
  if (event.key === 'F12') {
    event.preventDefault();
  }
  // Ctrl+Shift+I or Ctrl+Shift+J
  if (event.ctrlKey && event.shiftKey && (event.key === 'I' || event.key === 'J')) {
    event.preventDefault();
  }
  // Ctrl+U (View Source)
  if (event.ctrlKey && event.key === 'U') {
    event.preventDefault();
  }
});
