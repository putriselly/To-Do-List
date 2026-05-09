let InputTugas = document.getElementById('tugas');
let ListTugas = document.getElementById('listtugas');

function addtask(){
    let ItemsTugas = document.createElement('div'); // createElement = perintah untuk membuat elemen HTML baru
    ItemsTugas.innerHTML = '<button onclick="selesai(this)">✔</button>' + InputTugas.value + '<button onclick="hapus(this)">hapus</button>' + '<button onclick="edit(this)">edit</button>'; //innerHTML = isi dalam elemen tersebut & this = tombol hapus yang diklik
    ListTugas.appendChild(ItemsTugas); // appendChild = taruh elemen baru di dalam elemen lain
    InputTugas.value = ''; //etelah tugas ditambahkan, kotak inputnya otomatis bersih 
}

function hapus(tombol){
    tombol.parentElement.remove(); //tombol.parentElement = div induknya (satu baris tugas) & .remove() = hapus div itu
}

function selesai(tombol){
    tombol.parentElement.style.textDecoration ='line-through' //line-through = efek teks dicoret seperti ini: Belajar HTML
}

function edit(tombol){
    let teksbaru = prompt('edit tugas:', 'tugas lama');
    if(teksbaru !== null){
        tombol.parentElement.innerHTML= '<button onclick="selesai(this)">✔</button>' + teksbaru + '<button onclick="hapus(this)">hapus</button>' + '<button onclick="edit(this)">edit</button>';
    }
}
