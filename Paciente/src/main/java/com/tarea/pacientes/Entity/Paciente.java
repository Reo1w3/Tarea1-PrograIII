package com.tarea.pacientes.Entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

@Data
@Entity
@Table(name = "pacientes")
public class Paciente {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long Id_p;
    private String nombre;
    private String apellido;
    private String edad;
    private String genero;
    private String telefono;
    private String correo_electronico;
    private String direccion;
    private String tipo_sangre;
    private String contacto_emergencia;
}
