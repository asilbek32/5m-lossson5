const http = new XMLHttpRequest();
http.addEventListener("readystatechange", () => {
  console.log(http);
  if (http.readyState === 4) {
    console.log(JSON.parse(http.response));
  }
});

http.open("GET", "https://jsonplaceholder.typicode.com/users");
http.send();
