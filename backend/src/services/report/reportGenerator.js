import SmartReport from "../../models/SmartReport.js";

export const saveReport =
async(report)=>{

let existing=
await SmartReport.findOne({

room:report.room._id

});

if(existing){

Object.assign(existing,report);

await existing.save();

return existing;

}

return await SmartReport.create({

room:report.room._id,

project:report.project._id,

analysis:report.analysis,

harmony:report.harmony,

furniture:report.furniture,

colors:report.colors,

lighting:report.lighting,

vastu:report.vastu,

summary:report.summary,

overallScore:
report.harmony.overallScore

});

};