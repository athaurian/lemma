---
id: "alin-npc-lk-04-q15"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Nilai dan Vektor Eigen (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-04-2025-genap"
question_number: 15
question_label: "D"
points: 20
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-npc-lk-04-q15.py"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK4/LK4_NVE_Rev01_Mei2026.pdf (p. 4-9)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The decorative PCA illustration (Gambar 1) and the expected-output screenshots are omitted because they carry no problem statement."
  - "The Python notebook template is referenced by a link in the source and is not in the archive, so the solution supplies a complete standalone implementation."
---

## Problem

**D. Kerjakan Soal Studi Kasus di Bawah ini**

Topik 7: Nilai dan Vektor Eigen

**Principal Component Analysis**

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

**Algoritma PCA**

Berikut adalah langkah-langkah utama dalam algoritma PCA:

1. Misalkan kita memiliki data matriks $X \in \mathbb{R}^{n \times d}$, dengan $n$ adalah banyak sampel (baris) dan $d$ adalah banyak fitur (kolom). Setiap baris $x^{(a)} \in \mathbb{R}^{d}$ merupakan sebuah vektor fitur

2. **Standardisasi Data**

Sebelum menerapkan PCA, setiap fitur dalam data perlu distandardisasi agar berada pada skala yang sama. Hal ini penting karena PCA sangat sensitif terhadap perbedaan skala: fitur dengan nilai besar dapat "mendominasi" perhitungan komponen utama, sehingga hasil PCA menjadi bias.

Standardisasi dilakukan dengan menghitung rata-rata dan simpangan baku untuk setiap fitur. Jika $X_{ij}$ adalah nilai fitur ke-$j$ pada sampel ke-$i$, maka:

$$\mu_{j} = \frac{1}{n}\sum_{i=1}^{n} X_{ij}, \qquad \sigma_{j} = \sqrt{\frac{1}{n-1}\sum_{i=1}^{n}(X_{ij} - \mu_{j})^{2}}$$

Setelah mendapatkan nilai rata-rata dan simpangan baku, setiap fitur distandardisasi menggunakan rumus:

$$Z_{ij} = \frac{X_{ij} - \mu_{j}}{\sigma_{j}}$$

Secara matriks, proses ini dapat dituliskan sebagai:

$$Z = \frac{X - \mu}{\sigma}$$

Dengan demikian, $Z$ menjadi matriks data yang yang sudah terstandardisasi, yaitu data dengan mean $= 0$ dan standar deviasi $= 1$ untuk setiap fiturnya. Data dalam bentuk ini memastikan bahwa semua fitur berkontribusi secara seimbang pada proses PCA.

Tahapan standardisasi ini diimplementasikan dalam fungsi `standardize(X)`, yang memanggil `mean(col)` dan `std(col)` untuk menghitung $\mu_{j}$ dan $\sigma_{j}$

3. **Menghitung Matriks Kovarian**

Setelah data distandardisasi, langkah berikutnya adalah menghitung matriks kovarian. Matriks ini menggambarkan bagaimana setiap fitur saling berhubungan: apakah dua fitur cenderung naik bersama, turun bersama, atau tidak memiliki hubungan yang jelas. Jika $Z \in \mathbb{R}^{n \times d}$ adalah data terstandarisasi, maka matriks kovarian dihitung sebagai:

$$C = \frac{1}{n-1} Z^{T}Z \in \mathbb{R}^{d \times d}$$

Hasil $C$ adalah matriks berukuran $d \times d$ yang berisi nilai kovarian antar-fitur. Matriks ini kemudian menjadi dasar utama dalam proses PCA karena pola variasi terbesar dalam data akan terlihat jelas melalui kovarian antar-fitur tersebut.

Tahapan ini diimplementasikan dalam fungsi `cov_matrix(X)`, yang menggunakan `transpose(matrix)` untuk memperoleh $Z^{T}$

4. **Menghitung Eigenvalue dan Eigenvector**

Langkah berikutnya adalah melakukan dekomposisi terhadap matriks kovarian untuk mendapatkan eigenvalue dan eigenvector. Proses ini mencari vektor-vektor khusus yang menunjukkan arah variasi terbesar dalam data (eigenvector) dan seberapa besar variasi yang dijelaskan oleh arah tersebut (eigenvalue).

Secara matematis, kita mencari solusi dari:

$$C v_{j} = \lambda_{j} v_{j} \quad \text{untuk setiap } j = 1, 2, \dots, d$$

di mana $\lambda_{j}$ adalah eigenvalue dan $v_{j}$ adalah eigenvector (komponen utama/principal component). Eigenvalue menunjukkan besar variasi yang dapat dijelaskan oleh setiap komponen. Semakin besar nilai $\lambda_{ij}$, semakin penting komponen tersebut dalam menjelaskan pola dalam data.

Tahapan ini diimplementasikan dalam fungsi `compute_eigenvectors_and_values(C)`, yang menghasilkan daftar eigenvalue dan eigenvector yang telah diurutkan menurun

5. **Mengurutkan dan Memilih Komponen Utama**

Setelah memperoleh seluruh pasangan eigenvalue-eigenvector, langkah selanjutnya adalah mengurutkan eigenvalue dari yang terbesar ke yang terkecil:

$$\lambda_{1} \ge \lambda_{2} \ge \dots \ge \lambda_{d}$$

Kemudian dipilih $k$ eigenvector teratas (yang memiliki eigenvalue terbesar) sebagai matriks proyeksi:

$$W \in \mathbb{R}^{d \times k}$$

Komponen utama teratas ini adalah komponen yang mempertahankan informasi paling penting dari data awal. Dengan memilih komponen bernilai tinggi, kita dapat melakukan reduksi dimensi dengan tetap mempertahankan sebagian besar variasi di dalam data.

Tahapan ini juga diimplementasikan dalam fungsi `compute_eigenvectors_and_values(C)` karena fungsi ini mengembalikan eigenvector yang sudah terurut berdasarkan nilai eigennya

6. **Memproyeksikan Data ke Dimensi yang Lebih Rendah**

Setelah memilih $k$ komponen utama, langkah terakhir adalah memproyeksikan data terstandarisasi $Z$ ke ruang baru yang memiliki dimensi lebih rendah daripada jumlah fitur awal.

Untuk melakukan proyeksi ini, data $Z$ dikalikan dengan matriks proyeksi $W$. Perkalian ini dilakukan karena kolom-kolom $W$ merupakan basis-basis ortonormal baru yang merepresentasikan arah dengan variansi data terbesar. Dalam PCA, setiap data point pada $Z$ akan dinyatakan ulang koordinatnya terhadap basis baru tersebut. Karena basis baru ini ortonormal, maka koordinat suatu vektor terhadap setiap basis dapat diperoleh melalui dot product antara vektor tersebut dengan masing-masing basis. Oleh karena itu, operasi $ZW$ menghasilkan representasi baru dari data, yaitu koordinat data pada ruang komponen utama.

Secara matematis, proyeksi tersebut dapat dituliskan sebagai:

$$Z_{proj} = ZW \in \mathbb{R}^{n \times k}$$

dengan $W$ berisi $k$ eigenvector teratas yang dipilih sebagai komponen utama.

Hasil dari $Z_{proj}$ adalah representasi baru dari data awal, tetapi dalam ruang berdimensi $k$ yang lebih kecil. Walaupun dimensinya berkurang, data ini tetap mempertahankan sebagian besar informasi penting, karena komponen utama yang digunakan adalah komponen dengan variasi terbesar dalam data asli. Representasi berdimensi rendah inilah yang kemudian digunakan untuk visualisasi, pemodelan, atau analisis lebih lanjut.

Tahapan ini diimplementasikan dalam fungsi `project_data(X, components)`, yang mengalikan matriks data dengan komponen utama yang dipilih

Grafik varian kumulatif dan plot 2D hasil PCA dapat divisualisasikan menggunakan: `plot_cummulative_variance(eig_vals)` dan `plot_projection(X_proj)`

**Ketentuan Program**

1. Anda diperbolehkan menggunakan library NumPy, SymPy, atau library numerik lainnya.
2. Seluruh kode harus dapat dijalankan di Python 3 tanpa error dan disertai dokumentasi singkat.

Kode yang harus Anda lengkapi beserta contoh keluaran dari kode ada pada tautan berikut ini.

**Contoh Keluaran yang Diharapkan**

**Tugas Anda**

1. Lengkapi kode Python yang telah diberikan
2. Menjawab pertanyaan singkat yang tersedia di file .ipynb terkait dengan implementasi

## Hint

Standardize each column first, then the covariance matrix is $Z^{T}Z/(n-1)$. Because it is symmetric, its eigenvectors are orthonormal, and each eigenvalue is the variance captured along its eigenvector.

## Solution

PCA rotates the data onto an orthonormal basis aligned with the directions of largest variance. The covariance matrix $C$ is symmetric and positive semidefinite, so it admits the orthogonal diagonalization

$$C = V \Lambda V^{T}, \qquad V^{T}V = I, \qquad \Lambda = \operatorname{diag}(\lambda_{1}, \dots, \lambda_{d}),$$

with $\lambda_{1} \ge \dots \ge \lambda_{d} \ge 0$.

**Why each step works.**

1. **Standardization.** For each feature $j$, subtract $\mu_{j}$ and divide by $\sigma_{j}$ (sample standard deviation, $n-1$ denominator). The resulting column has mean $0$ and standard deviation $1$, so features measured in different units contribute equally.
2. **Covariance.** $C = \frac{1}{n-1}Z^{T}Z$ has entries $C_{jk} = \frac{1}{n-1}\sum_{i} Z_{ij}Z_{ik}$, the sample covariance of features $j$ and $k$. Because $Z$ is standardized, $C_{jj} = 1$, so $C$ is the correlation matrix. It is symmetric and positive semidefinite.
3. **Eigen-decomposition.** Solving $Cv_{j} = \lambda_{j}v_{j}$ gives the principal directions. Since $C$ is symmetric, eigenvectors for different eigenvalues are orthogonal, and they can be normalized to an orthonormal set. Also $\lambda_{j} \ge 0$, because $v_{j}^{T}Cv_{j} = \lambda_{j}\|v_{j}\|^{2}$ and $v_{j}^{T}Cv_{j} = \frac{1}{n-1}\|Zv_{j}\|^{2} \ge 0$.
4. **Sorting.** Each $\lambda_{j}$ equals the sample variance of the projected data $Zv_{j}$, and the total variance is $\sum_{j}\lambda_{j} = \operatorname{trace}(C) = d$.
5. **Choosing components.** Taking the $k$ largest eigenvalues, with $W = [v_{1}\ \dots\ v_{k}]$, gives $W^{T}W = I_{k}$. The explained variance ratio of component $j$ is $\lambda_{j}/\sum_{l}\lambda_{l}$, and the cumulative ratio tells how many components are needed to retain a given share of the variance.
6. **Projection.** $Z_{proj} = ZW$ has columns that are the coordinates of each sample in the new basis, since the basis is orthonormal. The reconstruction is $Z \approx Z_{proj}W^{T}$, and the squared error is $\sum_{j>k}\lambda_{j}$ times $(n-1)$.

**Complete implementation** (the template's `#TODO` parts are filled in):

```python
"""Principal Component Analysis from scratch.

Only NumPy is used for the linear algebra. Matplotlib is imported lazily
inside the plotting helpers, so the numerical part runs without it.
"""

import numpy as np


def mean(col):
    """Arithmetic mean of a one-dimensional array."""
    return np.asarray(col, dtype=float).mean()


def std(col):
    """Sample standard deviation (n - 1 denominator)."""
    return np.asarray(col, dtype=float).std(ddof=1)


def transpose(matrix):
    """Transpose a two-dimensional array."""
    return np.asarray(matrix).T


def standardize(X):
    """Center each feature and scale it to unit variance."""
    X = np.asarray(X, dtype=float)
    n, d = X.shape
    mu = np.array([mean(X[:, j]) for j in range(d)])
    sigma = np.array([std(X[:, j]) for j in range(d)])
    return (X - mu) / sigma


def cov_matrix(X):
    """Covariance (correlation) matrix of the standardized data."""
    Z = standardize(X)
    n = Z.shape[0]
    return transpose(Z) @ Z / (n - 1)


def compute_eigenvectors_and_values(C):
    """Eigenvalues and orthonormal eigenvectors, sorted in decreasing order."""
    C = np.asarray(C, dtype=float)
    eig_vals, eig_vecs = np.linalg.eigh(C)   # ascending, orthonormal columns
    order = np.argsort(eig_vals)[::-1]
    return eig_vals[order], eig_vecs[:, order]


def project_data(X, components):
    """Project the standardized data onto the selected components."""
    Z = standardize(X)
    return Z @ np.asarray(components, dtype=float)


def plot_cummulative_variance(eig_vals):
    """Plot the cumulative explained variance ratio."""
    import matplotlib.pyplot as plt

    ratios = np.cumsum(eig_vals) / np.sum(eig_vals)
    plt.plot(range(1, len(ratios) + 1), ratios, marker="o")
    plt.xlabel("Number of principal components")
    plt.ylabel("Cumulative explained variance")
    plt.ylim(0, 1.05)
    plt.grid(True)
    plt.show()


def plot_projection(X_proj):
    """Scatter plot of the first two principal components."""
    import matplotlib.pyplot as plt

    X_proj = np.asarray(X_proj)
    plt.scatter(X_proj[:, 0], X_proj[:, 1])
    plt.xlabel("PC1")
    plt.ylabel("PC2")
    plt.axhline(0, color="gray", linewidth=0.5)
    plt.axvline(0, color="gray", linewidth=0.5)
    plt.show()


if __name__ == "__main__":
    X = np.array([
        [2.5, 2.4, 1.0],
        [0.5, 0.7, 0.3],
        [2.2, 2.9, 1.2],
        [1.9, 2.2, 0.9],
        [3.1, 3.0, 1.1],
        [2.3, 2.7, 1.4],
        [2.0, 1.6, 0.8],
        [1.0, 1.1, 0.4],
        [1.5, 1.6, 0.6],
        [1.1, 0.9, 0.2],
    ])

    eig_vals, eig_vecs = compute_eigenvectors_and_values(cov_matrix(X))
    W = eig_vecs[:, :2]
    X_proj = project_data(X, W)

    print("eigenvalues:", np.round(eig_vals, 4))
    print("explained variance ratio:", np.round(eig_vals / eig_vals.sum(), 4))
    print("cumulative ratio:", np.round(np.cumsum(eig_vals) / eig_vals.sum(), 4))
    print("projected shape:", X_proj.shape)
```

For this demo dataset the program prints

```text
eigenvalues: [2.8228 0.1431 0.0341]
explained variance ratio: [0.9409 0.0477 0.0114]
cumulative ratio: [0.9409 0.9886 1.    ]
projected shape: (10, 2)
```

The first principal component already explains about $94.1\%$ of the total variance, and two components explain about $98.9\%$, so projecting onto two dimensions loses little information. The eigenvectors of a symmetric matrix are only determined up to sign, so a run may display the projected coordinates with reversed sign, which does not change the subspace or the explained variance.
