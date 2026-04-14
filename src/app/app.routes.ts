import { Routes } from '@angular/router';

import { authGuard } from './core/guards/auth.guard-guard';

export const routes: Routes = [

  // LOGIN PAGE

  {

    path: '',

    loadComponent: () =>

      import('./features/auth/login/login')

        .then(m => m.LoginComponent)

  },

  // MAIN LAYOUT (IMPORTANT 🔥)

  {

    path: '',

    loadComponent: () =>

      import('./layout/main-layout/main-layout')

        .then(m => m.MainLayoutComponent),

    canActivate: [authGuard],

    children: [

      {

        path: 'dashboard',

        loadComponent: () =>

          import('./features/dashboard/dashboard')

            .then(m => m.DashboardComponent)

      },

      {

        path: 'notification',

        loadComponent: () =>

          import('./features/notification/notification')

            .then(m => m.NotificationComponent)

      },

      {

        path: 'users',

        loadComponent: () =>

          import('./features/users/users')

            .then(m => m.UsersComponent)

      },
      {

        path: 'warehouse',

        loadComponent: () =>

          import('./features/warehouse/warehouse') 

            .then(m => m.WarehouseComponent)

      },
      {
        path: 'zone',
        loadComponent: () =>
          import('./features/zone/zone')
            .then(m => m.ZoneComponent)
      },

       {
        path: 'binlocation',
        loadComponent: () =>
          import('./features/binlocation/binlocation')
            .then(m => m.BinLocationComponent)
      },

       {
        path: 'item',
        loadComponent: () =>
          import('./features/item/item')
            .then(m => m.ItemComponent)
      },

      {
        path: 'inbound',
        loadComponent: () =>
          import('./features/inbound/inbound')
            .then(m => m.InboundReceiptComponent)
      },
     {
        path: 'putaway',
        loadComponent: () =>
          import('./features/putaway/putaway')
            .then(m => m.PutAwayTaskComponent)
      },
     
         {
        path: 'inventory',
        loadComponent: () =>
          import('./features/inventory/inventory')
            .then(m => m.InventoryComponent)
      },

      {
        path: 'notification',
        loadComponent: () =>
          import('./features/notification/notification')
            .then(m => m.NotificationComponent)
      },
      {
        path: 'order',
        loadComponent: () =>
          import('./features/order/order')
            .then(m => m.OrderComponent)
      },
      {
        path: 'picktask',
        loadComponent: () =>
        import('./features/picktask/picktask')
        .then(m => m.PickTaskComponent)
      },
      {
        path: 'packing',
        loadComponent: () =>
          import('./features/packing/packing')
            .then(m => m.PackingComponent)
      },
      {
        path: 'shipment',
        loadComponent: () =>
          import('./features/shipment/shipment')
            .then(m => m.ShipmentComponent)
      },
      
      {
        path: 'auditlog',
        loadComponent: () =>
          import('./features/auditlog/auditlog')
            .then(m => m.AuditLogComponent)
      },
 

    ]

  }

];
 
