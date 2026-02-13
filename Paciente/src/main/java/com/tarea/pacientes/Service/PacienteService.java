package com.tarea.pacientes.Service;

import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;
import java.util.List;
import com.tarea.pacientes.Entity.Paciente;
import com.tarea.pacientes.Repository.PacienteRepository;

@Service
public class PacienteService {
    @Autowired
    private PacienteRepository pacienteRepository;

    public List<Paciente> getAllPacientes() {
        return pacienteRepository.findAll();
    }

    public Paciente getPacienteById(Long id) {
        return pacienteRepository.findById(id).orElse(null);
    }

    public Paciente createPaciente(Paciente paciente) {
        return pacienteRepository.save(paciente);
    }

    public Paciente updatePaciente(Long id, Paciente paciente) {
        Paciente existingPaciente = pacienteRepository.findById(id).orElse(null);
        if (existingPaciente != null) {
            existingPaciente.setNombre(paciente.getNombre());
            existingPaciente.setApellido(paciente.getApellido());
            existingPaciente.setEdad(paciente.getEdad());
            existingPaciente.setGenero(paciente.getGenero());
            existingPaciente.setTelefono(paciente.getTelefono());
            existingPaciente.setCorreo_electronico(paciente.getCorreo_electronico());
            existingPaciente.setDireccion(paciente.getDireccion());
            existingPaciente.setTipo_sangre(paciente.getTipo_sangre());
            existingPaciente.setContacto_emergencia(paciente.getContacto_emergencia());
            return pacienteRepository.save(existingPaciente);
        }
        return null;
    }

    public void deletePaciente(Long id) {
        pacienteRepository.deleteById(id);
    }
}
