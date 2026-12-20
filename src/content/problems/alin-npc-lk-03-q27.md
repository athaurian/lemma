---
id: "alin-npc-lk-03-q27"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 3 - Determinan (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-03"
question_number: 27
question_label: "D"
points: null
language: "id"
topics:
  - "determinants"
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-npc-lk-03-q27.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK3/LK03_Determinan_Rev01_Sep2025.pdf (p. 9-10)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The starter code and sample output are behind a link in the source and are not in the archive, so the solution supplies a complete standalone implementation."
---

## Problem

Topik 3: Determinan

Memecahkan SPL dengan Determinan

Pada Topik 1, kita telah mempelajari cara menyelesaikan Sistem Persamaan Linear (SPL) menggunakan metode Eliminasi Gauss-Jordan, yaitu dengan menerapkan Operasi Baris Elementer untuk mengubah matriks koefisien menjadi bentuk matriks identitas. Pada topik ini, kita akan membahas dua metode lain yang juga dapat digunakan untuk menyelesaikan SPL, yaitu Aturan Cramer dan Metode Invers Matriks. Aturan Cramer menyelesaikan SPL dengan menghitung determinan matriks yang dapat dihitung dengan Metode Kofaktor atau Metode Kombinatorik. Sementara itu, metode Invers Matriks menyelesaikan SPL dengan menghitung invers matriks menggunakan metode adjoint, lalu mengalikannya dengan vektor hasil.

Deskripsi Soal

Program ini dirancang agar pengguna dapat memasukkan sendiri SPL berbentuk matriks persegi berukuran $n \times n$ beserta vektor hasil berukuran $n \times 1$. Setelah memasukkan SPL, pengguna diberikan opsi untuk memilih metode penyelesaian:

1. Menggunakan Aturan Cramer:
   - Menghitung determinan matriks menggunakan metode kofaktor atau metode kombinatorik
   - Menggunakan hasil determinan untuk mencari solusi SPL
2. Menggunakan Invers Matriks:
   - Menghitung invers matriks dengan metode adjoint
   - Mengalikan invers matriks dengan vektor hasil untuk mendapatkan solusi SPL

Ketentuan Program

1. Input program berupa matriks koefisien ($n \times n$) dan vektor hasil ($n \times 1$).
2. Jika determinan matriks bernilai nol, program akan menampilkan pesan bahwa SPL tidak memiliki solusi unik.
3. Program akan berjalan dalam mode loop, sehingga pengguna dapat memasukkan SPL baru tanpa menjalankan ulang program.
4. Program akan berhenti jika pengguna memilih opsi keluar.

Kode yang harus Anda lengkapi beserta contoh keluaran dari kode ada pada tautan berikut ini.

Tugas Anda

1\. Lengkapi kode Python yang telah diberikan untuk menyelesaikan SPL dengan:
   - Aturan Cramer (implementasikan perhitungan determinan dengan metode kofaktor dan kombinatorik)
   - Metode Invers Matriks (gunakan metode adjoint)
2\. Pastikan kode dapat:
   - Menghitung determinan matriks dengan benar
   - Menyelesaikan SPL menggunakan kedua metode di atas
3\. Buat laporan singkat yang menjawab pertanyaan-pertanyaan berikut:
   1. Apakah Aturan Cramer selalu dapat digunakan? Jika tidak, dalam kondisi apa metode ini gagal?
   2. Jika SPL yang sama diselesaikan dengan menggunakan metode Invers Matriks, apakah hasil yang diperoleh selalu sama?
   3. Manakah metode yang lebih efisien antara Aturan Cramer dengan metode Invers Matriks untuk mencari penyelesaian SPL yang berukuran besar? Jelaskan alasannya!

## Hint

Cramer uses $x_i = \det(A_i)/\det(A)$, so it only works when $\det(A) \neq 0$. The adjoint inverse is $A^{-1} = \operatorname{adj}(A)/\det(A)$, and both methods fail exactly when $\det(A) = 0$.

## Solution

Both methods rest on the same determinant. Aturan Cramer uses $x_i = \det(A_i)/\det(A)$, where $A_i$ is $A$ with column $i$ replaced by $b$, and the inverse method uses $A^{-1} = \operatorname{adj}(A)/\det(A)$ followed by $x = A^{-1}b$. Both are defined only when $\det(A) \neq 0$.

A complete implementation (no NumPy or SymPy) follows.

```python
from itertools import permutations


def det_cofactor(m):
    """Determinant by cofactor expansion along the first row."""
    n = len(m)
    if n == 1:
        return m[0][0]
    if n == 2:
        return m[0][0] * m[1][1] - m[0][1] * m[1][0]
    total = 0
    for j in range(n):
        if m[0][j] == 0:
            continue
        minor = [row[:j] + row[j + 1:] for row in m[1:]]
        total += (-1) ** j * m[0][j] * det_cofactor(minor)
    return total


def det_combinatorial(m):
    """Determinant as the sum of signed elementary products."""
    n = len(m)
    total = 0
    for sigma in permutations(range(n)):
        inversions = sum(1 for i in range(n) for j in range(i + 1, n) if sigma[i] > sigma[j])
        product = 1
        for i in range(n):
            product *= m[i][sigma[i]]
        total += (-1) ** inversions * product
    return total


def adjugate(m):
    """Adjugate: transpose of the cofactor matrix."""
    n = len(m)
    cof = [[0] * n for _ in range(n)]
    for i in range(n):
        for j in range(n):
            minor = [row[:j] + row[j + 1:] for k, row in enumerate(m) if k != i]
            cof[i][j] = (-1) ** (i + j) * det_cofactor(minor)
    return [[cof[j][i] for j in range(n)] for i in range(n)]


def solve_cramer(m, b, det=det_cofactor):
    d = det(m)
    if d == 0:
        return None
    xs = []
    for i in range(len(m)):
        mi = [row[:i] + [b[k]] + row[i + 1:] for k, row in enumerate(m)]
        xs.append(det(mi) / d)
    return xs


def solve_inverse(m, b):
    d = det_cofactor(m)
    if d == 0:
        return None
    adj = adjugate(m)
    return [sum(adj[i][j] * b[j] for j in range(len(b))) / d for i in range(len(m))]


def read_matrix(n, label):
    print(label)
    return [[float(x) for x in input(f"row {i + 1}: ").split()] for i in range(n)]


def main():
    while True:
        n = int(input("n (0 to quit): "))
        if n == 0:
            break
        a = read_matrix(n, "coefficient matrix A")
        b = [float(x) for x in input("vector b: ").split()]
        d = det_cofactor(a)
        if d == 0:
            print("SPL tidak memiliki solusi unik (det A = 0).")
            continue
        method = input("method: 1 Cramer-cofactor, 2 Cramer-combinatorial, 3 Inverse: ")
        if method == "1":
            x = solve_cramer(a, b, det_cofactor)
        elif method == "2":
            x = solve_cramer(a, b, det_combinatorial)
        else:
            x = solve_inverse(a, b)
        print("solution:", x)


if __name__ == "__main__":
    main()
```

**Report answers.**

1. Aturan Cramer is not always applicable. It requires $A$ to be square and $\det(A) \neq 0$. When $\det(A) = 0$ it fails, because the system then has either no solution or infinitely many, and the formula $x_i = \det(A_i)/\det(A)$ divides by zero.

2. Yes. When $\det(A) \neq 0$ both methods return the same unique solution, since $x = A^{-1}b$ and $x_i = \det(A_i)/\det(A)$ are two algebraic forms of that same solution. In a floating-point implementation they can differ slightly in the last decimals because of rounding.

3. For large $n$ both are inefficient compared with Gauss elimination, which is $O(n^3)$. Aturan Cramer needs $n + 1$ determinants of $n \times n$ matrices. The inverse method needs one determinant plus $n^2$ cofactors of $(n - 1) \times (n - 1)$ matrices for the adjugate, but once $A^{-1}$ is computed, many right-hand sides $b$ can be solved with an $O(n^2)$ product each. With naive cofactor or combinatorial determinants both methods cost a factorial multiple of $n$, and Aturan Cramer is generally regarded as the less efficient choice for a single large system because every component of the solution needs a fresh determinant. Neither method is recommended for large numerical systems.
