
export function qs(sel, root = document) {
  return root.querySelector(sel);
}


export function qsa(sel, root = document) {
  return Array.from(root.querySelectorAll(sel));
}


export function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === 'class') node.className = v;
    else if (k === 'dataset') Object.assign(node.dataset, v);
    else if (k.startsWith('on') && typeof v === 'function') {
      node.addEventListener(k.slice(2), v);
    } else if (v !== false && v != null) {
      node.setAttribute(k, v);
    }
  });
  children.flat().forEach((child) => {
    if (child == null) return;
    node.append(typeof child === 'string' ? document.createTextNode(child) : child);
  });
  return node;
}
