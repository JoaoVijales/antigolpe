import { renderHook, act } from '@testing-library/react'
import { useCountdownTimer } from '../useCountdownTimer'

describe('useCountdownTimer', () => {
  beforeEach(() => {
    jest.useFakeTimers()
  })

  afterEach(() => {
    jest.useRealTimers()
  })

  it('initializes with correct time', () => {
    const expiresAt = Date.now() + 60000 // 60 seconds from now
    const { result } = renderHook(() => useCountdownTimer({ expiresAt }))
    
    expect(result.current.minutes).toBeGreaterThanOrEqual(0)
    expect(result.current.seconds).toBeGreaterThanOrEqual(0)
    expect(result.current.isExpired).toBe(false)
  })

  it('starts countdown when start is called', () => {
    const { result } = renderHook(() => useCountdownTimer(60))
    
    act(() => {
      result.current.start()
    })
    
    expect(result.current.isRunning).toBe(true)
  })

  it('decrements time every second when running', () => {
    const { result } = renderHook(() => useCountdownTimer(60))
    
    act(() => {
      result.current.start()
    })
    
    expect(result.current.timeLeft).toBe(60)
    
    act(() => {
      jest.advanceTimersByTime(1000)
    })
    
    expect(result.current.timeLeft).toBe(59)
  })

  it('stops countdown when stop is called', () => {
    const { result } = renderHook(() => useCountdownTimer(60))
    
    act(() => {
      result.current.start()
    })
    
    expect(result.current.isRunning).toBe(true)
    
    act(() => {
      result.current.stop()
    })
    
    expect(result.current.isRunning).toBe(false)
  })

  it('resets timer to initial value', () => {
    const { result } = renderHook(() => useCountdownTimer(60))
    
    act(() => {
      result.current.start()
    })
    
    act(() => {
      jest.advanceTimersByTime(3000)
    })
    
    expect(result.current.timeLeft).toBe(57)
    
    act(() => {
      result.current.reset()
    })
    
    expect(result.current.timeLeft).toBe(60)
    expect(result.current.isRunning).toBe(false)
  })

  it('stops at zero and does not go negative', () => {
    const { result } = renderHook(() => useCountdownTimer(3))
    
    act(() => {
      result.current.start()
    })
    
    act(() => {
      jest.advanceTimersByTime(5000) // More than 3 seconds
    })
    
    expect(result.current.timeLeft).toBe(0)
    expect(result.current.isRunning).toBe(false)
  })

  it('calls onComplete callback when timer reaches zero', () => {
    const onComplete = jest.fn()
    const { result } = renderHook(() => useCountdownTimer(2, onComplete))
    
    act(() => {
      result.current.start()
    })
    
    act(() => {
      jest.advanceTimersByTime(2000)
    })
    
    expect(onComplete).toHaveBeenCalledTimes(1)
  })

  it('formats time correctly', () => {
    const { result } = renderHook(() => useCountdownTimer(125)) // 2 minutes and 5 seconds
    
    expect(result.current.formattedTime).toBe('02:05')
  })

  it('handles zero time correctly', () => {
    const { result } = renderHook(() => useCountdownTimer(0))
    
    expect(result.current.formattedTime).toBe('00:00')
  })

  it('pauses and resumes correctly', () => {
    const { result } = renderHook(() => useCountdownTimer(60))
    
    act(() => {
      result.current.start()
    })
    
    act(() => {
      jest.advanceTimersByTime(2000)
    })
    
    expect(result.current.timeLeft).toBe(58)
    
    act(() => {
      result.current.pause()
    })
    
    expect(result.current.isRunning).toBe(false)
    
    act(() => {
      jest.advanceTimersByTime(2000)
    })
    
    expect(result.current.timeLeft).toBe(58) // Should not change when paused
    
    act(() => {
      result.current.resume()
    })
    
    expect(result.current.isRunning).toBe(true)
    
    act(() => {
      jest.advanceTimersByTime(1000)
    })
    
    expect(result.current.timeLeft).toBe(57)
  })
}) 