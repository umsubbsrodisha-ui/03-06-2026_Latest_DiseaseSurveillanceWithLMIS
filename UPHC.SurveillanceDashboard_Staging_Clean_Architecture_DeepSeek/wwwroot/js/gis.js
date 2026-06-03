window.gisMap = {

    map: null,
    markers: [],

    initialize: function () {

        if (this.map)
            return;

        this.map = L.map('gisMap').setView(
            [20.2961, 85.8245], // Bhubaneswar
            11
        );

        L.tileLayer(
            'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
            {
                attribution:
                    '&copy; OpenStreetMap contributors'
            })
            .addTo(this.map);
    },

    clearMarkers: function () {

        this.markers.forEach(m => {
            this.map.removeLayer(m);
        });

        this.markers = [];
    },

    addMarkers: function (cases) {

        this.clearMarkers();

        cases.forEach(c => {

            const marker = L.marker([
                c.latitude,
                c.longitude
            ])
                .addTo(this.map);

            marker.bindPopup(`
                <b>${c.diseaseName}</b><br/>
                Patient : ${c.patientName}<br/>
                Facility : ${c.facilityName}<br/>
                Address : ${c.addressOfPatient}
            `);

            this.markers.push(marker);
        });
    }
};