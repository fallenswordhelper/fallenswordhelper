import getElementById from '../../common/getElementById';
import isUndefined from '../../common/isUndefined';
import setInnerHtml from '../../dom/setInnerHtml';

let bufferProgress = null;

export function getBufferProgress() {
  bufferProgress = getElementById('bufferProgress');
}

export function updateProgress(html, className) {
  setInnerHtml(html, bufferProgress);
  if (!isUndefined(className)) {
    bufferProgress.className = `buffProg ${className}`;
  }
}
