// What the app uses for its own small settings. In this copy that is the browser's own storage, and there are no accounts.
export const now=()=>null,shelf={getItem:k=>localStorage.getItem(k),setItem:(k,v)=>localStorage.setItem(k,v),removeItem:k=>localStorage.removeItem(k)};
// For ten minutes after an update a browser can hold the older page with these newer files. It fetches the page again, once.
try{if(!document.getElementById('dwheel')&&!sessionStorage.getItem('sag-fresh')){sessionStorage.setItem('sag-fresh','1');location.reload()}}catch{}
