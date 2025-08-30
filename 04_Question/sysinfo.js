const os=require("os");
const memoryUsage = process.memoryUsage();


function getSystemInfo(){
    const cpus=os.cpus();
    const totalRamBytes=os.totalmem();
    const totalMemGB=(totalRamBytes/(1024**3)).toFixed(2)+" GB";
    const freeMemo=os.freemem();

    const freeMomoMb=(freeMemo/(1024**2)).toFixed(2)+" GB";
    const memoryUsage=process.memoryUsage();
    const heapUsedMB=(memoryUsage.heapUsed/(1024**2)).toFixed(2)+" MB";
    const heapTotalMB=(memoryUsage.heapTotal/1024**2).toFixed(2)+" GB";

    const Architecture=os.arch();
    const CPUcore=os.cpus().length;
    const CPUModel=cpus[0].model;
    const speedGH=cpus[0].speed;
    const speedInGHx=(speedGH/1000).toFixed(2)+" GHz";
    const Host=os.hostname();
    const OsType=os.type();

    return{
        Architecture,
        CPUcore,
        CPUModel,
        speedInGHx,
        totalMemGB,
        freeMomoMb,
        heapUsedMB,
        heapTotalMB,
        Host,
        OsType
    }
}

module.exports={getSystemInfo}