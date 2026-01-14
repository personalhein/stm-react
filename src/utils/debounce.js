export function debounce(fn, delay) {
    let timer;
    return (value) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(value), delay);
    };
  }  