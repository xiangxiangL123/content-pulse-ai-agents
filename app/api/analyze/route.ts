type AnalyzeInput = {agent:"distribution"|"remix";content:string;baseline?:string;audience?:string;brand?:string};
const systemPrompt = `你是内容增长分析 Agent。只输出 JSON，不要 Markdown。必须用中文，不能编造事实或指标。输出字段：decision(string), score(number 0-100), confidence(string), metrics([{name,value}]), reasons(string[]), risks(string[]), recommendations(string[])。任何发布操作都必须保留人工审核；效果数字、事实和来源不明内容必须提示核验。`;

export async function POST(request: Request) {
  const key=process.env.AI_API_KEY;
  const base=(process.env.AI_API_BASE_URL||"https://openrouter.ai/api/v1").replace(/\/$/,"");
  const model=process.env.AI_MODEL_NAME||"openrouter/free";
  const style=process.env.AI_API_STYLE||"chat";
  if(!key) return Response.json({mode:"mock",error:"未配置模型 API，已使用本地规则模式"},{status:503});
  const input=(await request.json()) as AnalyzeInput;
  const task=input.agent==="distribution"?`分析并直接重写待发布内容。受众：${input.audience||"未填写"}\n原内容：${input.content}\n请在 recommendations[0] 中输出一篇可直接编辑发布的完整优化稿，不能只给建议。必须清楚包含【标题】【Hook】【正文】【CTA】【标签】五部分，正文需有实质信息并保持原意；不得编造数据或事实，存疑处用“【待核实】”标注。其余 recommendations 可补充 2-3 条可执行优化动作。`:`拆解高表现内容并结合普通内容基线生成差异化建议。品牌要求：${input.brand||"未填写"}\n高表现内容：${input.content}\n普通内容：${input.baseline||"未填写"}\n请在 recommendations 中输出 3 篇可直接继续编辑的完整中文二创稿，每篇 180-300 个汉字，且每篇清楚包含【标题】【Hook】【正文】【CTA】【标签】五部分。三篇角度和结构必须不同；只能借鉴机制，不能近义改写原文。没有来源支持的事实、数字或效果不得补写，必要处用“【待核实】”标注。`;
  const url=style==="responses"?`${base}/responses`:`${base}/chat/completions`;
  const body=style==="responses"?{
    model,
    input:[
      {role:"system",content:[{type:"input_text",text:systemPrompt}]},
      {role:"user",content:[{type:"input_text",text:task}]},
    ],
    max_output_tokens:2600,
    stream:true,
  }:{model,messages:[{role:"system",content:systemPrompt},{role:"user",content:task}],response_format:{type:"json_object"},temperature:.35};
  try{
    const response=await fetch(url,{method:"POST",headers:{Authorization:`Bearer ${key}`,"Content-Type":"application/json"},body:JSON.stringify(body)});
    if(!response.ok) throw new Error(`模型接口返回 ${response.status}`);
    let text:string|undefined;
    if(style==="responses"){
      const stream=await response.text();
      const events=stream.split(/\r?\n/).filter(line=>line.startsWith("data: ")).map(line=>line.slice(6)).filter(data=>data!=="[DONE]");
      const payloads=events.flatMap(data=>{try{return [JSON.parse(data)]}catch{return []}});
      text=payloads.filter((event:any)=>event.type==="response.output_text.delta").map((event:any)=>event.delta||"").join("");
      if(!text){
        const completed=payloads.find((event:any)=>event.type==="response.completed")?.response;
        text=completed?.output_text||completed?.output?.flatMap((item:any)=>item.content||[]).find((item:any)=>item.type==="output_text")?.text;
      }
    }else{
      const raw=await response.json() as any;
      text=raw.choices?.[0]?.message?.content;
    }
    if(!text) throw new Error("模型未返回可解析内容");
    return Response.json({mode:"ai",result:JSON.parse(text),model});
  }catch(error){return Response.json({mode:"mock",error:error instanceof Error?error.message:"模型调用失败"},{status:502})}
}
