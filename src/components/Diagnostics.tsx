import { useEffect, useState } from 'react'

export const Diagnostics = () => {
  const [info, setInfo] = useState<string>('')

  useEffect(() => {
    const diagnosticInfo = {
      url: window.location.href,
      basePath: import.meta.env.BASE_URL,
      isDev: import.meta.env.DEV,
      isProd: import.meta.env.PROD,
      nodeEnv: import.meta.env.MODE,
      timestamp: new Date().toISOString(),
    }

    setInfo(JSON.stringify(diagnosticInfo, null, 2))
    console.log('EditApp Diagnostics:', diagnosticInfo)
  }, [])

  return (
    <div className="p-lg">
      <h2 className="text-lg font-bold mb-md">Diagnostic Information</h2>
      <pre className="bg-gray-100 p-md rounded text-xs overflow-auto max-h-96">
        {info}
      </pre>
    </div>
  )
}
