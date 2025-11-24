// Base Types
export interface BaseEntity {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
}

export interface User extends BaseEntity {
  email: string;
  name: string;
  role: "admin" | "superadmin" | "member";
  isActive: boolean;
  lastLogin?: Date;
  avatar?: string;
}

export interface Member extends BaseEntity {
  nik: string;
  nama: string;
  tempatLahir: string;
  tanggalLahir: Date;
  alamat: string;
  pekerjaan: string;
  telepon: string;
  email?: string;
  nomorAnggota: string;
  tanggalDaftar: Date;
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
  member?: Member; // Populated data
  nominal: number;
  tenor: number; // dalam bulan
  margin: number; // persentase per tahun
  angsuranPerBulan: number;
  tanggalPencairan: Date;
  tanggalJatuhTempo: Date;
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
  tanggalBayar: Date;
  denda: number;
  status: "paid" | "unpaid" | "late";
  keterangan?: string;
}

export interface Simpanan extends BaseEntity {
  memberId: string;
  member?: Member; // Populated data
  jenis: "biasa" | "hari_raya" | "sukarela";
  nominal: number;
  tanggal: Date;
  tipe: "setoran" | "penarikan";
  saldoAkhir: number;
  targetHariRaya?: Date;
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
  tanggal: Date;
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
  changes: any;
  ipAddress?: string;
  userAgent?: string;
}

// State Types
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

export interface LaporanState {
  neraca: LaporanNeraca | null;
  labaRugi: LaporanLabaRugi | null;
  cashflow: LaporanCashflow | null;
  loading: boolean;
  error: string | null;
  periode: {
    start: Date;
    end: Date;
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

// Form Types
export interface MemberFormData {
  nik: string;
  nama: string;
  tempatLahir: string;
  tanggalLahir: string;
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
  tanggalPencairan: string;
  keterangan?: string;
}

export interface SimpananFormData {
  memberId: string;
  jenis: "biasa" | "hari_raya" | "sukarela";
  nominal: number;
  tipe: "setoran" | "penarikan";
  tanggal: string;
  targetHariRaya?: string;
  setoranBulanan?: number;
  keterangan?: string;
}

export interface AngsuranFormData {
  pinjamanId: string;
  nominal: number;
  denda: number;
  tanggalBayar: string;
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
