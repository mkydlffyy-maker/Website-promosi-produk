    function toggleMusic() {

        const musik = document.getElementById("musik");

        if (musik.paused) {
            musik.play();
        } else {
            musik.pause();
        }
        }

    
        const warna = [
            "lightblue",
            "lightgreen",
            "lightpink",
            "lightyellow",
            "lavender",
            "lightgray"
        ];

        function ubahBackground() {
            const index = Math.floor(Math.random() * warna.length);

            document.body.style.backgroundColor = warna[index];
        }
