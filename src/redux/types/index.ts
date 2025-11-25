// Base Types - Gunakan string untuk dates
export interface BaseEntity {
  id: string;
  createdAt: string; // Ubah dari Date ke string
  updatedAt: string; // Ubah dari Date ke string
  createdBy: string;
}

export interface User extends BaseEntity {
  email: string;
  name: string;
  role: "admin" | "superadmin" | "member";
  isActive: boolean;
  lastLogin?: string; // Ubah dari Date ke string
  avatar?: string;
}

export interface Member extends BaseEntity {
  nik: string;
  nama: string;
  tempatLahir: string;
  tanggalLahir: string; // Ubah dari Date ke string
  alamat: string;
  pekerjaan: string;
  telepon: string;
  email?: string;
  nomorAnggota: string;
  tanggalDaftar: string; // Ubah dari Date ke string
  status: "active" | "inactive" | "suspended";
  saldoSimpanan: number;
  totalPinjaman: number;
  fotoKtp?: string;
  namaIbuKandung: string;
  emergencyContact?: string;
}

export interface Pinjaman extends BaseEntity {
  kodePinjaman: string;
  memberId: string;
  member?: Member;
  nominal: number;
  tenor: number;
  margin: number;
  angsuranPerBulan: number;
  tanggalPencairan: string; // Ubah dari Date ke string
  tanggalJatuhTempo: string; // Ubah dari Date ke string
  status: "pending" | "approved" | "rejected" | "active" | "lunas" | "macet";
  sisaPokok: number;
  totalAngsuran: number;
  angsuranDibayar: number;
  denda: number;
  tujuanPinjaman: string;
  keterangan?: string;
}

export interface Angsuran extends BaseEntity {
  pinjamanId: string;
  angsuranKe: number;
  nominal: number;
  tanggalBayar: string; // Ubah dari Date ke string
  denda: number;
  status: "paid" | "unpaid" | "late";
  keterangan?: string;
}

export interface Simpanan extends BaseEntity {
  memberId: string;
  member?: Member;
  jenis: "biasa" | "hari_raya" | "sukarela";
  nominal: number;
  tanggal: string; // Ubah dari Date ke string
  tipe: "setoran" | "penarikan";
  saldoAkhir: number;
  targetHariRaya?: string; // Ubah dari Date ke string
  setoranBulanan?: number;
  keterangan?: string;
}

export interface LaporanNeraca {
  aset: {
    kas: number;
    piutangPinjaman: number;
    total: number;
  };
  kewajiban: {
    simpanan: number;
    total: number;
  };
  modal: number;
  tanggal: string; // Ubah dari Date ke string
  periode: string;
}

export interface LaporanLabaRugi {
  pendapatan: {
    margin: number;
    administrasi: number;
    denda: number;
    total: number;
  };
  beban: {
    operasional: number;
    gaji: number;
    lainLain: number;
    total: number;
  };
  labaBersih: number;
  periode: string;
}

export interface LaporanCashflow {
  kasAwal: number;
  kasMasuk: {
    setoran: number;
    angsuran: number;
    lainLain: number;
    total: number;
  };
  kasKeluar: {
    penarikan: number;
    operasional: number;
    lainLain: number;
    total: number;
  };
  kasAkhir: number;
  periode: string;
}

export interface AuditLog extends BaseEntity {
  action: string;
  resource: string;
  resourceId: string;
  changes: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
}

// State Types - Update juga untuk dates
export interface LaporanState {
  neraca: LaporanNeraca | null;
  labaRugi: LaporanLabaRugi | null;
  cashflow: LaporanCashflow | null;
  loading: boolean;
  error: string | null;
  periode: {
    start: string; // Ubah dari Date ke string
    end: string; // Ubah dari Date ke string
  };
}

//state
export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

export interface MemberState {
  members: Member[];
  selectedMember: Member | null;
  loading: boolean;
  error: string | null;
  filters: {
    status: string;
    search: string;
  };
}

export interface PinjamanState {
  pinjaman: Pinjaman[];
  angsuran: Angsuran[];
  selectedPinjaman: Pinjaman | null;
  loading: boolean;
  error: string | null;
  filters: {
    status: string;
    search: string;
  };
}

export interface SimpananState {
  simpanan: Simpanan[];
  saldo: number;
  loading: boolean;
  error: string | null;
  filters: {
    jenis: string;
    tipe: string;
    search: string;
  };
}

export interface UIState {
  sidebarOpen: boolean;
  modals: {
    memberForm: boolean;
    pinjamanForm: boolean;
    simpananForm: boolean;
    angsuranForm: boolean;
    confirmation: boolean;
  };
  notifications: Notification[];
  loading: {
    global: boolean;
    members: boolean;
    pinjaman: boolean;
    simpanan: boolean;
  };
}

export interface Notification {
  id: string;
  type: "success" | "error" | "warning" | "info";
  title: string;
  message: string;
  duration?: number;
  read: boolean;
}
// Form Types - Update untuk string dates
export interface MemberFormData {
  nik: string;
  nama: string;
  tempatLahir: string;
  tanggalLahir: string; // Tetap string
  alamat: string;
  pekerjaan: string;
  telepon: string;
  email?: string;
  namaIbuKandung: string;
  emergencyContact?: string;
}

export interface PinjamanFormData {
  memberId: string;
  nominal: number;
  tenor: number;
  margin: number;
  tujuanPinjaman: string;
  tanggalPencairan: string; // Tetap string
  keterangan?: string;
}

export interface SimpananFormData {
  memberId: string;
  jenis: "biasa" | "hari_raya" | "sukarela";
  nominal: number;
  tipe: "setoran" | "penarikan";
  tanggal: string; // Tetap string
  targetHariRaya?: string; // Tetap string
  setoranBulanan?: number;
  keterangan?: string;
}

export interface AngsuranFormData {
  pinjamanId: string;
  nominal: number;
  denda: number;
  tanggalBayar: string; // Tetap string
  keterangan?: string;
}

// App State
export interface AppState {
  auth: AuthState;
  members: MemberState;
  pinjaman: PinjamanState;
  simpanan: SimpananState;
  laporan: LaporanState;
  ui: UIState;
}
