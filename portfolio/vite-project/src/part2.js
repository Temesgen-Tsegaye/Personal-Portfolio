import "./style.css"

const canvas = document.getElementById("canvas1")
const ctx = canvas.getContext("2d")
canvas.width = window.innerWidth
canvas.height = window.innerHeight

const image = new Image()
image.src = "bober.png"

class Particles {
  constructor(effect, x, y, color) {
    this.effect = effect
    this.y = Math.random() * this.effect.height
    this.x = Math.random() * this.effect.width

    this.size = this.effect.gap
    this.originalX = Math.floor(x)
    this.originalY = Math.floor(y)
    this.color = color
    this.vx = 0.1
    this.vy = Math.random() * 2 - 1
    this.ease = 0.02
  }

  draw(context) {
    context.fillStyle = this.color
    ctx.fillRect(this.x, this.y, this.size, this.size)
  }
  update() {
    this.x += (this.originalX - this.x) * this.ease
    this.y += (this.originalY - this.y) * this.ease
  }
}
class Effect {
  constructor(width, height) {
    this.width = width
    this.height = height
    this.particlesArray = []
    this.image = new Image()
    this.image.src = "bober.png"
    this.centerX = this.width / 2
    this.centerY = this.height / 2
    this.x = 0
    this.y = 0
    this.gap = 3
  }
  init(context) {
    this.image.onload = () => {
      this.x = this.centerX - this.image.width / 2
      this.y = this.centerY - this.image.height / 2
      context.drawImage(this.image, this.x, this.y)
      const pixiles = context.getImageData(0, 0, this.width, this.height).data

      for (let y = 0; y < this.height; y += this.gap) {
        for (let x = 0; x < this.width; x += this.gap) {
          let index = (y * this.width + x) * 4
          const red = pixiles[index]
          const green = pixiles[index + 1]
          const blue = pixiles[index + 2]
          const alpha = pixiles[index + 3]

          if (alpha > 0) {
            const color = "rgb(" + red + "," + green + "," + blue + ")"
            this.particlesArray.push(new Particles(this, x, y, color))
          }
        }
      }
    }
  }
  draw(context) {
    this.particlesArray.forEach((particle) => particle.draw(context))
  }
  update() {
    this.particlesArray.forEach((particle) => particle.update())
  }
}

const effect = new Effect(canvas.width, canvas.height)
effect.init(ctx)
effect.draw(ctx)
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  effect.update()
  effect.draw(ctx)
  requestAnimationFrame(animate)
}

animate()
