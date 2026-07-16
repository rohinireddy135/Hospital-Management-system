package com.hms.controller;

import com.hms.dto.AppointmentDtos.BookRequest;
import com.hms.dto.AppointmentDtos.StatusUpdateRequest;
import com.hms.model.Appointment;
import com.hms.service.AppointmentService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin(origins = "http://localhost:3000")
public class AppointmentController {

    private final AppointmentService appointmentService;

    @Autowired
    public AppointmentController(AppointmentService appointmentService) {
        this.appointmentService = appointmentService;
    }

    @GetMapping
    public ResponseEntity<List<Appointment>> getAll(@RequestParam(required = false) Long patientId) {
        if (patientId != null) {
            return ResponseEntity.ok(appointmentService.getByPatient(patientId));
        }
        return ResponseEntity.ok(appointmentService.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Appointment> getById(@PathVariable Long id) {
        return ResponseEntity.ok(appointmentService.getById(id));
    }

    @PostMapping
    public ResponseEntity<Appointment> book(@Valid @RequestBody BookRequest request) {
        Appointment appointment = appointmentService.book(
                request.patientId, request.doctorId, request.appointmentDateTime, request.reason);
        return ResponseEntity.status(HttpStatus.CREATED).body(appointment);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Appointment> updateStatus(@PathVariable Long id, @Valid @RequestBody StatusUpdateRequest request) {
        Appointment.Status status = Appointment.Status.valueOf(request.status.toUpperCase());
        return ResponseEntity.ok(appointmentService.updateStatus(id, status));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> cancel(@PathVariable Long id) {
        appointmentService.cancel(id);
        return ResponseEntity.noContent().build();
    }
}
