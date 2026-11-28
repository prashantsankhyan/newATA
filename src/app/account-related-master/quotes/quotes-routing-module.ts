import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Quotes } from './quotes';
import { ListOfExpireAndDeleteQuotes } from './list-of-expire-and-delete-quotes/list-of-expire-and-delete-quotes';
import { NonAdmited } from './non-admited/non-admited';
import { Admited } from './admited/admited';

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
      },
       {
        path:'expireQuote',component:ListOfExpireAndDeleteQuotes
      },
       {
        path:'nonAdmitted',component:NonAdmited
      },
       {
        path:'admitted',component:Admited
      },

    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class QuotesRoutingModule { }
