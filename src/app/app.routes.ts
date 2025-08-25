import { Routes } from '@angular/router';
import { UsuarioListComponent } from './components/usuario-list/usuario-list.component';
import { UsuarioFormComponent } from './components/usuario-form/usuario-form.component';
import { ProdutoListComponent } from './components/produto-list/produto-list.component';
import { ProdutoFormComponent } from './components/produto-form/produto-form.component';
import { HomeComponent } from './components/home/home.component';


export const routes: Routes = [
    {path: '', component: HomeComponent},
    {path: 'usuarios', component: UsuarioListComponent},
    {path: 'usuarios/novo', component: UsuarioFormComponent},
    {path: 'usuarios/editar/:id', component: UsuarioFormComponent},

    {path: 'produtos', component: ProdutoListComponent},
    {path: 'produtos/novo', component: ProdutoFormComponent},
    {path: 'produtos/editar/:id', component: ProdutoFormComponent}
];
