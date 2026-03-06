import React from 'react'

type Props = {}

const WorkArea = (props: Props) => {
  return (
    <>  <div className="flex-grow-1 d-flex justify-content-center align-items-center bg-light p-2">
          <div
            className="position-relative w-100"
            style={{
              maxWidth: 800,
              aspectRatio: "16/10",
              border: "2px solid #ddd",
               margin: "0 auto",
            }}
          >
            <img
              src="https://picsum.photos/800/500"
              className="img-fluid w-100 h-100"
              style={{ objectFit: "cover" }}
            />
            <div className="position-absolute top-50 start-50 translate-middle text-white fs-5">
              type here
            </div>
          </div>
        </div></>
  )
}

export default WorkArea