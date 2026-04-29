export type Role = 'admin' | 'guru' | 'staf' | 'siswa';

export interface User {
  id: string;
  email: string;
  username: string;
  role: Role;
  nama: string;
  jurusan?: string;
  nis?: string;
}

export interface Siswa {
  id: string;
  nis: string;
  nama: string;
  kelas: string;
  jurusan: string;
}

export interface Absensi {
  id: string;
  userId?: string;
  siswaId?: string;
  tanggal: string;
  waktu: string;
  status: 'hadir' | 'izin' | 'sakit' | 'alpha';
  keterangan?: string;
}

export interface Soal {
  id: string;
  pertanyaan: string;
  pilihan: string[];
  jawabanBenar: number;
  bobot: 'mudah' | 'sulit';
  jurusan?: string;
}

export interface HasilUjian {
  id: string;
  siswaId: string;
  namaSiswa: string;
  jurusan: string;
  nilai: number;
  tanggal: string;
  durasi: number;
}
