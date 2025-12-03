import {Component} from 'react'
import './index.css'

const initialState = {
  currentMinuteTimer: 25,
  timeInSeconds: 25 * 60,
  isRunningTimer: false,
}

class DigitalTimer extends Component {
  state = initialState

  componentWillUnmount() {
    this.clearTimerInterval()
  }

  clearTimerInterval = () => clearInterval(this.intervalId)

  onStartPauseTimer = () => {
    const {isRunningTimer} = this.state
    if (isRunningTimer) {
      this.clearTimerInterval()
    } else {
      this.intervalId = setInterval(this.tick, 1000)
    }
    this.setState(prev => ({isRunningTimer: !prev.isRunningTimer}))
  }

  decrementTimer = () => {
    const {currentMinuteTimer, isRunningTimer} = this.state
    if (!isRunningTimer && currentMinuteTimer > 1) {
      this.setState(prev => ({
        currentMinuteTimer: prev.currentMinuteTimer - 1,
        timeInSeconds: (prev.currentMinuteTimer - 1) * 60,
      }))
    }
  }

  incrementTimer = () => {
    const {isRunningTimer, currentMinuteTimer} = this.state
    if (!isRunningTimer) {
      this.setState(prev => ({
        currentMinuteTimer: prev.currentMinuteTimer + 1,
        timeInSeconds: (prev.currentMinuteTimer + 1) * 60,
      }))
    }
  }

  resetTimer = () => {
    this.clearTimerInterval()
    this.setState(initialState)
  }

  tick = () => {
    const {timeInSeconds} = this.state
    if (timeInSeconds > 0) {
      this.setState(prev => ({
        timeInSeconds: prev.timeInSeconds - 1,
      }))
    } else {
      this.clearTimerInterval()
      this.setState({isRunningTimer: false})
    }
  }

  formattedTime = () => {
    const {timeInSeconds} = this.state
    const minutes = Math.floor(timeInSeconds / 60)
    const seconds = timeInSeconds % 60

    const minStr = minutes < 10 ? `0${minutes}` : minutes
    const secStr = seconds < 10 ? `0${seconds}` : seconds

    return `${minStr}:${secStr}`
  }

  render() {
    const {currentMinuteTimer, isRunningTimer} = this.state
    const displayTimer = this.formattedTime()

    return (
      <div className="digital-meter-bg">
        <h1 className="Digi-meter-heading">Digital Timer</h1>
        <div className="digital-meter-container">
          <div className="digital-meter-display-section">
            <div className="digital-show-section">
              <div>
                <h1 className="timer">{displayTimer}</h1>
                <p className="pause-play-text">
                  {isRunningTimer ? 'Running' : 'Paused'}
                </p>
              </div>
            </div>
          </div>

          <div className="digital-meter-function-section">
            <div className="btn-container">
              <div className="btn-section">
                <button
                  className="btn"
                  type="button"
                  onClick={this.onStartPauseTimer}
                >
                  <img
                    src={
                      isRunningTimer
                        ? 'https://assets.ccbp.in/frontend/react-js/pause-icon-img.png'
                        : 'https://assets.ccbp.in/frontend/react-js/play-icon-img.png'
                    }
                    className="btn-logo"
                    alt={isRunningTimer ? 'pause icon' : 'play icon'}
                  />
                  <p className="btn-text">
                    {isRunningTimer ? 'Pause' : 'Start'}
                  </p>
                </button>
              </div>

              <div className="btn-section">
                <button type="button" className="btn" onClick={this.resetTimer}>
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/reset-icon-img.png"
                    className="btn-logo"
                    alt="reset icon"
                  />
                  <p className="btn-text">Refresh</p>
                </button>
              </div>
            </div>

            <p className="timer-desc">Set Timer Limit</p>
            <div className="timer-set-container">
              <button
                className="increment-decrement-btn"
                type="button"
                onClick={this.decrementTimer}
              >
                -
              </button>

              <div className="timer-bg">
                <p className="timer-text">{currentMinuteTimer}</p>
              </div>

              <button
                className="increment-decrement-btn"
                type="button"
                onClick={this.incrementTimer}
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default DigitalTimer
