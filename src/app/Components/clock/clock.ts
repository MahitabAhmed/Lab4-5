import { DatePipe } from '@angular/common';
import { Component, HostListener, OnInit } from '@angular/core';
import { interval } from 'rxjs';

@Component({
  selector: 'app-clock',
  imports: [DatePipe],
  templateUrl: './clock.html',
  styleUrl: './clock.css'
})
export class Clock implements OnInit {
    currentDateTime : Date = new Date();
    dateTimeID : any ;
    
    isClockVisible: boolean = true;
   
    ngOnInit(): void {
       this.dateTimeID = setInterval(() => {
            this.currentDateTime = new Date();
        }, 1000);
    }

    // @HostListener('click')
    toggleClockVisibility() {
        if (this.isClockVisible) {
            this.ngOnDestroy();
            this.isClockVisible = false;
            console.log('Clock stopped');
        } else {
            console.log('Clock started');
            this.isClockVisible = true;
            this.ngOnInit();
        }
    }
    
    ngOnDestroy(): void {
        // this.isClockVisible = false;
        clearInterval(this.dateTimeID);
       
    }

}
