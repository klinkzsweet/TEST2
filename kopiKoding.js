
function hitungTotalPesanan(jumlahKopi, jenisKopi, jumlahPastry) {

    // Validasi 
    if(jumlahKopi < 0 || jumlahPastry < 0){
        console.log("tidak boleh negatif");
    }
    // Harga Dasar
    let hargaKopi = 18000;
    const hargaPastry = 15000;

    // Jika jenis kopi Espresso
    if(jenisKopi === "Espresso"){
        hargaKopi = 20000
    }

    // Harga total kopi
    let totalKopi = hargaKopi * jumlahKopi;

    if (jumlahKopi > 3) {
        totalKopi *= 0.9
    }

    // Harga Pastry
    let totalPastry = hargaPastry * jumlahPastry

    // Total
    const totalBayar = totalKopi + totalPastry

    return totalBayar
}  

console.log("Harga Total: "+ hitungTotalPesanan(-2,"Espresso",2))

