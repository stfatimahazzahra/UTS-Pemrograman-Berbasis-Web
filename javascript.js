let no = 1;

function getKegiatan() {
    const kegiatanData = JSON.parse(localStorage.getItem('kegiatan'));
    if (kegiatanData.length > 0) {
        const showInput = document.getElementById('tableBody');
        kegiatanData.forEach((kegiatan) => {
            const row = `
                <tr>
                    <td>${no}</td>
                <td>${kegiatan.nama}</td>
                <td>${kegiatan.tanggal}</td>
                <td>
                    <div class="form-check">
                        <input class="form-check-input" type="checkbox" value="${kegiatan.status}" id="checkStatus" onchange="ubahStatus(this, ${kegiatan.id})" ${ kegiatan.status === 'selesai' ? 'checked' : '' }>
                        <label class="form-check   label" id="checkStatusLabel" for="checkStatus" onchange="ubahStatus(this)">
                            ${ kegiatan.status === 'selesai' ? 'Selesai' : 'Belum Selesai' }
                        </label>
                    </div>
                </td>
                <td>
                    <a class="edit" onclick="editData(event, ${kegiatan.id})" href="#">edit</a>
                    <a class="hapus" href="#" onclick="hapusData(event, ${kegiatan.id})">hapus</a>
                </td>
                </tr>
            `;
            showInput.innerHTML += row; 
            no++; 
        });
    } else {
        const showInput = document.getElementById('tableBody');
        const wording = `
                            <tr>
                                <td colspan="5" class="text-center text-muted">Belum ada data yang ditambahkan</td>
                            </tr>
                        `;
        showInput.innerHTML = wording;
    }
}
getKegiatan();

function submitForm(event) { 
    event.preventDefault();

    const namaKegiatan = document.getElementById('name').value; 
    const tanggal = document.getElementById('date').value;
    const editId = document.getElementById('editId').value;

    if (namaKegiatan === '' || tanggal === '') {
        alert('Form belum lengkap!');
        return; 
    }

    if (editId) { 
        const id = parseInt(editId); 
        const kegiatanData = JSON.parse(localStorage.getItem('kegiatan')); 
        const updatedKegiatan = kegiatanData.map((kegiatan) => { 
            if (kegiatan.id === id) { 
                return { ...kegiatan, nama: namaKegiatan, tanggal: tanggal }; 
            }
            return kegiatan; 
        });
        localStorage.setItem('kegiatan', JSON.stringify(updatedKegiatan)); 
        alert('Kegiatan berhasil diupdate!');
        document.getElementById('btnSubmit').textContent = 'Submit'; 
    } else {
        alert('Kegiatan hari ini sukses ditambahkan!');
        const kegiatan = { 
            id: new Date().getTime(),
            nama: namaKegiatan,
            tanggal: tanggal,
            status: 'belum'
        };
        const payloadKegiatan = [kegiatan, ...JSON.parse(localStorage.getItem('kegiatan') || '[]')]; 
        localStorage.setItem('kegiatan', JSON.stringify(payloadKegiatan)); 
    }

    document.getElementById('tableBody').innerHTML = ''; 
    no = 1; 
    getKegiatan(); 
    document.getElementById('form').reset(); 
}

function ubahStatus(el, id) { 
    if (el.value === 'belum') { 
        el.value = 'selesai';
        const kegiatanData = JSON.parse(localStorage.getItem('kegiatan')); 
        if (id) { 
            const updatedKegiatan = kegiatanData.map((kegiatan) => { 
                if (kegiatan.id === id) { 
                    return {
                        ...kegiatan,
                        status: 'selesai'
                    };
                }
                return kegiatan;
            });
            localStorage.setItem('kegiatan', JSON.stringify(updatedKegiatan));
        }
    } else { 
        el.value = 'belum';
        const kegiatanData = JSON.parse(localStorage.getItem('kegiatan'));
        if (id) {
            const updatedKegiatan = kegiatanData.map((kegiatan) => {
                if (kegiatan.id === id) {
                    return {
                        ...kegiatan,
                        status: 'belum'
                    };
                }
                return kegiatan;
            });
            localStorage.setItem('kegiatan', JSON.stringify(updatedKegiatan)); 
        }
    }
    const showInput = document.getElementById('checkStatusLabel'); 
    showInput.innerHTML = el.value === 'selesai' ? 'Selesai' : 'Belum Selesai'; 
}

function editData(event, id) { 
    event.preventDefault(); 
    const kegiatanData = JSON.parse(localStorage.getItem('kegiatan'));
    const kegiatan = kegiatanData.find((kegiatan) => kegiatan.id === id); 
    document.getElementById('name').value = kegiatan.nama; 
    document.getElementById('date').value = kegiatan.tanggal;
    document.getElementById('editId').value = id; 
    document.getElementById('btnSubmit').textContent = 'Update';         
}

function hapusData(event, id) { 
    event.preventDefault();
    const kegiatanData = JSON.parse(localStorage.getItem('kegiatan')); 
    const updatedKegiatan = kegiatanData.filter((kegiatan) => kegiatan.id !== id); 
    localStorage.setItem('kegiatan', JSON.stringify(updatedKegiatan));
    alert('Kegiatan berhasil dihapus!');
    document.getElementById('tableBody').innerHTML = ''; 
    no = 1; 
    getKegiatan();
}