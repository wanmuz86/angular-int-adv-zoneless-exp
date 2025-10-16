import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Plain variable - (non reactive)
  plainCount = 0

  // Signal variable - (reactive)
  signalCount = signal(0);

  constructor(){

    // setTimeout
    // Wait for 1 second and increase the counter
    setTimeout(()=>{
      this.plainCount++
      this.signalCount.update(v=>v+1)
      console.log(`setTimeout plain `, this.plainCount);
      console.log( `setTimeout - signal ${this.signalCount}`);
    }, 1000);


    // setInterval
    // Every 2 seconds, increase the counter
    setInterval(()=>{
      this.plainCount++;
      this.signalCount.update(v=>v+1)
      console.log( `setInterval plain: `,this.plainCount);
      console.log(`setInterval - signal ${this.signalCount}`);
    },2000);


    // do something.. then
    Promise.resolve().then(()=>{
      this.plainCount++
      this.signalCount.update(val=>val+1);
      console.log(`Promise - plain:`,this.plainCount);
      console.log(`Signal Promise - signal`, this.signalCount);
    });

    setTimeout(()=>{
      const btn = document.getElementById('native-button');
      if (btn){
        btn.addEventListener('click',()=>{
          this.plainCount++;
          this.signalCount.update(val=>val+1);
          console.log('Native click - plain',this.plainCount);
          console.log('Native click - signal', this.signalCount);
        })
      }
    })
  }

  getPlainCount(){
    return this.plainCount; // to avoid caching in asynchronous process
  }

  incrementNumber(){
    this.plainCount++;
    this.signalCount.update(val=>val+1)
    console.log(`Manual click - plain:`, this.plainCount);
    console.log(`Signal value updated as well ${this.signalCount}`);
  }
}
