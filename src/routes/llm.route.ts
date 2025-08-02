import express from "express";
import { runAgentPrompt } from "../llm";
import { Request,Response } from "express";

const router=express.Router();

router.post('/',async function handleQuery(req:Request,res:Response){
    try
    {
       const {query}=req.body;
       let query2=`You are a helpful ai agent you have the access of memory of previous responses, refer them in the answer of each query.
       apart from that you have access to 3 tools. 
       jobSearchTool should be used when user is asking for job openings in the query,
       scrapePersonOrCompanyPage will be used when user gives you an url to get information from remember using this tool
       will store the data in the vector database so once the scrapping is done check the vector database to answer the query
       using the tool queryVectorStoreTool. and the third one is queryVectorTool this tool should be used to get docs relavant to query
       and give response based on the query. and you have access to memory of past conversation also`+query;
        const result=await runAgentPrompt(query2);
        res.status(200).json({success:true,message:"Got the results successfully",result:result});
        return; 
    }
    catch(error)
    {
        res.status(500).json({success:false,message:"Encountered an error in queryHandler function",error});
        return;
    }

})

export default router;