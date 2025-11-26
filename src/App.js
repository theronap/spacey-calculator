import React, { useState } from 'react';

export default function App() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [newNumber, setNewNumber] = useState(true);

  const handleNumber = (num) => {
    if (newNumber) {
      setDisplay(String(num));
      setNewNumber(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  const handleOperation = (op) => {
    const currentValue = parseFloat(display);
    
    if (previousValue === null) {
      setPreviousValue(currentValue);
    } else if (operation) {
      const result = calculate(previousValue, currentValue, operation);
      setDisplay(String(result));
      setPreviousValue(result);
    }
    
    setOperation(op);
    setNewNumber(true);
  };

  const calculate = (a, b, op) => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '×': return a * b;
      case '÷': return b !== 0 ? a / b : 'Error';
      default: return b;
    }
  };

  const handleEquals = () => {
    if (operation && previousValue !== null) {
      const result = calculate(previousValue, parseFloat(display), operation);
      setDisplay(String(result));
      setPreviousValue(null);
      setOperation(null);
      setNewNumber(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setNewNumber(true);
  };

  const handleDecimal = () => {
    if (newNumber) {
      setDisplay('0.');
      setNewNumber(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f172a 0%, #581c87 50%, #0f172a 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      position: 'relative',
      overflow: 'hidden',
    },
    calculator: {
      background: 'rgba(30, 27, 75, 0.8)',
      backdropFilter: 'blur(20px)',
      border: '1px solid rgba(168, 85, 247, 0.3)',
      borderRadius: '30px',
      padding: '30px',
      boxShadow: '0 25px 50px -12px rgba(168, 85, 247, 0.2)',
      maxWidth: '400px',
      width: '100%',
      position: 'relative',
      zIndex: 10,
    },
    header: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '10px',
      marginBottom: '30px',
    },
    title: {
      fontSize: '28px',
      fontWeight: 'bold',
      background: 'linear-gradient(to right, #c084fc, #f9a8d4)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
    },
    display: {
      background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(88, 28, 135, 0.9) 100%)',
      border: '1px solid rgba(168, 85, 247, 0.4)',
      borderRadius: '20px',
      padding: '30px',
      marginBottom: '30px',
      boxShadow: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.3)',
    },
    displayText: {
      textAlign: 'right',
      color: 'white',
      fontSize: '48px',
      fontWeight: 'bold',
      fontFamily: 'monospace',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
    },
    operation: {
      textAlign: 'right',
      color: '#c084fc',
      fontSize: '14px',
      marginBottom: '5px',
    },
    buttonGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '12px',
    },
    button: {
      background: 'linear-gradient(135deg, rgba(88, 28, 135, 0.4) 0%, rgba(67, 56, 202, 0.4) 100%)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(168, 85, 247, 0.3)',
      color: 'white',
      fontSize: '20px',
      fontWeight: '600',
      padding: '20px',
      borderRadius: '10px',
      cursor: 'pointer',
      transition: 'all 0.2s',
    },
    buttonWide: {
      gridColumn: 'span 2',
    },
    footer: {
      marginTop: '30px',
      textAlign: 'center',
      color: 'rgba(192, 132, 252, 0.5)',
      fontSize: '12px',
    },
    star: {
      position: 'absolute',
      background: 'white',
      borderRadius: '50%',
      animation: 'pulse 3s infinite',
    }
  };

  const Button = ({ children, onClick, wide = false, clear = false, operation: isOp = false }) => {
    const buttonStyle = {
      ...styles.button,
      ...(wide ? styles.buttonWide : {}),
      ...(clear ? { background: 'linear-gradient(135deg, rgba(127, 29, 29, 0.4) 0%, rgba(157, 23, 77, 0.4) 100%)', border: '1px solid rgba(239, 68, 68, 0.3)' } : {}),
      ...(isOp ? { background: 'linear-gradient(135deg, rgba(147, 51, 234, 0.4) 0%, rgba(219, 39, 119, 0.4) 100%)', border: '1px solid rgba(192, 132, 252, 0.3)' } : {}),
    };

    return (
      <button
        onClick={onClick}
        style={buttonStyle}
        onMouseEnter={(e) => {
          e.target.style.transform = 'scale(0.95)';
          e.target.style.boxShadow = '0 10px 30px -5px rgba(168, 85, 247, 0.3)';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'scale(1)';
          e.target.style.boxShadow = 'none';
        }}
      >
        {children}
      </button>
    );
  };

  // Generate random stars
  const stars = Array.from({ length: 50 }, (_, i) => ({
    size: Math.random() * 3 + 1,
    top: Math.random() * 100,
    left: Math.random() * 100,
    delay: Math.random() * 3,
  }));

  return (
    <div style={styles.container}>
      {stars.map((star, i) => (
        <div
          key={i}
          style={{
            ...styles.star,
            width: `${star.size}px`,
            height: `${star.size}px`,
            top: `${star.top}%`,
            left: `${star.left}%`,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}

      <div style={styles.calculator}>
        <div style={styles.header}>
          <span style={{ fontSize: '28px' }}>🚀</span>
          <h1 style={styles.title}>Space Calculator</h1>
        </div>

        <div style={styles.display}>
          {operation && (
            <div style={styles.operation}>
              {previousValue} {operation}
            </div>
          )}
          <div style={styles.displayText}>{display}</div>
        </div>

        <div style={styles.buttonGrid}>
          <Button onClick={handleClear} clear>AC</Button>
          <Button onClick={() => handleNumber(display.startsWith('-') ? display.slice(1) : '-' + display)}>+/-</Button>
          <Button onClick={() => handleNumber(parseFloat(display) / 100)}>%</Button>
          <Button onClick={() => handleOperation('÷')} operation>÷</Button>

          <Button onClick={() => handleNumber(7)}>7</Button>
          <Button onClick={() => handleNumber(8)}>8</Button>
          <Button onClick={() => handleNumber(9)}>9</Button>
          <Button onClick={() => handleOperation('×')} operation>×</Button>

          <Button onClick={() => handleNumber(4)}>4</Button>
          <Button onClick={() => handleNumber(5)}>5</Button>
          <Button onClick={() => handleNumber(6)}>6</Button>
          <Button onClick={() => handleOperation('-')} operation>-</Button>

          <Button onClick={() => handleNumber(1)}>1</Button>
          <Button onClick={() => handleNumber(2)}>2</Button>
          <Button onClick={() => handleNumber(3)}>3</Button>
          <Button onClick={() => handleOperation('+')} operation>+</Button>

          <Button onClick={() => handleNumber(0)} wide>0</Button>
          <Button onClick={handleDecimal}>.</Button>
          <Button onClick={handleEquals} operation>=</Button>
        </div>

        <div style={styles.footer}>
          ✨ Calculating across the cosmos ✨
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}