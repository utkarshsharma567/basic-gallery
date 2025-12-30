import React from 'react'

const Card = (props) => {
  return (
    <div>
          <a href={props.elem.url} target="_blank">
            <img
              className="h-30  w-auto object-cover rounded-lg hover:scale-90"
              src={props.elem.download_url}
              alt=""
            />
            <h2>{props.elem.author}</h2>
          </a>
    </div>
  )
}

export default Card