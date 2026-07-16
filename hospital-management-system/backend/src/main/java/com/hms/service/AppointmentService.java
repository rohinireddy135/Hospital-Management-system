package com.hms.service;

import com.hms.exception.ResourceNotFoundException;
import com.hms.exception.SchedulingConflictException;
import com.hms.model.Appointment;
import com.hms.model.Doctor;
import com.hms.model.Patient;
import com.hms.repository.AppointmentRepository;
import com.hms.repository.DoctorRepository;
import com.hms.repository.PatientRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final DoctorRepository doctorRepository;
    private final PatientRepository patientRepository;

    @Autowired
    public AppointmentService(AppointmentRepository appointmentRepository,
                               DoctorRepository doctorRepository,
                               PatientRepository patientRepository) {
        this.appointmentRepository = appointmentRepository;
        this.doctorRepository = doctorRepository;
        this.patientRepository = patientRepository;
    }

    public List<Appointment> getAll() {
        return appointmentRepository.findAll();
    }

    public Appointment getById(Long id) {
        return appointmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Appointment not found with id: " + id));
    }

    public List<Appointment> getByPatient(Long patientId) {
        return appointmentRepository.findByPatientId(patientId);
    }

    public Appointment book(Long patientId, Long doctorId, LocalDateTime dateTime, String reason) {
        Patient patient = patientRepository.findById(patientId)
                .orElseThrow(() -> new ResourceNotFoundException("Patient not found with id: " + patientId));
        Doctor doctor = doctorRepository.findById(doctorId)
                .orElseThrow(() -> new ResourceNotFoundException("Doctor not found with id: " + doctorId));

        // Prevent double-booking the same doctor within a 30-minute window
        LocalDateTime windowStart = dateTime.minusMinutes(29);
        LocalDateTime windowEnd = dateTime.plusMinutes(29);
        List<Appointment> conflicts = appointmentRepository
                .findByDoctorAndAppointmentDateTimeBetween(doctor, windowStart, windowEnd);

        boolean hasConflict = conflicts.stream()
                .anyMatch(a -> a.getStatus() == Appointment.Status.SCHEDULED);

        if (hasConflict) {
            throw new SchedulingConflictException(
                    "Dr. " + doctor.getName() + " already has an appointment near this time. Please choose another slot.");
        }

        Appointment appointment = new Appointment();
        appointment.setPatient(patient);
        appointment.setDoctor(doctor);
        appointment.setAppointmentDateTime(dateTime);
        appointment.setReason(reason);
        appointment.setStatus(Appointment.Status.SCHEDULED);

        return appointmentRepository.save(appointment);
    }

    public Appointment updateStatus(Long id, Appointment.Status status) {
        Appointment appointment = getById(id);
        appointment.setStatus(status);
        return appointmentRepository.save(appointment);
    }

    public void cancel(Long id) {
        updateStatus(id, Appointment.Status.CANCELLED);
    }
}
