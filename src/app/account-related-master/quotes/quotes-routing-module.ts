import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Quotes } from './quotes';

const routes: Routes = [
  {
    path:'',component:Quotes,children:[
        {
        path: '',
        redirectTo: 'quotesData',
        pathMatch: 'full'
      },
    
      {
        path: 'quotesData',
        loadChildren: () =>
          import('./quotes-data/quotes-data-module')
            .then(m => m.QuotesDataModule)
      },

       {
        path: 'quotesAttachment',
        loadChildren: () =>
          import('./quotes-attachemet/quotes-attachemet-module')
            .then(m => m.QuotesAttachemetModule)
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class QuotesRoutingModule { }
