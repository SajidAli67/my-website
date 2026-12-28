/* JSON is canonical when served over HTTP; generated fallback supports double-click preview. */
async function loadPortfolioData(){
  if(location.protocol==="file:")return window.PORTFOLIO_OFFLINE_DATA;
  try{
    const keys=["config","projects","skills"];
    const values=await Promise.all(keys.map(async key=>{
      const response=await fetch("data/"+key+".json",{cache:"no-cache"});
      if(!response.ok)throw new Error("Could not load "+key+".json");
      return response.json();
    }));
    if(!Array.isArray(values[1])||!Array.isArray(values[2]?.groups))throw new Error("Invalid portfolio data");
    return Object.fromEntries(keys.map((key,i)=>[key,values[i]]));
  }catch(e){
    console.warn("Using offline portfolio data:",e.message);
    return window.PORTFOLIO_OFFLINE_DATA;
  }
}
