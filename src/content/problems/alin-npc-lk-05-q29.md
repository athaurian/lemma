---
id: "alin-npc-lk-05-q29"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Ruang Hasil Kali Dalam (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-05-rhkd"
question_number: 12
question_label: "D"
language: "id"
topics:
  - "inner-product-spaces"
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-npc-lk-05-q29.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK5/LK05_RHKD_Rev01_Nov2025.pdf (pp. 10-12)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The figure on p. 10 is a movie still, not a mathematical diagram, so it was not embedded."
---

## Problem

Kerjakan Soal Studi Kasus di Bawah ini

Topik 6: Ruang Hasil Kali Dalam

Gerak Orbit Benda Langit

Gerak sebuah benda langit jika diproyeksikan pada sebuah bidang dua dimensi dalam koordinat polar $(r, \theta)$ akan berbentuk elips, parabola, atau hiperbola yang memenuhi persamaan polar berikut ini.

$$r = \frac{p}{1 - e\cos\theta}$$

Persamaan ini disebut persamaan Kepler dengan p berupa suatu bilangan riil dan e berupa nilai eksentrisitas. Persamaan di atas dapat memiliki bentuk yang berbeda dengan syarat-syarat eksentrisitas di bawah ini.

- Jika $e < 1$, persamaan berbentuk elips
- Jika $e = 1$, persamaan berbentuk parabola
- Jika $e > 1$, persamaan berbentuk hiperbola

Salah satu strategi untuk menentukan orbit suatu benda langit adalah mengumpulkan data posisi $(r, \theta)$ suatu benda langit, lalu mengestimasi nilai parameter p dan e yang paling fit dengan data. Planetarium setempat telah mengumpulkan data posisi $(r, \theta)$ dari suatu komet untuk mencari tahu bentuk dari orbit komet (parameter e) tersebut. Berikut adalah data posisi komet tersebut yang telah dikumpulkan oleh planetarium.

| $\theta$ | $r$ |
| --- | --- |
| $\frac{\pi}{4}$ | 45 |
| $\frac{\pi}{3}$ | 22 |
| $\frac{2\pi}{3}$ | 6.5 |
| $\frac{3\pi}{4}$ | 7 |

Asumsikan semua data di atas digunakan untuk membangun model (tanpa melakukan train-test-split maupun cross validation) yang merupakan langkah penting dalam metodologi pembuatan model).

Gunakan data-data eksperimen dari lintasan komet tersebut di dalam teori Kepler tentang orbit benda langit untuk mendapatkan sejumlah persamaan-persamaan linear. Tuliskan dalam bentuk persamaan matriks $A\boldsymbol{x} = \boldsymbol{b}$. Spesifikasi parameter persamaan Kepler apa yang direpresentasikan oleh $x_{1}$ dan $x_{2}$. Tujuan eksperimen ini adalah menentukan apakah gerak orbit komet tersebut termasuk elips, parabola, atau hiperbola.

**Ketentuan Program**

1. Anda dilarang menggunakan library NumPy, SymPy, atau library numerik lainnya.
2. Seluruh kode harus dapat dijalankan di Python 3 tanpa error dan disertai dokumentasi singkat.

Kode yang harus Anda lengkapi beserta contoh keluaran dari kode ada pada tautan berikut ini.

**Tugas Anda**

1. Lengkapi kode Python yang telah diberikan untuk menyelesaikan Penyelesaian Kuadrat Terkecil dengan:

- Konversikan persamaan Kepler menjadi sistem linear $A\boldsymbol{x} = \boldsymbol{b}$ dan tentukan makna dari komponen-komponen vektor x
- Bentuk sistem normal $A^{T}A\boldsymbol{x} = A^{T}\boldsymbol{b}$ dan jelaskan bagaimana cara memastikan bahwa sistem tersebut memiliki solusi tunggal
- Implementasikan metode Eliminasi Gauss-Jordan untuk menyelesaikan sistem normal tersebut
- Laporkan hasil estimasi parameter e dan simpulkan bentuk orbit komet apakah berbetuk elips, parabola, atau hiperbola

2. Menjawab pertanyaan singkat yang tersedia di file .ipynb terkait dengan implementasi

## Hint

Clear the denominator in Kepler's equation to get a linear relation between $r$ and $r\cos\theta$. Then two unknowns, $p$ and $e$, are fitted by least squares through the normal equations.

## Solution

