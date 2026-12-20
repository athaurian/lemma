---
id: "alin-npc-lk-02-q17"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 2 - Aljabar Matriks, Determinan, Vektor pada Bidang dan Ruang & Ruang Vektor Umum (Aljabar Linear CSGE602012, Genap 2025/2026)"
paper_slug: "alin-npc-lk-02-2025-genap"
question_number: 17
question_label: "D"
points: 25
language: "id"
topics:
  - "linear-systems"
  - "determinants"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK2/LK2_AljabarMatriks_Determinan_VektorBidangRuang_RVU_Rev03_Maret2026.pdf (pp. 6-8)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Programming case study. The reference implementation in the solution was executed with pipeline/.venv/bin/python and its outputs were checked against SymPy."
---

## Problem

Topik 2: Aljabar Matriks dan Determinan

RGB Calibration Equation Solver: Implementasi Algoritma Determinan untuk Menyelesaikan SPL

Pada Lembar Kerja sebelumnya, Anda telah membantu seorang graphics engineer di Kak Alin Tech Solutions dalam merekonstruksi nilai warna RGB asli dari sinyal warna campuran menggunakan Sistem Persamaan Linear (SPL). Pada kasus tersebut, Anda merekonstruksi nilai RGB dengan algoritma eliminasi gauss-jordan.

Dalam praktik nyata di bidang computer science dan engineering, permasalahan serupa tidak hanya muncul pada pemrosesan warna, tetapi juga pada berbagai sistem lain, seperti kalibrasi sensor, pemrosesan sinyal, sistem kontrol, dan data transformation.

Pada topik ini, kita akan membahas dua metode lain yang juga dapat digunakan untuk menyelesaikan SPL, yaitu Aturan Cramer dan Metode Invers Matriks. Aturan Cramer menyelesaikan SPL dengan menghitung determinan matriks yang dapat dihitung dengan Metode Kofaktor atau Metode Kombinatorik. Sementara itu, metode Invers Matriks menyelesaikan SPL dengan menghitung invers matriks menggunakan metode adjoint, lalu mengalikannya dengan vektor hasil.

Deskripsi Soal

Saat ini, tim engineering di Kak Alin Tech Solutions ingin melangkah lebih jauh. Mereka tidak hanya ingin menyelesaikan satu SPL tertentu, tetapi juga ingin membangun sebuah modul komputasi umum.

Berbeda dengan tugas sebelumnya yang lebih menekankan pada pemodelan konteks warna, kali ini fokus utama terletak pada implementasi algoritma determinan dan penyelesaian SPL secara umum. Program yang Anda bangun harus bersifat umum untuk matriks persegi berordo $n$.

Anda diminta untuk merancang Program agar pengguna dapat memasukkan sendiri SPL berbentuk matriks persegi berukuran $n \times n$ beserta vektor hasil berukuran $n \times 1$. Setelah memasukkan SPL, pengguna diberikan opsi untuk memilih metode penyelesaian:

1. Menggunakan Aturan Cramer:
   - Menghitung determinan matriks menggunakan metode kofaktor atau metode kombinatorik.
   - Menggunakan hasil determinan untuk mencari solusi SPL.
2. Menggunakan Invers Matriks:
   - Menghitung invers matriks dengan metode adjoint.
   - Mengalikan invers matriks dengan vektor hasil untuk mendapatkan solusi SPL.

Ketentuan Program

1. Input program berupa matriks koefisien ($n \times n$) dan vektor hasil ($n \times 1$).
2. Jika determinan matriks bernilai nol, program akan menampilkan pesan bahwa SPL tidak memiliki solusi unik.
3. Program akan berjalan dalam mode loop, sehingga pengguna dapat memasukkan SPL baru tanpa menjalankan ulang program.
4. Program akan berhenti jika pengguna memilih opsi keluar.

Kode yang harus anda lengkapi dan contoh keluaran dari kode dapat Anda lihat pada link berikut ini.

Tugas Anda

1. Lengkapi kode Python yang telah diberikan untuk menyelesaikan SPL dengan:
   - Aturan Cramer (implementasikan perhitungan determinan dengan metode kofaktor dan kombinatorik)
   - Metode Invers Matriks (gunakan metode adjoint)
2. Pastikan kode dapat:
   - Menghitung determinan matriks dengan benar
   - Menyelesaikan SPL menggunakan kedua metode di atas

## Hint

Split the program into small functions:

