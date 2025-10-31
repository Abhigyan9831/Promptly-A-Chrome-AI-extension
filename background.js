// background.js
chrome.action.onClicked.addListener(() => {
  // Opens your existing popup.html as a full Chrome tab
  chrome.tabs.create({ url: chrome.runtime.getURL("start.html") });
});