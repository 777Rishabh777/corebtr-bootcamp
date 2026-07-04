import React from 'react'
import './Parking.css'

export default function Parking() {
  return (
    <section className="parking section" id="parking" aria-labelledby="parking-title">
      <div className="container">
        <div className="parking__box">
          <div className="parking__icon" aria-hidden="true">⚠️</div>
          <div className="parking__content">
            <h2 className="parking__title" id="parking-title">
              Parking Information
            </h2>
            <div className="parking__divider" />
            <div className="parking__item">
              <h3 className="parking__item-title">No On-Campus Parking</h3>
              <p className="parking__item-desc">
                Parking facilities are not available within the Vidya Jeevan premises.
              </p>
            </div>
            <div className="parking__item">
              <h3 className="parking__item-title">Parking at Your Own Risk</h3>
              <p className="parking__item-desc">
                Vehicles parked outside the premises are solely the responsibility of
                their owners. Vidya Jeevan, its management, and staff shall not be
                liable for any loss, theft, damage, or other incidents involving
                parked vehicles.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
