import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { UsuariosService } from '../../services/usuarios.service';


@Component({
  selector: 'app-usuario-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './usuario-form.component.html',
  styleUrl: './usuario-form.component.css'
})
export class UsuarioFormComponent implements OnInit {
  usuarioForm: FormGroup;
  isEdit: boolean = false;
  usuarioId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private usuarioService: UsuariosService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.usuarioForm = this.fb.group({
      nome: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.usuarioId = +idParam;
      this.isEdit = true;
      this.usuarioService.getUsuarioById(this.usuarioId).subscribe(usuario => {
        this.usuarioForm.patchValue(usuario);
      });
    }
  }
  onSubmit(): void {
    if (this.usuarioForm.invalid) {
      return;
    }

    const usuarioData = this.usuarioForm.value;
    if (this.isEdit && this.usuarioId) {
      this.usuarioService.updateUsuario(this.usuarioId, usuarioData).subscribe(() => {
        this.router.navigate(['/usuarios']);
      });
    } else{
      this.usuarioService.createUsuario(usuarioData).subscribe(() => {
        this.router.navigate(['/usuarios']);
      });
      }
  }
}