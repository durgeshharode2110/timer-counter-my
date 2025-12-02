import {Component} from 'react'

import './index.css'

const initialState = {
  currentMinuteTimer: 25,
  displayTimer: '25:00',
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
    this.setState(prevState => ({isRunningTimer: !prevState.isRunningTimer}))
  }

  decrementTimer = () => {
    const {isRunningTimer} = this.state
    if (!isRunningTimer) {
      this.setState(prevState => ({
        currentTimer: prevState.currentTimer - 1,
        displayTimer: `${
          parseInt(prevState.displayTimer.split(':')[0]) - 1
        }:00`,
      }))
    }
  }

  incrementTimer = () => {
    const {isRunningTimer} = this.state
    if (!isRunningTimer) {
      this.setState(prevState => ({
        currentTimer: prevState.currentTimer + 1,
        displayTimer: `${
          parseInt(prevState.displayTimer.split(':')[0]) + 1
        }:00`,
      }))
    }
  }

  resetTimer = () => {
    this.clearTimerInterval()
    this.setState(initialState)
  }

  tick = () => {
    const {displayTimer} = this.state
    let minuteCount = parseInt(displayTimer.split(':')[0])
    let secondsCount = parseInt(displayTimer.split(':')[1])
    if (secondsCount < 60 && secondsCount > 0) {
      secondsCount -= 1
      if (secondsCount < 10) {
        secondsCount = `0${secondsCount}`
      }
    } else {
      secondsCount = 59
    }

    if (secondsCount <= 0) {
      minuteCount -= 1
      if (minuteCount < 10) {
        minuteCount = `${minuteCount}`
      }
    }

    this.setState({displayTimer: `${minuteCount}:${secondsCount}`})
  }

  render() {
    const {currentMinuteTimer, isRunningTimer, displayTimer} = this.state
    return (
      <div className="digital-meter-bg">
        <h1 className="Digi-meter-heading">Digital Timer</h1>
        <div className="digital-meter-container">
          <div className="digital-meter-display-section">
            <div className="digital-show-section">
              <div>
                <h1 className="timer">{displayTimer}</h1>
                <p className="pause-play-text">
                  {`${isRunningTimer ? 'running' : 'Paused'}`}
                </p>
              </div>
            </div>
          </div>
          <div className="digital-meter-function-section">
            <div className="btn-container">
              <div className="btn-section">
                <button
                  type="button"
                  className="btn"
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
                    {`${isRunningTimer ? 'Pause' : 'Start'}`}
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
            <p className="timer-desc">Set Timer limit</p>
            <div className="timer-set-container">
              <button
                className="increment-decrement-btn"
                type="button"
                onClick={this.decrementTimer}
              >
                -
              </button>
              <div className="timer-bg">
                <p className="timer-text">{`${currentMinuteTimer}`}</p>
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
