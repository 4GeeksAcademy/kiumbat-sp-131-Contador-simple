import React from "react";

class TaskTimerApp extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      seconds: 0
    };
    this.interval = null;
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState(prevState => ({
        seconds: prevState.seconds + 1
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  handleReset = () => {
    this.setState({ seconds: 0 });
  };

  formatTime = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    
    return [
      Math.floor(hours / 10),
      hours % 10,
      Math.floor(minutes / 10),
      minutes % 10,
      Math.floor(seconds / 10),
      seconds % 10
    ];
  };

  render() {
    const digits = this.formatTime(this.state.seconds);

    return (
      <div style={styles.container}>
        <div style={styles.timerDisplay}>
          <div style={styles.iconBox}>
            <svg width="40" height="40" viewBox="0 0 40 40" fill="white">
              <circle cx="20" cy="20" r="18" stroke="white" strokeWidth="3" fill="none"/>
              <line x1="20" y1="20" x2="20" y2="8" stroke="white" strokeWidth="3"/>
              <line x1="20" y1="20" x2="28" y2="20" stroke="white" strokeWidth="3"/>
            </svg>
          </div>
          {digits.map((digit, index) => (
            <div key={index} style={styles.digitBox}>
              <span style={styles.digit}>{digit}</span>
            </div>
          ))}
        </div>
        <button onClick={this.handleReset} style={styles.resetButton}>
          Reset
        </button>
      </div>
    );
  }
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '20px',
    backgroundColor: '#f5f5f5',
    minHeight: '100vh'
  },
  timerDisplay: {
    display: 'flex',
    gap: '10px',
    backgroundColor: '#000',
    padding: '30px',
    borderRadius: '10px'
  },
  iconBox: {
    backgroundColor: '#000',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: '80px'
  },
  digitBox: {
    backgroundColor: '#1a1a1a',
    minWidth: '60px',
    height: '80px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '5px'
  },
  digit: {
    color: 'white',
    fontSize: '48px',
    fontWeight: 'bold',
    fontFamily: 'monospace'
  },
  resetButton: {
    marginTop: '20px',
    padding: '10px 30px',
    fontSize: '16px',
    cursor: 'pointer',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '5px'
  }
};

export default TaskTimerApp;