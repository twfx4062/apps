import dayjs from 'dayjs'

// 时间戳转换          （时间戳，转换的格式）
const dateConversion = (timeStamp,format='YYYY-MM-DD HH:mm:ss') => {
	// 转换格式
	// 'YYYY-MM-DD HH:mm:ss' 2011-10-17 00:17:56
	// 'MM月DD日 HH:mm:ss'   05月17日 15:15:21
	// 'MM月DD日'            05月17日
	// 'YYYY-MM-DD HH:mm'    2011-10-17 00:1
	let time = dayjs(timeStamp).format(format); 
	return time
}

// 转换时分秒
const hourVersio=(time)=>{
	let shi =dayjs(time).format('HH');
	let fen = dayjs(time).format('mm');
	let miao = dayjs(time).format('ss');
	return `${shi}小时${fen}分${miao}秒`
}
// 获取相差的天数和小时
const DifferenceDaysandHours = (timestamp1, timestamp2) => {
	let diffMs = timestamp2 - timestamp1; // 相差的毫秒数 
	let diffDays = Math.floor(diffMs / (24 * 60 * 60 * 1000));
	// 相差的天数，向下取整 
	let diffHours = Math.floor((diffMs - diffDays * 24 * 60 * 60 * 1000) / (60 * 60 * 1000));
	// 相差的小时数，向下取整 
	let TimeDifference = {}
	// 对象赋值
	TimeDifference.diffDays = diffDays
	TimeDifference.diffHours = diffHours
	return TimeDifference
}

// 时间戳获取时分
const setTimeDivision=(TIME)=>{
	return dayjs(TIME).format('HH:mm'); 
}
// 获取token
const getToken=()=>{
	try {
		const value = uni.getStorageSync('token');
		if (value) {
			return true
		}else{
			return false
		}
	} catch (e) {
		// error
	}
}

// 获取token
const uniGetToken=()=>{
	try {
		const value = uni.getStorageSync('token');
		if (value) {
			return value
		}else{
			return ''
		}
	} catch (e) {
		// error
	}
}

// 时分秒转换
const calculateDiffTime = (startTime, endTime) => {

  let runTime = parseInt((endTime - startTime) / 1000);
  let year = Math.floor(runTime / 86400 / 365);
  runTime = runTime % (86400 * 365);
  let month = Math.floor(runTime / 86400 / 30);
  runTime = runTime % (86400 * 30);
  let day = Math.floor(runTime / 86400);
  runTime = runTime % 86400;
  let hour = Math.floor(runTime / 3600);
  runTime = runTime % 3600;
  let minute = Math.floor(runTime / 60);
  runTime = runTime % 60;
  let second = runTime;
  let result = {
    year,
    month,
    day,
    hour,
    minute,
    second
  };
  // console.log(`${hour}小时${minute}分${second}秒`);
  let res = `${hour}小时${minute}分${second}秒`
  return res;
};

const yearCalculateDiffTime = (startTime, endTime) => {
  let runTime = parseInt((endTime - startTime) / 1000);
  let year = Math.floor(runTime / 86400 / 365);
  runTime = runTime % (86400 * 365);
  let month = Math.floor(runTime / 86400 / 30);
  runTime = runTime % (86400 * 30);
  let day = Math.floor(runTime / 86400);
  runTime = runTime % 86400;
  let hour = Math.floor(runTime / 3600);
  runTime = runTime % 3600;
  let minute = Math.floor(runTime / 60);
  runTime = runTime % 60;
  let second = runTime;
  let result = {
    year,
    month,
    day,
    hour,
    minute,
    second
  };
  
 
  let res = `${day}天${hour}小时${minute}分${second}秒`
  return res;
};

export {
	dateConversion,
	DifferenceDaysandHours,
	getToken,
	setTimeDivision,
	calculateDiffTime,
	yearCalculateDiffTime,
	uniGetToken,
	hourVersio
}