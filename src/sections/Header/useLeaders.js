import { useEffect, useState } from 'react'
import { getLeaders } from '../../api/leadersApi'

export default function useLeaders() {
  const [leaders, setLeaders] = useState([])

  useEffect(() => {
    let isMounted = true
    getLeaders()
      .then((data) => {
        if (isMounted) setLeaders(data)
      })
      .catch(() => {
        if (isMounted) setLeaders([])
      })
    return () => {
      isMounted = false
    }
  }, [])

  return leaders
}
