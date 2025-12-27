// import React, { useRef, useEffect } from 'react';
// import * as echarts from 'echarts';

// const BaseChart = ({ option, style = {} }) => {
//   const chartRef = useRef(null);
//   const chartInstance = useRef(null);

//   useEffect(() => {
//     // 初始化图表
//     chartInstance.current = echarts.init(chartRef.current);
    
//     // 设置配置项
//     chartInstance.current.setOption(option);
    
//     // 响应窗口大小变化
//     const handleResize = () => {
//       chartInstance.current?.resize();
//     };
//     window.addEventListener('resize', handleResize);
    
//     // 清理函数
//     return () => {
//       window.removeEventListener('resize', handleResize);
//       chartInstance.current?.dispose();
//     };
//   }, [option]);

//   return (
//     <div 
//       ref={chartRef} 
//       style={{ width: '100%', height: '400px', ...style }}
//     />
//   );
// };

// export default BaseChart;