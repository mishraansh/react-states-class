import { useState } from "react"
export default function LikeButton() {
  const [isLiked, setIsLiked] = useState(false)

  const toggleLike = () => {
    setIsLiked(!isLiked)
  }

  return (
    <>
      <h1>I love you 2</h1>
      <p onClick={toggleLike} style={{ cursor: "pointer", fontSize: "2rem" }}>
        {isLiked ? (
          <i className="fa-solid fa-heart" style={{ color: "red" }}></i>
        ) : (
          <i className="fa-regular fa-heart"></i>
        )}
      </p>
    </>
  )
}
