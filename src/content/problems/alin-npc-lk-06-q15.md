---
id: "alin-npc-lk-06-q15"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 6 - Nilai dan Vektor Eigen (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-06"
question_number: 15
question_label: "D"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK6/LK06_NVE_Rev01_Nov2025.pdf (p. 9-14)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The starter code, the sample output, and the ipynb questions are distributed through links outside the PDF, so they are not part of the transcription."
  - "Figure 1 (PCA illustration) and the expected-output screenshots on page 14 are images and are not embedded."
---

## Problem

D. Kerjakan Soal Studi Kasus di Bawah ini

Topik 7: Nilai dan Vektor Eigen

Principal Component Analysis

Dalam banyak kasus analisis data, setiap sampel biasanya memiliki banyak fitur atau kolom, misalnya tinggi, berat, usia, jumlah langkah per hari, dan sebagainya. Semakin banyak fitur yang dimiliki sebuah dataset, semakin sulit kita memahami pola di dalamnya. Selain itu, terlalu banyak fitur dapat membuat proses analisis menjadi rumit, visualisasi menjadi tidak mungkin, dan model pembelajaran mesin bekerja lebih lambat atau bahkan kurang akurat karena adanya fitur yang saling tumpang tindih atau tidak terlalu penting.

Untuk mengatasi masalah tersebut, kita membutuhkan teknik yang dapat menyederhanakan data tanpa menghilangkan informasi penting. Salah satu teknik yang paling banyak digunakan adalah Principal Component Analysis (PCA).

Principal Component Analysis (PCA) merupakan metode reduksi dimensi yang bertujuan mengurangi jumlah fitur dalam data sambil tetap mempertahankan sebagian besar variasi atau informasi penting yang ada. PCA bekerja dengan mencari arah-arah khusus dalam data yang memiliki variasi terbesar. Arah inilah yang disebut principal components. Dengan menggunakan komponen-komponen utama tersebut, data kemudian diproyeksikan ke ruang berdimensi lebih rendah sehingga lebih mudah dianalisis dan divisualisasikan.

Walaupun konsep PCA berhubungan dengan nilai eigen dan vektor eigen, secara sederhana PCA dapat dipahami sebagai proses merangkum fitur-fitur yang mirip atau saling berkaitan menjadi fitur baru yang lebih ringkas dan informatif.

PCA dapat digunakan untuk berbagai tujuan, di antaranya:

- Visualisasi data berdimensi tinggi dalam bentuk 2D atau 3D
- Reduksi dimensi untuk mengurangi kompleksitas perhitungan model
- Ekstraksi fitur penting sebagai input untuk analisis atau model lanjutan
- Menghilangkan noise atau informasi yang tidak relevan pada data

Pada tugas ini, Anda diminta mengimplementasikan algoritma Principal Component Analysis (PCA) dari awal menggunakan Python (lengkapi setiap bagian yang ditandai #TODO). Tujuan dari implementasi ini adalah untuk memberikan pemahaman yang lebih konkret mengenai bagaimana PCA bekerja, tidak hanya dari sisi teori, tetapi juga dari sisi komputasinya. Seluruh tahapan PCA, mulai dari standardisasi data, perhitungan matriks kovarian, hingga proyeksi ke dimensi lebih rendah, direalisasikan dalam bentuk beberapa fungsi yang harus dilengkapi pada template kode yang telah disediakan.

Algoritma PCA

Berikut adalah langkah-langkah utama dalam algoritma PCA:

1. Misalkan kita memiliki data matriks $X \in \mathbb{R}^{n \times d}$, dengan $n$ adalah banyak sampel (baris) dan $d$ adalah banyak fitur (kolom). Setiap baris $x^{(a)} \in \mathbb{R}^{d}$ merupakan sebuah vektor fitur

2. Standardisasi Data

Sebelum menerapkan PCA, setiap fitur dalam data perlu distandardisasi agar berada pada skala yang sama. Hal ini penting karena PCA sangat sensitif terhadap perbedaan skala: fitur dengan nilai besar dapat "mendominasi" perhitungan komponen utama, sehingga hasil PCA menjadi bias.

Standardisasi dilakukan dengan menghitung rata-rata dan simpangan baku untuk setiap fitur. Jika $X_{ij}$ adalah nilai fitur ke-$j$ pada sampel ke-$i$, maka:

$$\mu_j = \frac{1}{n}\sum_{i=1}^{n} X_{ij} \qquad \sigma_j = \sqrt{\frac{1}{n-1}\sum_{i=1}^{n}(X_{ij} - \mu_j)^2}$$

Setelah mendapatkan nilai rata-rata dan simpangan baku, setiap fitur distandardisasi menggunakan rumus:

$$Z_{ij} = \frac{(X_{ij} - \mu_j)}{\sigma_j}$$

Secara matriks, proses ini dapat dituliskan sebagai:

$$Z = \frac{X - \mu}{\sigma}$$

Dengan demikian, $Z$ menjadi matriks data yang yang sudah terstandardisasi, yaitu data dengan mean = 0 dan standar deviasi = 1 untuk setiap fiturnya. Data dalam bentuk ini memastikan bahwa semua fitur berkontribusi secara seimbang pada proses PCA.

Tahapan standardisasi ini diimplementasikan dalam fungsi standardize(X), yang memanggil mean(col) dan std(col) untuk menghitung $\mu_j$ dan $\sigma_j$.

3. Menghitung Matriks Kovarian

Setelah data distandardisasi, langkah berikutnya adalah menghitung matriks kovarian. Matriks ini menggambarkan bagaimana setiap fitur saling berhubungan: apakah dua fitur cenderung naik bersama, turun bersama, atau tidak memiliki hubungan yang jelas.

Jika $Z \in \mathbb{R}^{n \times d}$ adalah data terstandarisasi, maka matriks kovarian dihitung sebagai:

$$C = \frac{1}{n-1} Z^T Z \in \mathbb{R}^{d \times d}$$

Hasil $C$ adalah matriks berukuran $d \times d$ yang berisi nilai kovarian antar-fitur. Matriks ini kemudian menjadi dasar utama dalam proses PCA karena pola variasi terbesar dalam data akan terlihat jelas melalui kovarian antar-fitur tersebut.

Tahapan ini diimplementasikan dalam fungsi cov_matrix(X), yang menggunakan transpose(matrix) untuk memperoleh $Z^T$.

4. Menghitung Eigenvalue dan Eigenvector

Langkah berikutnya adalah melakukan dekomposisi terhadap matriks kovarian untuk mendapatkan eigenvalue dan eigenvector. Proses ini mencari vektor-vektor khusus yang menunjukkan arah variasi terbesar dalam data (eigenvector) dan seberapa besar variasi yang dijelaskan oleh arah tersebut (eigenvalue).

Secara matematis, kita mencari solusi dari: $Cv_j = \lambda_j v_j$ untuk setiap $j = 1, 2, \dots, d$ di mana $\lambda_j$ adalah eigenvalue dan $v_j$ adalah eigenvector (komponen utama/principal component). Eigenvalue menunjukkan besar variasi yang dapat dijelaskan oleh setiap komponen. Semakin besar nilai $\lambda_{ij}$, semakin penting komponen tersebut dalam menjelaskan pola dalam data.

Tahapan ini diimplementasikan dalam fungsi compute_eigenvectors_and_values(C), yang menghasilkan daftar eigenvalue dan eigenvector yang telah diurutkan menurun.

5. Mengurutkan dan Memilih Komponen Utama

Setelah memperoleh seluruh pasangan eigenvalue-eigenvector, langkah selanjutnya adalah mengurutkan eigenvalue dari yang terbesar ke yang terkecil:

$$\lambda_1 \ge \lambda_2 \ge \cdots \ge \lambda_d$$

Kemudian dipilih $k$ eigenvector teratas (yang memiliki eigenvalue terbesar) sebagai matriks proyeksi:

$$W \in \mathbb{R}^{d \times k}$$

Komponen utama teratas ini adalah komponen yang mempertahankan informasi paling penting dari data awal. Dengan memilih komponen bernilai tinggi, kita dapat melakukan reduksi dimensi dengan tetap mempertahankan sebagian besar variasi di dalam data.

Tahapan ini juga diimplementasikan dalam fungsi compute_eigenvectors_and_values(C) karena fungsi ini mengembalikan eigenvector yang sudah terurut berdasarkan nilai eigennya.

6. Memproyeksikan Data ke Dimensi yang Lebih Rendah

Setelah memilih $k$ komponen utama, langkah terakhir adalah memproyeksikan data terstandarisasi $Z$ ke ruang baru yang memiliki dimensi lebih rendah daripada jumlah fitur awal.

Untuk melakukan proyeksi ini, data $Z$ dikalikan dengan matriks proyeksi $W$, yang berisi $k$ eigenvector teratas:

$$Z_{proj} = ZW \in \mathbb{R}^{n \times k}$$

Hasil dari $Z_{proj}$ adalah representasi baru dari data awal, tetapi dalam ruang berdimensi $k$ yang lebih kecil. Walaupun dimensinya berkurang, data ini tetap mempertahankan sebagian besar informasi penting, karena komponen utama yang digunakan adalah komponen dengan variasi terbesar dalam data asli. Representasi berdimensi rendah inilah yang kemudian digunakan untuk visualisasi, pemodelan, atau analisis lebih lanjut.

Tahapan ini diimplementasikan dalam fungsi project_data(X, components), yang mengalikan matriks data dengan komponen utama yang dipilih.

Grafik varian kumulatif dan plot 2D hasil PCA dapat divisualisasikan menggunakan: plot_cummulative_variance(eig_vals) dan plot_projection(X_proj).

Ketentuan Program

1. Anda diperbolehkan menggunakan library NumPy, SymPy, atau library numerik lainnya.
2. Seluruh kode harus dapat dijalankan di Python 3 tanpa error dan disertai dokumentasi singkat.

Kode yang harus Anda lengkapi beserta contoh keluaran dari kode ada pada tautan berikut ini.

Contoh Keluaran yang Diharapkan

Tugas Anda

1. Lengkapi kode Python yang telah diberikan
2. Menjawab pertanyaan singkat yang tersedia di file .ipynb terkait dengan implementasi

## Hint

Work function by function: standardize each column with the sample standard deviation, form the covariance matrix as $\frac{1}{n-1}Z^TZ$, then use a symmetric eigensolver and sort the eigenvalues in decreasing order before projecting.

## Solution

The task is to fill in the PCA pipeline. A consistent implementation uses the sample standard deviation (divisor $n-1$), which matches the covariance formula $C = \frac{1}{n-1}Z^TZ$.

**Helpers.** For a column $col$ of length $n$:

- $\operatorname{mean}(col) = \frac{1}{n}\sum_i col_i$.
- $\operatorname{std}(col) = \sqrt{\frac{1}{n-1}\sum_i (col_i - \operatorname{mean}(col))^2}$.

**standardize(X).** For each column $j$, compute $\mu_j = \operatorname{mean}(X[:,j])$ and $\sigma_j = \operatorname{std}(X[:,j])$, then set $Z_{ij} = (X_{ij} - \mu_j)/\sigma_j$. Afterwards each column has mean $0$ and sample standard deviation $1$. A zero-variance column has $\sigma_j = 0$ and carries no information, so it should be skipped or set to $0$ to avoid division by zero.

**cov_matrix(X).** Standardize first, then compute $C = \frac{1}{n-1}Z^TZ$. The result is a $d \times d$ symmetric positive semidefinite matrix.

**compute_eigenvectors_and_values(C).** Because $C$ is symmetric, use \`np.linalg.eigh\`, which returns real eigenvalues and orthonormal eigenvectors. Sort the eigenvalues in decreasing order and reorder the columns of the eigenvector matrix the same way. The $j$-th eigenvector is the $j$-th principal component, and $\lambda_j / \sum_i \lambda_i$ is the fraction of the total variance it explains.

**project_data(X, components).** Standardize $X$ and multiply: $Z_{proj} = ZW$, where the columns of $W$ are the selected principal components.

Reference implementation:

```python
import numpy as np

def mean(col):
    return sum(col) / len(col)

def std(col):
    m = mean(col)
    return (sum((x - m) ** 2 for x in col) / (len(col) - 1)) ** 0.5

def standardize(X):
    X = np.asarray(X, dtype=float)
    Z = np.empty_like(X)
    for j in range(X.shape[1]):
        mu, sd = mean(X[:, j]), std(X[:, j])
        Z[:, j] = (X[:, j] - mu) / sd if sd != 0 else 0.0
    return Z

def transpose(M):
    return [[M[i][j] for i in range(len(M))] for j in range(len(M[0]))]

def cov_matrix(X):
    Z = standardize(X)
    return (Z.T @ Z) / (Z.shape[0] - 1)

def compute_eigenvectors_and_values(C):
    vals, vecs = np.linalg.eigh(C)
    order = np.argsort(vals)[::-1]
    return vals[order], vecs[:, order]

def project_data(X, components):
    return standardize(X) @ components
```

Sanity check: for two standardized features the covariance matrix is $C = \begin{bmatrix} 1 & \rho \\ \rho & 1 \end{bmatrix}$, whose eigenvalues are $1+\rho$ and $1-\rho$, with eigenvectors $(1,1)/\sqrt{2}$ and $(1,-1)/\sqrt{2}$. Projecting onto the first component keeps the direction of maximal variance. The cumulative variance plot is the running sum of $\lambda_j/\sum_i \lambda_i$ over the sorted eigenvalues.

The ipynb questions are distributed with the starter code outside the PDF and are not available here.
