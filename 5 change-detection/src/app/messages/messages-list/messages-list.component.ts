import { ChangeDetectionStrategy, Component, input, inject, ChangeDetectorRef, OnInit, DestroyRef } from '@angular/core';
import { MessagesService } from '../messages.service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-messages-list',
  standalone: true,
  imports: [AsyncPipe],
  templateUrl: './messages-list.component.html',
  styleUrl: './messages-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MessagesListComponent {
  private messagesService = inject(MessagesService)
  // private cdRef = inject(ChangeDetectorRef)
  // private destroyRef = inject(DestroyRef)

  // messages$ = this.messagesService.messages$

  // messages: string[] = []

    messages =  this.messagesService.allMessages
  // get message() {
  //   return this.messagesService.allMessages
  // }

  // ngOnInit(): void {
  //   const subscription = this.messagesService.messages$.subscribe((messages) => {
  //     this.messages = messages  
  //     this.cdRef.markForCheck()
  //   })
  //   this.destroyRef.onDestroy(() => {
  //     subscription.unsubscribe()
  //   })
  // }

  get debugOutput() {
    console.log('[MessagesList] "debugOutput" binding re-evaluated.');
    return 'MessagesList Component Debug Output';
  }
}
