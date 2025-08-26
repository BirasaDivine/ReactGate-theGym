// Create a custom React hook that fetches a list of users from a public api 
// (e.g., `https://jsonplaceholder.typicode.com/users`) and returns:

import { useState } from "react"
import { useEffect } from "react"

// - the fetched user data,
// - a loading state, and
// - an error state.

// When displaying the data,

function useFetch() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(()=> {
    setLoading(true)
    fetch(`https://jsonplaceholder.typicode.com/users`)
    .then(res=>res.json())
    .then(data=>{
      setData(data)
      setLoading(false)
    }
    )
  }
  ,[])

  return {data, loading}
  
}

// 00- Display "Loading..." while the data is still being fetched.,
// - Display an error message if the fetch request fails.
function App() {
  const {data, loading} = useFetch()

  return (
    <>
        <div>{data && data.map(data =>
          { return(
            <div key={data.id}>{data.name}</div>
          )}
        )}</div>

        {loading && <div>Loading</div>}
    </>
  )
}

export default App
