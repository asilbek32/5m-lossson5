let cards = document.querySelector("#cards");

function getDate() {
  const http = new XMLHttpRequest();

  return new Promise((res, rej) => {
    http.addEventListener("readystatechange", () => {
      if (http.readyState === 4 && http.status===200) {
        res(JSON.parse(http.response));
      }else if(http.readyState===4){
        rej("opps nimadir hto")
      }
    });

    http.open("GET", "https://jsonplaceholder.typicode.com/users");
    http.send();
  });
}

getDate()
  .then((data) => addUi(data))
  .catch((error) => console.log("oops nimadir hato"));

function addUi(data) {
  data.forEach((element) => {
    let div = document.createElement("div");
    div.classList.add("border-1", "border-b-solid", "border-[#000]", "p-[10px]", "rounded-[5px]");

    div.innerHTML = `
    <p>Id: ${element.id}</p>
    <p>name: ${element.name}</p>
    <p>Email: ${element.email}</p>
    `;
    cards.append(div)
  });

}
