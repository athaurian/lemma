---
id: "alin-npc-lk-02-q30"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 2 - Aljabar Matriks (Aljabar Linear CSGE602012, Gasal 2025/2026)"
paper_slug: "alin-npc-lk-02-2025-gasal"
question_number: 13
question_label: "D"
language: "id"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK2/LK02_AljabarMatriks_Rev02_Sep2025.pdf (pp. 12-15)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The statement transcribes the Tugas Anda section (pp. 12-15). Pages 7-11 are Hill Cipher exposition (terms, modular inverse and a worked text example) that the task restates where it is needed."
  - "Programming case study. The reference implementation was executed with pipeline/.venv/bin/python on synthetic grayscale images with even and odd pixel counts and round-tripped exactly."
---

## Problem

Topik 2: Aljabar Matriks

Sistem Kriptografi Berbasis Matriks

Tugas Anda

Buat program Python yang dapat mengenkripsi dan mendekripsi citra menggunakan Hill Cipher. Program ini bekerja dalam mode menu interaktif dengan empat opsi utama: Enkripsi, Dekripsi, Ganti Key, dan Keluar. Program akan terus berjalan hingga pengguna memilih opsi Keluar.

Kita akan mulai dengan mendefinisikan fungsi `mod_inverse(a, m)` yang berfungsi untuk menghitung invers modular dalam modulo 256.

Sebagai contoh, fungsi `mod_inverse(a, m)` dapat dijalankan dan menghasilkan output sebagai berikut: [contoh keluaran berupa gambar pada sumber]

Karena $(9 \times 3) \bmod 26 = 1$, maka invers dari 9 dalam modulo 26 adalah 3. Jika tidak ada invers modular dalam modulo 26, maka fungsi akan mengembalikan None.

Terdapat empat fungsionalitas utama dari program ini:

1. Inisialisasi Key Matrix
   - Pada awal program, pengguna diminta untuk memasukkan 4 angka dalam rentang 0-255
   - Angka-angka tersebut akan dikonversi menjadi key matrix berukuran 2x2
   - Program memeriksa apakah key matrix memiliki invers modulo 256 dengan fungsi `matrix_inverse_mod256(K)`
   - Jika key matrix tidak invertible, pengguna akan diminta untuk memasukkan key matrix lain
2. Enkripsi (`encrypt_image(K, image)`)
   Jika pengguna memilih menu Enkripsi, program akan:
   - Meminta nama file citra yang akan dienkripsi
   - Jika jumlah piksel tidak sesuai ukuran blok (misalnya ganjil untuk key matrix 2x2), program akan menambahkan padding berupa null byte pada piksel terakhir
   - Mengubah citra menjadi array numpy grayscale
   - Memroses citra dalam blok piksel sesuai ukuran key matrix
   - Mengalikan setiap blok piksel dengan key matrix, lalu hasilnya diambil mod 256
   - Menghasilkan citra terenkripsi (cipher image) dan menyimpannya dengan nama file baru, misalnya encrypted.png
3. Dekripsi (`decrypt_image(K_inv, image)`)
   Jika pengguna memilih menu Dekripsi, program akan:
   - Menghitung invers dari key matrix dalam aritmetika modular 256 dengan fungsi `matrix_inverse_mod256(K)`
     - Catatan: Dalam Hill Cipher, kita bekerja pada aritmetika modular, bukan dalam bilangan real. TIDAK ADA operasi pembagian dalam aritmetika modular, sehingga kita tidak bisa menggunakan $1/\det(A)$. Oleh karena itu, sebagai gantinya kita perlu mencari invers modular dari determinan dalam modulo 256, bukan dengan operasi pembagian biasa. Jika tidak ada invers modular, maka fungsi akan mengembalikan None
   - Mengubah cipher image menjadi array numpy grayscale
   - Memroses citra terenkripsi dalam blok piksel sesuai ukuran key matrix
   - Mengalikan setiap blok piksel dengan invers key matrix (mod 256)
   - Menghasilkan citra hasil dekripsi yang identik dengan citra asli dan menyimpannya sebagai file baru, misalnya decyrpted.png
4. Ganti Key (`get_key_matrix()`)
   Jika pengguna memilih menu Ganti Key, program akan:
   - Meminta pengguna memasukkan 4 angka baru untuk membentuk key matrix $2 \times 2$
   - Memeriksa validitas key matrix menggunakan `matrix_inverse_mod256(K)`. Jika tidak invertible, pengguna harus memasukkan key matrix lain
5. Keluar
   Jika pengguna memilih menu Keluar, program akan berhenti.

Mahasiswa tidak diperbolehkan mengimport library lain selain yang telah disediakan pada bagian atas program.

Untuk mengerjakan tugas ini, silakan mengacu pada template dan file gambar yang telah disediakan pada tautan berikut.

