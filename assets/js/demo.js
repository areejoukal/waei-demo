// وعي — وضع الديمو: بيانات تجريبية داخل المتصفح حتى يختبر العميل كل المزايا بدون حساب أو باك إند
(function(){
  var today=new Date().toISOString().slice(0,10);
  localStorage.setItem('auth_token','demo-token');
  localStorage.setItem('api_token','demo-token');
  localStorage.setItem('user',JSON.stringify({id:1,name:'زائر الديمو',email:'demo@waei.app'}));
  localStorage.setItem('onboardingComplete','true');
  var tasks=[{id:1,title:'مراجعة خطة اليوم',date:today,time:'09:00',category:'عام',is_completed:1},{id:2,title:'قراءة 20 دقيقة',date:today,time:'18:00',category:'تطوير',is_completed:0}];
  var challenges=[{id:1,title:'ساعة بدون هاتف',category:'digital',tag:'أوفلاين',description:'ابتعد عن الهاتف ساعة كاملة'},{id:2,title:'مشي 30 دقيقة',category:'health',tag:'صحة',description:'حركة خفيفة لتصفية الذهن'}];
  var events=[{id:1,title:'اجتماع فريق',date:today,time:'12:00'}];
  function ok(data){return Promise.resolve(new Response(JSON.stringify({success:true,data:data}),{status:200,headers:{'Content-Type':'application/json'}}));}
  var realFetch=window.fetch.bind(window);
  window.fetch=function(url,opts){
    var u=String(url);
    if(u.indexOf('/api/')===-1 && u.indexOf('localhost:8000')===-1) return realFetch(url,opts);
    if(u.includes('/tasks')) return ok(tasks);
    if(u.includes('/mood/weekly')){var levels=['good','great','okay','good','bad','great','good'];var week=[];for(var i=6;i>=0;i--){var d=new Date();d.setDate(d.getDate()-i);week.push({date:d.toISOString().slice(0,10),mood_level:levels[6-i]});}var saved=localStorage.getItem('demo_mood_today');if(saved)week[6].mood_level=saved;return ok(week);}
    if(u.includes('/mood')){try{var body=JSON.parse((opts&&opts.body)||'{}');if(body.mood_level)localStorage.setItem('demo_mood_today',body.mood_level);}catch(e){}return ok({mood_level:localStorage.getItem('demo_mood_today')||'good',date:today});}
    if(u.includes('/challenges/progress')) return ok([]);
    if(u.includes('/challenges')) return ok(challenges);
    if(u.includes('/calendar')) return ok(events);
    if(u.includes('/brain-dump')) return ok([{id:1,content:'فكرة تجريبية'}]);
    if(u.includes('/notifications')) return ok([]);
    if(u.includes('/achievements/weekly')) return ok({achievements:[{id:1,date:today,percentage:80}]});
    if(u.includes('/achievements')) return ok({total_achievements:5,average_percentage:76});
    if(u.includes('/ai/chat')) return ok({response:'أهلا بك في ديمو وعي! هذه إجابة تجريبية، وفي النسخة الحقيقية أجاوب من بياناتك أنت.'});
    if(u.includes('/ai/')) return ok({suggestions:['اكتب أهم ثلاث مهام لليوم','خذ استراحة قصيرة بعيدا عن الهاتف'],history:[]});
    if(u.includes('/user')) return ok({id:1,name:'زائر الديمو',email:'demo@waei.app'});
    return ok([]);
  };
})();
