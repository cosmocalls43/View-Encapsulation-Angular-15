import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppComponent } from './app.component';
import { BrowserModule } from '@angular/platform-browser';
import { MainComponent } from './main/main.component';
import { ReusableComponent } from './reusable/reusable.component';
import { OutsideComponent } from './outside/outside.component';

@NgModule({
  imports: [CommonModule, BrowserModule],
  declarations: [
    AppComponent,
    MainComponent,
    ReusableComponent,
    OutsideComponent,
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
