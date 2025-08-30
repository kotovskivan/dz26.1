console.log('#9. JavaScript homework example file');

function handleButtonClick(buttonId, message) {
  var btn = document.getElementById(buttonId);
  if (btn) {
    btn.addEventListener('click', function () {
      console.log(message);
    });
  }
}

function trackMousePosition() {
  document.addEventListener('mousemove', function (e) {
    console.log('Mouse X: ' + e.clientX + ', Mouse Y: ' + e.clientY);
  });
}

function setupEventDelegation(selector) {
  var list = document.querySelector(selector);
  if (list) {
    list.addEventListener('click', function (e) {
      if (e.target && e.target.tagName.toLowerCase() === 'li') {
        console.log('Item clicked: ' + e.target.textContent.replace(/^\s+|\s+$/g, ''));
      }
    });
  }
}

if (typeof window !== 'undefined') {
  window.handleButtonClick = handleButtonClick;
  window.trackMousePosition = trackMousePosition;
  window.setupEventDelegation = setupEventDelegation;
}
