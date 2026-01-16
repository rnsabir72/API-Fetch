const detailsDiv = document.getElementById("details");
const userId = localStorage.getItem("selectedUserId");

if (!userId) {
  detailsDiv.innerHTML = "No user selected!";
} else {
  fetch(`https://dummyjson.com/users/${userId}`)
    .then(res => res.json())
    .then(user => {

      detailsDiv.innerHTML = `
        <p><strong>ID:</strong> ${user.id}</p>
        <p><strong>Name:</strong> ${user.firstName} ${user.lastName}</p>
        <p><strong>Age:</strong> ${user.age}</p>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Phone:</strong> ${user.phone}</p>
        <p><strong>Gender:</strong> ${user.gender}</p>
        <p><strong>City:</strong> ${user.address?.city || "N/A"}</p>

        <!-- LOCAL IMAGE -->
        <img 
          src="images/${user.id}.jpeg"
          width="150"
          alt="User Image"
          onerror="this.src='images/default.jpeg'"
        >

        <br><br>
        <button onclick="goBack()">Back to Users List</button>
      `;
    })
    .catch(() => {
      detailsDiv.innerHTML = "Failed to load user data!";
    });
}

function goBack() {
  window.location.href = "index.html";
}
