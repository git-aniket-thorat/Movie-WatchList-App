
const BASE_URL = "http://localhost:5001";


export async function loginUser(credentials) {
  const res = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" }, 
    credentials: "include",
    body: JSON.stringify(credentials),
  });

  if (!res.ok) throw new Error("Login failed");
  return res.json();
}

export async function signupUser(data) {
  const res = await fetch(`${BASE_URL}/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Signup failed");
  return res.json();
}



export async function getMovies() {
  const res = await fetch(`${BASE_URL}/movies`, {
    credentials: "include",
  });

  if (!res.ok) throw new Error("Failed to fetch movies");
  return res.json();
}

export async function addMovieApi(title) {
  const res = await fetch(`${BASE_URL}/movies`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({ title }),
  });
  console.log("movie added")
  if (!res.ok) throw new Error("Failed to add movie");
  return res.json();
}

export async function toggleMovieApi(id) {
  const res = await fetch(`${BASE_URL}/movies/${id}`, {
    method: "PUT",
    credentials: "include",
  });

  if (!res.ok) throw new Error("Failed to update movie");
  return res.json();
}

export async function deleteMovieApi(id) {
  const res = await fetch(`${BASE_URL}/movies/${id}`, {
    method: "DELETE",
    credentials: "include",
  });

  if (!res.ok) throw new Error("Failed to delete movie");
  return res.json();
}