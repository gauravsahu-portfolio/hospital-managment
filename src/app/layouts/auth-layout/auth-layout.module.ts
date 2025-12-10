import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { AuthLayoutRoutes } from "./auth-layout.routing";
import { HttpClientModule } from "@angular/common/http";
import { RestService } from "src/app/services/rest.service";
import { AuthLayoutComponent } from "./auth-layout.component";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    RouterModule.forChild(AuthLayoutRoutes)
  ],
  declarations: [
    AuthLayoutComponent
  ],
  providers: [RestService],
})
export class AuthLayoutModule {
}