import { BadRequestException } from '../common/exception/domain.exception.js';
import { ZodError, ZodType } from 'zod';

export const validation = (schema ) => {
return async (req, res, next) => {
    console.log(req.body)
    const issues = []
    for(const key of Object.keys(schema)){
        if(!schema[key])
            continue

      
        const validationResult = await schema[key].safeParse(req[key])
       if (!validationResult.success) {
  console.log(validationResult.error.issues);

  const error = validationResult.error;
  issues.push({
    key,
    issues: error.issues.map(issue => ({
      message: issue.message,
      path: issue.path,
    })),
  });
}
    }
if(issues.length){
    throw new BadRequestException("validation error", issues)
}

next()
}
}
