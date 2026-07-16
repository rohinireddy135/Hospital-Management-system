package com.hms.repository;

import com.hms.model.Appointment;
import com.hms.model.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

    List<Appointment> findByDoctor(Doctor doctor);

    List<Appointment> findByDoctorAndAppointmentDateTimeBetween(
            Doctor doctor, LocalDateTime start, LocalDateTime end);

    List<Appointment> findByPatientId(Long patientId);
}
