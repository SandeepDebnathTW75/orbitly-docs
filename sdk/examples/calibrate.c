#include <stdio.h>
#include "orbitly_sensor.h"

int main(void)
{
    orb_handle_t handle;
    if (orb_sensor_open("OE-44821", &handle) != ORB_OK) {
        fprintf(stderr, "Sensor not found\n");
        return 1;
    }

    /* Reference points: 2.000 C and 85.000 C, in millidegrees. */
    orb_status_t rc = orb_sensor_calibrate(handle, 2000, 85000);
    if (rc == ORB_ERR_BUSY) {
        fprintf(stderr, "A read is in progress. Try again.\n");
    }

    orb_sensor_close(handle);
    return rc == ORB_OK ? 0 : 1;
}
