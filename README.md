# Redux Toolkit Basics

Redux Toolkit (RTK) is the official, recommended way to use Redux. It simplifies setup, reduces boilerplate, and provides sensible defaults for state management.

---

## Core Concepts

### Store
- The **store** is the centralized container where all application state is kept and managed.
- It combines all slices, reducers, and middleware into one unified state tree.

---

### Slice
A **slice** is a section of the store dedicated to a particular feature or domain.  
Each slice contains:
- **name** → Identifier for the slice.  
- **initialState** → Default values for that slice.  
- **reducers** → Functions that define how the state can be updated.  
- **actions** → Auto-generated based on the reducers.  

---

### Actions
- **Actions** are plain objects that describe an intention to change the state.  
- They are dispatched to the store and interpreted by reducers to produce the new state.  
- In Redux Toolkit, actions are automatically created when defining reducers in a slice.  

---

### Hooks
Redux integrates with React through hooks that allow interaction with the store:
- **useSelector()** → Reads or subscribes to data from the store.  
- **useDispatch()** → Dispatches actions to update the store.  

---

## RTK Query (for API Data)

RTK Query is an optional addon to Redux Toolkit that simplifies data fetching and caching.  
It is mainly used for handling **server state** (data that comes from an external API).

Key features of RTK Query:
- **Data fetching** → Simplifies calling APIs without writing repetitive logic.  
- **Caching** → Automatically stores responses and reuses them when possible.  
- **Automatic updates** → Keeps data in sync when performing mutations like create, update, or delete.  
- **Loading and error states** → Provides built-in status tracking (loading, success, error).  
- **Integration with Redux store** → API endpoints are registered alongside slices, so all data lives in one unified store.  

---

## Project Setup & Folder Structure

A common project structure when using Redux Toolkit and RTK Query includes:

- **app folder** → Contains the store configuration.  
- **store file** → Defines and exports the root store, combining reducers and services.  
- **features folder** → Holds feature-specific slices for local state management.  
- **services folder** → Contains API definitions using RTK Query.  
- **feature/service subfolders** → Each dedicated to a single slice or API.  

---

## Setup Steps

1. Create an `app` folder to contain your store logic.  
2. Inside the `app` folder, create a `store` file that registers reducers and API services.  
3. Wrap your application with a provider component so the store is accessible globally.  
4. Use a `features` folder to organize slices for local state management.  
5. Use a `services` folder to define API queries and mutations through RTK Query.  
6. Create dedicated subfolders within `features` and `services` for each slice or API.  
7. Export the state logic and API services so they can be integrated into the store.  

---

✅ With this structure, your application gains both predictable **local state management** and efficient **server state management** through Redux Toolkit and RTK Query.
