import "./style.css"

const canvas = document.getElementById("canvas1")
const ctx = canvas.getContext("2d")

canvas.width = 800
canvas.height = 400

let image1 = new Image()
image1.src = "allpaper.PNG"
image1.onload = function () {
  ctx.drawImage(image1, 0, 0, canvas.width, canvas.height)
  const scannedImage = ctx.getImageData(0, 0, canvas.width, canvas.height)
  const scannedData = scannedImage.data

  for (let i = 0; i < scannedData.length; i += 4) {
    const red = scannedData[i]
    const green = scannedData[i + 1]
    const blue = scannedData[i + 2]
    const total = red + green + blue
    const average = total / 3

    scannedData[i] = average
    scannedData[i + 1] = average
    scannedData[i + 2] = average
  }
  ctx.putImageData(scannedImage, 0, 0)
}
