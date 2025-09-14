import {
  AfterViewInit,
  ChangeDetectionStrategy, ChangeDetectorRef,
  Component,
  inject,
  output,
  viewChild,
  ViewContainerRef
} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialog, MatDialogConfig, MatDialogRef} from '@angular/material/dialog';
import {FormGroup} from '@angular/forms';
import {Observable} from 'rxjs';

@Component({
  selector: 'app-form-modal',
  templateUrl: 'form-modal.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FormModal<T, TComponent, TOutput> implements AfterViewInit {

  private readonly cdr = inject(ChangeDetectorRef);
  private readonly containerRef = viewChild('container', {
    read: ViewContainerRef
  });

  protected readonly dialogRef = inject(MatDialogRef<FormModal<T, TComponent, TOutput>>);
  protected readonly data: {
    object?: T,
    isPreview?: boolean,
    component: TComponent
  } = inject(MAT_DIALOG_DATA);

  protected objectForm!: any;

  readonly submitted = output<TOutput>();

  ngAfterViewInit() {
    const configData = this.dialogRef._containerInstance._config.data;
    const formRef = this.containerRef()?.createComponent(configData.component);

    if (!formRef) return;

    formRef.setInput('formTitle', 'Ogólne');
    formRef.setInput('isPreview', configData.isPreview);
    formRef.setInput('object', configData.object);

    (formRef.instance as { formReady: Observable<any> } ).formReady.subscribe((form) => {
      this.objectForm = form;
      this.cdr.detectChanges();
    });
  }

  static open<T, TComponent, TOutput>(
    matDialog: MatDialog,
    config?: MatDialogConfig,
    data?: { object?: T, isPreview?: boolean, component?: TComponent }
  ): MatDialogRef<FormModal<T, TComponent, TOutput>> {
    return matDialog.open(FormModal<T, TComponent, TOutput>, {
      ...config,
      width: config?.width || '650px',
      hasBackdrop: config?.hasBackdrop ?? true,
      data
    });
  }

  submit() {
    if (this.objectForm.valid()) {
      this.submitted.emit(this.objectForm.value);
    }
  }

  protected readonly onsubmit = onsubmit;
}
