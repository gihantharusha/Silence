import React from 'react'

const Alert = ({alert, type}) => {
  return (
    <div className={(type === 0 ? "negative-alert" : "positive-alert") + " alert"}  >
        {alert}
    </div>
  )
}

export default Alert