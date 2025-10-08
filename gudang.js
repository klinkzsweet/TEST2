const inventarisGudangAwal = [
    { id: "B001", nama: "Buku Tulis", stok: 150, harga: 5000 },
    { id: "P002", nama: "Pulpen Gel", stok: 200, harga: 3000 },
    { id: "B003", nama: "Buku Gambar", stok: 80, harga: 8000 },
    { id: "P004", nama: "Pensil Warna", stok: 120, harga: 12000 }
];

function tambahBarang(barangBaru) {
    for(let i = 0; i < inventarisGudangAwal.length; i++) {
        if(inventarisGudangAwal[i].id === barangBaru.id) {
            console.log("Id barang sudah ada")
            return;
        }
    }
    inventarisGudangAwal.push(barangBaru)
    console.log("Barang berhasil ditambahkan")
}

function updateStokBarang(id, stokBaru) {
    let find = false;

    for(let i = 0; i < inventarisGudangAwal.length; i++) {
        if(inventarisGudangAwal[i].id === id) {
            inventarisGudangAwal.stok = stokBaru;
            console.log(` Stok ${inventarisGudangAwal[i].nama}, stok menjadi ${stokBaru}`);
            find = true;
            break;
        }
    }

    if(!find) {
        console.log("Id tidak ditemukan");
    }
}

function cariBarang(id) {
    for(let i = 0; i < inventarisGudangAwal.length; i++) {
        if(inventarisGudangAwal[i].id === id) {
            console.log(`Barang ditemukann : `, inventarisGudangAwal[i]);
            return inventarisGudangAwal[i];
        }
    }

    console.log("Barang tidak ditemukan");
}

// cariBarang("P002")

// updateStokBarang("B005",200)
// console.log(inventarisGudangAwal)

// tambahBarang({id:"B002", nama: "Buku Sejarah", stok:100, harga: 10000})
// tambahBarang({id:"B002", nama: "Buku Sejarah", stok:100, harga: 10000})
// console.log(inventarisGudangAwal)