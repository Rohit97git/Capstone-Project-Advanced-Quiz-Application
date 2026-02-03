import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'resultTransform',
})
export class ResultTransformPipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }

}