- a Laplace determinant.
- a permutation determinant.
- an adjoint.
- an inverse.
- a Cramer solver.

Every menu action then reduces to a few function calls, and the $\det = 0$ guard handles the non-unique case.

## Solution

Design:
- `det_cofactor(M)` computes the determinant by Laplace expansion along the first row, recursively.
- `det_combinatorial(M)` sums over all permutations of the column indices, multiplying the entries and weighting by the sign (parity of the number of inversions).
- `adjoint(M)` builds the cofactor matrix and transposes it.
- `inverse_adjoint(M)` returns `None` when $\det(M) = 0$, otherwise $\operatorname{adj}(M)/\det(M)$.
- `cramer(A, b, det)` returns `None` when $\det(A) = 0$, otherwise replaces one column at a time and divides the determinants.
- `main()` runs the input and menu loop and stops on the exit option.

Reference implementation (Python):

```python
from itertools import permutations


def det_cofactor(M):
    """Laplace expansion along the first row."""
    n = len(M)
    if n == 1:
        return M[0][0]
    total = 0
    for j in range(n):
        minor = [row[:j] + row[j + 1:] for row in M[1:]]
        total += (-1) ** j * M[0][j] * det_cofactor(minor)
    return total


def det_combinatorial(M):
    """Sum over all permutations with the sign of each permutation."""
    n = len(M)
    total = 0
    for perm in permutations(range(n)):
        inversions = sum(
            1 for i in range(n) for j in range(i + 1, n) if perm[i] > perm[j]
        )
        product = 1
        for i, j in enumerate(perm):
            product *= M[i][j]
        total += (-1) ** inversions * product
    return total


def cofactor_matrix(M):
    n = len(M)
    C = [[0] * n for _ in range(n)]
    for i in range(n):
        for j in range(n):
            minor = [row[:j] + row[j + 1:] for k, row in enumerate(M) if k != i]
            C[i][j] = (-1) ** (i + j) * det_cofactor(minor)
    return C


def adjoint(M):
    C = cofactor_matrix(M)
    n = len(M)
    return [[C[j][i] for j in range(n)] for i in range(n)]


def inverse_adjoint(M):
    d = det_cofactor(M)
    if d == 0:
        return None
    adj = adjoint(M)
    n = len(M)
    return [[adj[i][j] / d for j in range(n)] for i in range(n)]


def cramer(A, b, det=det_cofactor):
    d = det(A)
    if d == 0:
        return None
    n = len(A)
    x = []
    for i in range(n):
        Ai = [row[:] for row in A]
        for r in range(n):
            Ai[r][i] = b[r]
        x.append(det(Ai) / d)
    return x


def solve_inverse(A, b):
    inv = inverse_adjoint(A)
    if inv is None:
        return None
    n = len(A)
    return [sum(inv[i][j] * b[j] for j in range(n)) for i in range(n)]


def read_matrix(n):
    return [[float(input(f"A[{i + 1}][{j + 1}] = ")) for j in range(n)] for i in range(n)]


def main():
    while True:
        n = int(input("Ordo matriks n: "))
        A = read_matrix(n)
        b = [float(input(f"b[{i + 1}] = ")) for i in range(n)]
        print("Metode: 1) Cramer-kofaktor 2) Cramer-kombinatorik 3) Invers-adjoint 4) Keluar")
        choice = input("Pilih: ")
        if choice == "4":
            break
        if choice == "1":
            x = cramer(A, b, det_cofactor)
        elif choice == "2":
            x = cramer(A, b, det_combinatorial)
        elif choice == "3":
            x = solve_inverse(A, b)
        else:
            print("Pilihan tidak valid.")
            continue
        if x is None:
            print("SPL tidak memiliki solusi unik (det = 0).")
        else:
            print("Solusi:", x)


if __name__ == "__main__":
    main()
```

Checks with the LK2 matrix $A = \begin{bmatrix} 2 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 2 & 3 \end{bmatrix}$ and $b = \begin{bmatrix} 3 \\ 2 \\ 2 \end{bmatrix}$:
- $\det(A) = 1$ by both determinant functions.
- Cramer (cofactor), Cramer (combinatorial), and the adjoint inverse all return $(1, 2, -1)$, which satisfies $Ax = b$.

For the system of $B3$f, both methods return $(136/55, -141/55, -74/11)$, and for a singular matrix such as $\begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$ every solver returns `None`.
