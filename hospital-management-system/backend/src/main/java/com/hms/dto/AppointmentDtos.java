package com.hms.dto;

import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;

public class AppointmentDtos {

    public static class BookRequest {
        @NotNull
        public Long patientId;

        @NotNull
        public Long doctorId;

        @NotNull
        public LocalDateTime appointmentDateTime;

        public String reason;
    }

    public static class StatusUpdateRequest {
        @NotNull
        public String status; // SCHEDULED, COMPLETED, CANCELLED
    }
}