Untuk menguji kebenaran kode yang telah Anda buat, Anda dapat memeriksa apakah citra hasil dekripsi merupakan versi grayscale citra asli yang diberikan. Format file yang digunakan untuk hasil enkripsi dan dekripsi adalah .png, karena PNG bersifat lossless (tidak merusak data piksel). Penggunaan format lain seperti .jpg tidak disarankan, karena bersifat lossy dan dapat mengubah nilai piksel sehingga hasil dekripsi tidak akan sama dengan citra asli.

## Hint

In modulo 256 a matrix is invertible exactly when its determinant is coprime to 256, and its inverse is the adjugate times the modular inverse of the determinant. Process the flattened pixel array in blocks of two and multiply each block by the key matrix (or by the inverse key for decryption).

## Solution

Design:
- `mod_inverse(a, m)` returns the unique $x$ in $1 \ldots m-1$ with $a x \equiv 1 \pmod{m}$, or `None` when $\gcd(a, m) \neq 1$.
- `matrix_inverse_mod256(K)` computes $\det(K) \bmod 256$, returns `None` if the determinant has no inverse modulo 256, and otherwise returns $\operatorname{adj}(K) \cdot \det(K)^{-1} \bmod 256$ with $\operatorname{adj}\begin{bmatrix} a & b \\ c & d \end{bmatrix} = \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$.
- Encryption flattens the grayscale image to a pixel vector, pads it with one zero byte if its length is odd, groups it into pairs $P$ and stores $K P \bmod 256$. Decryption applies $K^{-1}$ to each block.

Reference implementation (Python, using only numpy and Pillow as provided by the template):

```python
import numpy as np
from PIL import Image

MOD = 256


def mod_inverse(a, m):
    a %= m
    for x in range(1, m):
        if (a * x) % m == 1:
            return x
    return None


def matrix_inverse_mod256(K):
    K = np.array(K, dtype=np.int64) % MOD
    det = int((K[0][0] * K[1][1] - K[0][1] * K[1][0]) % MOD)
    det_inv = mod_inverse(det, MOD)
    if det_inv is None:
        return None
    adj = np.array([[K[1][1], -K[0][1]], [-K[1][0], K[0][0]]], dtype=np.int64) % MOD
    return (adj * det_inv) % MOD


def get_key_matrix():
    while True:
        raw = input("Masukkan 4 angka key (0-255) dipisah spasi: ").split()
        K = np.array([[int(raw[0]), int(raw[1])], [int(raw[2]), int(raw[3])]])
        if matrix_inverse_mod256(K) is None:
            print("Key matrix tidak memiliki invers modulo 256. Masukkan key lain.")
        else:
            return K


def _blocks(pixels):
    if pixels.size % 2:
        pixels = np.append(pixels, 0)
    return pixels.reshape(-1, 2)


def encrypt_image(K, image):
    img = Image.open(image).convert("L")
    w, h = img.size
    pixels = np.array(img).flatten()
    encrypted = (_blocks(pixels) @ np.array(K).T) % MOD
    encrypted = encrypted.flatten().astype(np.uint8)
    out = encrypted.reshape(h, w) if encrypted.size == h * w else encrypted.reshape(1, -1)
    Image.fromarray(out).save("encrypted.png")
    print("Citra terenkripsi disimpan sebagai encrypted.png")


def decrypt_image(K_inv, image):
    img = Image.open(image).convert("L")
    w, h = img.size
    pixels = np.array(img).flatten()
    decrypted = (_blocks(pixels) @ np.array(K_inv).T) % MOD
    decrypted = decrypted.flatten().astype(np.uint8)
    out = decrypted.reshape(h, w) if decrypted.size == h * w else decrypted.reshape(1, -1)
    Image.fromarray(out).save("decrypted.png")
    print("Citra terdekripsi disimpan sebagai decrypted.png")


def main():
    K = get_key_matrix()
    while True:
        print("Menu:\n1. Enkripsi\n2. Dekripsi\n3. Ganti Key\n4. Keluar")
        choice = input("Pilih menu (1/2/3/4): ")
        if choice == "1":
            encrypt_image(K, input("Nama file citra: "))
        elif choice == "2":
            decrypt_image(matrix_inverse_mod256(K), input("Nama file citra terenkripsi: "))
        elif choice == "3":
            K = get_key_matrix()
        elif choice == "4":
            print("Terima kasih! Program selesai.")
            break
        else:
            print("Pilihan tidak valid.")


if __name__ == "__main__":
    main()
```

Checks performed with the reference code:
- `mod_inverse(9, 26) == 3` and `mod_inverse(2, 26) is None`, matching the examples in the source.
- `matrix_inverse_mod256([[3, 3], [2, 5]])` exists, while `matrix_inverse_mod256([[0, 0], [1, 1]])` returns `None`.
- For random grayscale images of size $4 \times 6$ and $5 \times 5$, decrypting the encrypted image reproduces the original pixels exactly (the odd case carries the one padding byte).

Note that when the pixel count is odd the encrypted data is stored as a single-row image, since the padded stream no longer matches the original height and width. The decrypted stream then has one extra byte that is discarded to recover the original image.
