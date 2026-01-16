const api = () => {
  fetch("https://dummyjson.com/users")
    .then(res => res.json())
    .then(data => {
      const usersList = data.users.map(user => {
        return `
          <li>
            ${user.firstName} ${user.lastName}
            <button onclick="viewDetails(${user.id})">View Details</button>
          </li>
        `;
      });

      document.getElementById("users").innerHTML = usersList.join("");
    })
    .catch(err => console.log("Error fetching users:", err));
};

const viewDetails = (id) => {
  localStorage.setItem("selectedUserId", id); 
  window.location.href = "user-details.html"; 
};

api();
