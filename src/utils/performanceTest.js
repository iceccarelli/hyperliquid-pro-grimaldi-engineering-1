// performanceTest.js
// A utility for measuring and testing performance improvements

/**
 * Measures component render time
 * @param {string} componentName - Name of the component being measured
 * @param {Function} renderFunction - Function that renders the component
 * @returns {number} - Render time in milliseconds
 */
export const measureRenderTime = (componentName, renderFunction) => {
  console.log(`Measuring render time for ${componentName}...`);
  
  const startTime = performance.now();
  renderFunction();
  const endTime = performance.now();
  
  const renderTime = endTime - startTime;
  console.log(`${componentName} render time: ${renderTime.toFixed(2)}ms`);
  
  return renderTime;
};

/**
 * Measures data loading time
 * @param {string} dataName - Name of the data being loaded
 * @param {Function} loadFunction - Function that loads the data
 * @returns {Promise<{time: number, data: any}>} - Loading time and the loaded data
 */
export const measureDataLoadTime = async (dataName, loadFunction) => {
  console.log(`Measuring data load time for ${dataName}...`);
  
  const startTime = performance.now();
  const data = await loadFunction();
  const endTime = performance.now();
  
  const loadTime = endTime - startTime;
  console.log(`${dataName} load time: ${loadTime.toFixed(2)}ms`);
  
  return { time: loadTime, data };
};

/**
 * Measures time to first meaningful paint
 * @returns {Promise<number>} - Time to first meaningful paint in milliseconds
 */
export const measureTimeToFirstMeaningfulPaint = () => {
  return new Promise(resolve => {
    // Use Performance Observer API if available
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver(list => {
        const entries = list.getEntries();
        for (const entry of entries) {
          if (entry.name === 'first-contentful-paint') {
            observer.disconnect();
            resolve(entry.startTime);
            break;
          }
        }
      });
      
      observer.observe({ type: 'paint', buffered: true });
      
      // Fallback if FCP isn't observed within 10 seconds
      setTimeout(() => {
        observer.disconnect();
        resolve(performance.now());
      }, 10000);
    } else {
      // Fallback for browsers without PerformanceObserver
      setTimeout(() => {
        resolve(performance.now());
      }, 1000);
    }
  });
};

/**
 * Runs a performance test suite
 * @param {Object} tests - Object containing test functions
 * @returns {Promise<Object>} - Test results
 */
export const runPerformanceTests = async (tests) => {
  console.log('Running performance test suite...');
  
  const results = {};
  
  for (const [testName, testFunction] of Object.entries(tests)) {
    try {
      console.log(`Running test: ${testName}`);
      results[testName] = await testFunction();
    } catch (error) {
      console.error(`Error in test ${testName}:`, error);
      results[testName] = { error: error.message };
    }
  }
  
  console.log('Performance test results:', results);
  return results;
};

/**
 * Compares performance before and after optimization
 * @param {Object} before - Performance metrics before optimization
 * @param {Object} after - Performance metrics after optimization
 * @returns {Object} - Comparison results with improvement percentages
 */
export const comparePerformance = (before, after) => {
  const comparison = {};
  
  for (const metric in before) {
    if (after[metric] !== undefined) {
      const improvement = before[metric] - after[metric];
      const percentImprovement = (improvement / before[metric]) * 100;
      
      comparison[metric] = {
        before: before[metric],
        after: after[metric],
        improvement,
        percentImprovement: percentImprovement.toFixed(2) + '%'
      };
    }
  }
  
  return comparison;
};

/**
 * Measures memory usage
 * @returns {Object} - Memory usage statistics
 */
export const measureMemoryUsage = () => {
  if (performance.memory) {
    const { usedJSHeapSize, totalJSHeapSize, jsHeapSizeLimit } = performance.memory;
    
    return {
      used: (usedJSHeapSize / 1048576).toFixed(2) + ' MB',
      total: (totalJSHeapSize / 1048576).toFixed(2) + ' MB',
      limit: (jsHeapSizeLimit / 1048576).toFixed(2) + ' MB',
      percentUsed: ((usedJSHeapSize / jsHeapSizeLimit) * 100).toFixed(2) + '%'
    };
  }
  
  return { error: 'Memory API not available' };
};

export default {
  measureRenderTime,
  measureDataLoadTime,
  measureTimeToFirstMeaningfulPaint,
  runPerformanceTests,
  comparePerformance,
  measureMemoryUsage
};
