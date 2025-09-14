import {minLength, required, schema} from '@angular/forms/signals';

export const customSchemas = {
  character512: schema((path: any) => {
    required(path, {
      message: 'Field is required'
    });
    minLength(path, 3, {
      message: 'Minimum length is equal 3'
    })
  })
}
