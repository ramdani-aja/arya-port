function kirimWA(){
    let nama = document.getElementById('nama');
    let email = document.getElementById('email');
    let pesan = document.getElementById('pesan');

    let noWA = '6285817489548';
    let teks = `Halo, saya ${nama}\n\n Email: ${email}\n\n Pesana: ${pesan}`;

    let url = `https://wa.me/${noWA}?text=${encodeURIComponent(teks)}`;

    window.open(url, '_blank');
}