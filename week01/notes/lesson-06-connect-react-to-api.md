# Lesson 6 - Connect React to ASP.NET Core API

## What I learned

React can request data from the backend using fetch.

ASP.NET Core Web API returns JSON data.

CORS is needed when frontend and backend run on different ports.

## Flow

1. React loads the page.
2. useEffect runs.
3. fetch calls the API.
4. API returns products as JSON.
5. React saves the products in state.
6. React displays the products using ProductCard.

## Mini Quiz

1. What does fetch do?

Answer: fetch sends an HTTP request to an API.

2. Why do we need CORS?

Answer: CORS allows the frontend to call a backend from a different origin or port.

3. What React hook runs code when the page loads?

Answer: useEffect.

4. Where is product data stored after fetch gets it?

Answer: React state.

5. What data format does the API return?

Answer: JSON