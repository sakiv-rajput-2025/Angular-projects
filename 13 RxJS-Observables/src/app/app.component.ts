import { Component, computed, DestroyRef, effect, inject, OnInit, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { interval, map, Observable } from 'rxjs';


@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  clickCount = signal(0)
  clickCount$ = toObservable(this.clickCount)
  interval$ = interval(1000)
  intervalSignal = toSignal(this.interval$, {initialValue: 0})

  customInterval$ = new Observable((subscriber) => {
    let timesExected = 0
    const interval = setInterval(() => {
      if(timesExected > 3){
        clearInterval(interval)
        subscriber.complete()
        return;
      }
      console.log("Emitting new value...")
      subscriber.next({message: 'New Value'})
      timesExected++;
    },2000)
  })

  // interval = signal(0)
  // doubleInterval = computed(() => this.interval() * 2 )

  private destroyRef = inject(DestroyRef)

  constructor() {
    // effect(() => {
    //   console.log("Clicked Button : "+ this.clickCount() + " Times")
    // }) 
  }

  ngOnInit(): void {
    // const subscription = interval(1000).pipe(
    //   map((val) => val * 2),

    // ).subscribe({
    //   next: (val) => console.log(val)
    // });

    // this.destroyRef.onDestroy(() => {
    //   subscription.unsubscribe() 
    // })

// --------------------------------------------------------------------------------------
    
    // setInterval(() => {
      //   this.interval.update(prevIntervalNumber => prevIntervalNumber + 1)
      // }, 1000)

// --------------------------------------------------------------------------------------

    this.customInterval$.subscribe({
      next: (val) => console.log(val),
      complete: () => console.log("COMPLETED :)")
    })

// --------------------------------------------------------------------------------------

    const subscription = this.clickCount$.subscribe({
      next: (val) => console.log("Clicked Button : "+ this.clickCount() + " Times")
    })
    this.destroyRef.onDestroy(() => {
      subscription.unsubscribe()
    })
  }

  

  onClick() {
    this.clickCount.update(prevCount => prevCount + 1)
  }
}
