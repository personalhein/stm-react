export function fakeApi(data) {
    return new Promise(resolve => {
      setTimeout(() => resolve(data), 500);
    });
  }  