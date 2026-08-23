type AnalyzeInput = {agent:"distribution"|"remix";content:string;baseline?:string;audience?:string;brand?:string};
const systemPrompt = `你是内容增长分析 Agent。只输出 JSON，不要 Markdown。必须用中文，不能编造事实或指标。输出字段：decision(string), score(number 0-100), confidence(string), metrics([{name,value}]), reasons(string[]), risks(string[]), recommendations(string[])。任何发布操作都必须保留人工审核；效果数字、事实和来源不明内容必须提示核验。`;

export async function POST(request: Request) {
  const key=process.env.AI_API_KEY;
  const base=(process.env.AI_API_BASE_URL||"https://openrouter.ai/api/v1").replace(/\/$/,"");
  const model=process.env.AI_MODEL_NAME||"openrouter/free";
  const style=process.env.AI_API_STYLE||"chat";
  if(!key) return Response.json({mode:"mock",error:"未配置模型 API，已使用本地规则模式"},{status:503});
  const input=(await request.json()) as AnalyzeInput;
  const task=input.agent==="distribution"?`分析待发布内容。受众：${input.audience||"未填写"}\n内容：${input.content}`:`拆解高表现内容并结合普通内容基线生成差异化建议。品牌要求：${input.brand||"未填写"}\n高表现内容：${input.content}\n普通内容：${input.baseline||"未填写"}`;
  const url=style==="responses"?`${base}/responses`:`${base}/chat/completions`;
  const body=style==="responses"?{model,input:`${systemPrompt}\n\n${task}`,max_output_tokens:1400}:{model,messages:[{role:"system",content:systemPrompt},{role:"user",content:task}],response_format:{type:"json_object"},temperature:.35};
  try{
    const response=await fetch(url,{method:"POST",headers:{Authorization:`Bearer ${key}`,"Content-Type":"application/json"},body:JSON.stringify(body)});
    if(!response.ok) throw new Error(`模型接口返回 ${response.status}`);
    const raw=await response.json() as any;
    const text=style==="responses"?raw.output_text||raw.output?.flatMap((x:any)=>x.content||[]).find((x:any)=>x.type==="output_text")?.text:raw.choices?.[0]?.message?.content;
    if(!text) throw new Error("模型未返回可解析内容");
    return Response.json({mode:"ai",result:JSON.parse(text),model});
  }catch(error){return Response.json({mode:"mock",error:error instanceof Error?error.message:"模型调用失败"},{status:502})}
}