**1. From Kepler's equation to a linear system.** Multiply by $1 - e\cos\theta$:
$$r(1 - e\cos\theta) = p \quad\Longleftrightarrow\quad r = p + e\,(r\cos\theta).$$
For each data point this is one linear equation in the unknowns $x_{1} = p$ and $x_{2} = e$:
$$x_{1} + (r_{i}\cos\theta_{i})\,x_{2} = r_{i}.$$
So $A\boldsymbol{x} = \boldsymbol{b}$ with
$$A = \begin{bmatrix} 1 & 45\frac{\sqrt{2}}{2} \\ 1 & 22\cdot\frac{1}{2} \\ 1 & \frac{13}{2}\cdot\left(-\frac{1}{2}\right) \\ 1 & 7\cdot\left(-\frac{\sqrt{2}}{2}\right) \end{bmatrix} = \begin{bmatrix} 1 & \frac{45\sqrt{2}}{2} \\ 1 & 11 \\ 1 & -\frac{13}{4} \\ 1 & -\frac{7\sqrt{2}}{2} \end{bmatrix}, \qquad \boldsymbol{b} = \begin{bmatrix} 45 \\ 22 \\ \frac{13}{2} \\ 7 \end{bmatrix}.$$
The components of $\boldsymbol{x}$ are $x_{1} = p$ (the parameter of the Kepler equation) and $x_{2} = e$ (the eccentricity), which is exactly the parameter that decides the type of orbit.

**2. Normal equations.** $A^{T}A\boldsymbol{x} = A^{T}\boldsymbol{b}$ with
$$A^{T}A = \begin{bmatrix} 4 & \frac{31}{4} + 19\sqrt{2} \\ \frac{31}{4} + 19\sqrt{2} & \frac{18697}{16} \end{bmatrix}, \qquad A^{T}\boldsymbol{b} = \begin{bmatrix} \frac{161}{2} \\ \frac{1767}{8} + 988\sqrt{2} \end{bmatrix}.$$
The system has a unique solution exactly when $A^{T}A$ is invertible, that is, when $\det(A^{T}A) \neq 0$. Since
$$\det(A^{T}A) = \frac{18697}{4} - \left(\frac{31}{4} + 19\sqrt{2}\right)^{2} = \frac{62275}{16} - \frac{589\sqrt{2}}{2} \approx 3475.7 \neq 0,$$
the columns of $A$ are linearly independent and the least squares solution is unique. Numerically,
$$\begin{bmatrix} 4 & 34.62005 \\ 34.62005 & 1168.5625 \end{bmatrix}\begin{bmatrix} x_{1} \\ x_{2} \end{bmatrix} = \begin{bmatrix} 80.5 \\ 1618.1178 \end{bmatrix}.$$

**3. Gauss-Jordan elimination.** On the augmented matrix $\left[A^{T}A \mid A^{T}\boldsymbol{b}\right]$:
$$\begin{aligned} \left[\begin{array}{cc|c} 4 & 34.62005 & 80.5 \\ 34.62005 & 1168.5625 & 1618.1178 \end{array}\right] &\xrightarrow{R_{1} \leftarrow \frac{1}{4}R_{1}} \left[\begin{array}{cc|c} 1 & 8.65501 & 20.125 \\ 34.62005 & 1168.5625 & 1618.1178 \end{array}\right] \\ &\xrightarrow{R_{2} \leftarrow R_{2} - 34.62005R_{1}} \left[\begin{array}{cc|c} 1 & 8.65501 & 20.125 \\ 0 & 868.9256 & 921.3893 \end{array}\right] \\ &\xrightarrow{R_{2} \leftarrow \frac{1}{868.9256}R_{2}} \left[\begin{array}{cc|c} 1 & 8.65501 & 20.125 \\ 0 & 1 & 1.06038 \end{array}\right] \\ &\xrightarrow{R_{1} \leftarrow R_{1} - 8.65501R_{2}} \left[\begin{array}{cc|c} 1 & 0 & 10.9474 \\ 0 & 1 & 1.06038 \end{array}\right] \end{aligned}$$

**4. Conclusion.** The estimates are
$$\hat{p} \approx 10.9474, \qquad \hat{e} \approx 1.0604.$$
Since $\hat{e} > 1$, the orbit of the comet is a **hyperbola** (with $\hat{e}$ only slightly above the parabolic value 1).

The same computation in Python, without any numerical library:

```python
import math

data = [(math.pi / 4, 45.0), (math.pi / 3, 22.0), (2 * math.pi / 3, 6.5), (3 * math.pi / 4, 7.0)]

A = [[1.0, r * math.cos(t)] for t, r in data]
b = [r for t, r in data]

n = len(A[0])
AtA = [[sum(A[k][i] * A[k][j] for k in range(len(A))) for j in range(n)] for i in range(n)]
Atb = [sum(A[k][i] * b[k] for k in range(len(A))) for i in range(n)]

M = [AtA[i] + [Atb[i]] for i in range(n)]  # augmented matrix
for col in range(n):
    pivot = max(range(col, n), key=lambda row: abs(M[row][col]))
    M[col], M[pivot] = M[pivot], M[col]
    scale = M[col][col]
    M[col] = [value / scale for value in M[col]]
    for row in range(n):
        if row != col:
            factor = M[row][col]
            M[row] = [M[row][k] - factor * M[col][k] for k in range(n + 1)]

p_hat, e_hat = M[0][n], M[1][n]
print(p_hat, e_hat)  # about 10.9474 1.0604
print("hyperbola" if e_hat > 1 else "ellipse" if e_hat < 1 else "parabola")
```

The fit is approximate: the predicted radii are about $(43.75, 23.30, 7.15, 6.26)$ against the observed $(45, 22, 6.5, 7)$, with a sum of squared errors of about $4.23$.
