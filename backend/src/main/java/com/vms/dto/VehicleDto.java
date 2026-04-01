package com.vms.dto;

public class VehicleDto {
  private Long id;
  private Long userId;
  private String vin;
  private String make;
  private String model;
  private Integer year;
  private String plateNumber;

  public Long getId() { return id; }
  public void setId(Long id) { this.id = id; }
  public Long getUserId() { return userId; }
  public void setUserId(Long userId) { this.userId = userId; }
  public String getVin() { return vin; }
  public void setVin(String vin) { this.vin = vin; }
  public String getMake() { return make; }
  public void setMake(String make) { this.make = make; }
  public String getModel() { return model; }
  public void setModel(String model) { this.model = model; }
  public Integer getYear() { return year; }
  public void setYear(Integer year) { this.year = year; }
  public String getPlateNumber() { return plateNumber; }
  public void setPlateNumber(String plateNumber) { this.plateNumber = plateNumber; }
}
