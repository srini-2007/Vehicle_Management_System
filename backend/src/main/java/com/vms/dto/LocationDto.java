package com.vms.dto;

import java.time.LocalDateTime;

public class LocationDto {
  private Long id;
  private Long vehicleId;
  private Double latitude;
  private Double longitude;
  private Double speedKph;
  private LocalDateTime recordedAt;

  public Long getId() { return id; }
  public void setId(Long id) { this.id = id; }
  public Long getVehicleId() { return vehicleId; }
  public void setVehicleId(Long vehicleId) { this.vehicleId = vehicleId; }
  public Double getLatitude() { return latitude; }
  public void setLatitude(Double latitude) { this.latitude = latitude; }
  public Double getLongitude() { return longitude; }
  public void setLongitude(Double longitude) { this.longitude = longitude; }
  public Double getSpeedKph() { return speedKph; }
  public void setSpeedKph(Double speedKph) { this.speedKph = speedKph; }
  public LocalDateTime getRecordedAt() { return recordedAt; }
  public void setRecordedAt(LocalDateTime recordedAt) { this.recordedAt = recordedAt; }
}
