/**
 * @file orbitly_sensor.h
 * @brief Public API of the Orbitly Sensor SDK for Orbitly Edge devices.
 *
 * Portfolio sample: Orbitly Edge is a fictitious product. This header exists
 * to demonstrate Doxygen documentation and is not a working library.
 */

#ifndef ORBITLY_SENSOR_H
#define ORBITLY_SENSOR_H

#include <stdint.h>

#ifdef __cplusplus
extern "C" {
#endif

/**
 * @defgroup errors Error codes
 * @brief Status codes returned by every SDK function.
 * @{
 */

/** @brief Status code returned by SDK functions. */
typedef enum {
    ORB_OK = 0,         /**< The call succeeded. */
    ORB_ERR_BUSY = 1,   /**< A read is in progress. Retry after it completes. */
    ORB_ERR_RANGE = 2,  /**< An argument is outside its valid range. */
    ORB_ERR_NO_DEVICE = 3, /**< No sensor is connected at the given address. */
    ORB_ERR_IO = 4      /**< The bus returned an I/O error. Check the wiring. */
} orb_status_t;

/** @} */

/**
 * @defgroup connection Connection
 * @brief Open and close connections to sensors.
 * @{
 */

/** @brief Opaque handle to an open sensor connection. */
typedef struct orb_sensor *orb_handle_t;

/**
 * @brief Opens a connection to the sensor with the given serial number.
 *
 * @param[in]  serial Serial number printed on the device label, for example "OE-44821".
 * @param[out] handle Receives the sensor handle. Unchanged if the call fails.
 *
 * @retval ORB_OK            The connection is open.
 * @retval ORB_ERR_NO_DEVICE No sensor with this serial number is connected.
 *
 * @see orb_sensor_close()
 */
orb_status_t orb_sensor_open(const char *serial, orb_handle_t *handle);

/**
 * @brief Closes a sensor connection and frees its resources.
 *
 * @param[in] handle Sensor handle returned by orb_sensor_open().
 *
 * @retval ORB_OK The connection is closed.
 */
orb_status_t orb_sensor_close(orb_handle_t handle);

/** @} */

/**
 * @defgroup readings Readings
 * @brief Read temperature values from a sensor.
 * @{
 */

/**
 * @brief Reads the current temperature.
 *
 * @param[in]  handle Sensor handle returned by orb_sensor_open().
 * @param[out] value  Receives the temperature, in millidegrees Celsius.
 *
 * @retval ORB_OK       The value is valid.
 * @retval ORB_ERR_BUSY A calibration is running. Retry after it completes.
 * @retval ORB_ERR_IO   The bus returned an error. Check the wiring.
 */
orb_status_t orb_sensor_read(orb_handle_t handle, int32_t *value);

/** @} */

/**
 * @defgroup calibration Calibration
 * @brief Calibrate temperature sensors and read calibration state.
 * @{
 */

/** @brief Calibration state of a sensor. */
typedef struct {
    int32_t offset;        /**< Stored offset, in millidegrees Celsius. */
    uint32_t calibrated_at; /**< Time of the last calibration, as a Unix timestamp. */
} orb_cal_info_t;

/**
 * @brief Runs a two-point calibration on a connected sensor.
 *
 * @pre The sensor has reached operating temperature.
 *
 * @param[in] handle   Sensor handle returned by orb_sensor_open().
 * @param[in] ref_low  Lower reference value, in millidegrees Celsius.
 * @param[in] ref_high Upper reference value, in millidegrees Celsius.
 *
 * @retval ORB_OK        Calibration succeeded.
 * @retval ORB_ERR_BUSY  A read is in progress. Retry after it completes.
 * @retval ORB_ERR_RANGE ref_low is not less than ref_high.
 *
 * Example:
 * @include calibrate.c
 *
 * @see orb_sensor_reset_cal(), orb_sensor_get_cal()
 */
orb_status_t orb_sensor_calibrate(orb_handle_t handle, int32_t ref_low, int32_t ref_high);

/**
 * @brief Clears the stored calibration and returns to factory values.
 *
 * @param[in] handle Sensor handle returned by orb_sensor_open().
 *
 * @retval ORB_OK       The calibration is cleared.
 * @retval ORB_ERR_BUSY A read is in progress. Retry after it completes.
 */
orb_status_t orb_sensor_reset_cal(orb_handle_t handle);

/**
 * @brief Gets the current calibration state.
 *
 * @param[in]  handle Sensor handle returned by orb_sensor_open().
 * @param[out] info   Receives the calibration state.
 *
 * @retval ORB_OK The state is valid.
 */
orb_status_t orb_sensor_get_cal(orb_handle_t handle, orb_cal_info_t *info);

/** @} */

#ifdef __cplusplus
}
#endif

#endif /* ORBITLY_SENSOR_H */
