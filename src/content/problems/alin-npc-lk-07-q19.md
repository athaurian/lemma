---
id: "alin-npc-lk-07-q19"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Nilai dan Vektor Eigen & Diagonalisasi (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-07"
question_number: 8
question_label: "8"
points: 20
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (pp. 5-7)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK7_KJ_rev1.pdf (pp. 5-7)"
has_diagram: false
---

## Problem

8. a. Diberikan matriks A dan nilai eigen k. Definisikan multiplisitas geometri dan aljabar untuk nilai eigen k.

b. Jelaskan mengapa multiplisitas geometri nilai eigen minimal 1.

c. Berikanlah masing-masing satu buah contoh:

i. Matriks yang nilai eigennya adalah $\lambda = 3$ dengan multiplisitas geometrinya < multiplisitas aljabarnya.

ii. Matriks yang nilai eigennya adalah $\lambda = 3$ dengan multiplisitas geometrinya = multiplisitas aljabarnya.

Tunjukanlah juga matriks yang dipilih sebagai contoh memenuhi ketentuan-ketentuan yang disyaratkan.

## Hint

Multiplicity counts an eigenspace in two ways: its dimension and how often the eigenvalue repeats as a root of the characteristic polynomial. A triangular matrix makes it easy to tune both.

## Solution

a. For an eigenvalue $k$ of $A$:
- The geometric multiplicity of $k$ is the dimension of the eigenspace $E_{k} = Null(A - kI)$.
- The algebraic multiplicity of $k$ is the number of times $(\lambda - k)$ appears as a factor of the characteristic polynomial of $A$ (that is, its multiplicity as a root of $\det(\lambda I - A) = 0$).

b. Since $k$ is an eigenvalue, there is a nonzero vector $\mathbf{x}$ with $A\mathbf{x} = k\mathbf{x}$, i.e. $\mathbf{x} \in E_{k}$ with $\mathbf{x} \neq \mathbf{0}$. Hence $\dim E_{k} \ge 1$. Equivalently, the eigenspace cannot be $\{\mathbf{0}\}$, because an eigenvector is by definition nonzero. In general $1 \le$ geometric multiplicity $\le$ algebraic multiplicity.

c. (i) $A = \begin{bmatrix} 3 & 1 \\ 0 & 3 \end{bmatrix}$. The characteristic polynomial is $(\lambda - 3)^{2}$, so the algebraic multiplicity of $\lambda = 3$ is $2$. The eigenspace is
$$Null(A - 3I) = Null\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} = \left\{ t\begin{bmatrix} 1 \\ 0 \end{bmatrix} : t \in \mathbb{R} \right\},$$
of dimension $1$, so the geometric multiplicity is $1 < 2$.

(ii) $A = \begin{bmatrix} 3 & 1 \\ 0 & 2 \end{bmatrix}$. The characteristic polynomial is $(\lambda - 3)(\lambda - 2)$, so the algebraic multiplicity of $\lambda = 3$ is $1$. The eigenspace is
$$Null(A - 3I) = Null\begin{bmatrix} 0 & 1 \\ 0 & -1 \end{bmatrix} = \left\{ t\begin{bmatrix} 1 \\ 0 \end{bmatrix} : t \in \mathbb{R} \right\},$$
of dimension $1$, so the geometric multiplicity equals the algebraic multiplicity.

## Rubric Notes

Official answer (LK7_KJ_rev1.pdf, pp. 5-7), bobot: a dan b masing-masing 5, c 10, total 20.

- a. Multiplisitas geometri dari nilai eigen $k$ adalah dimensi ruang eigen yang berpadanan dengan $k$. Multiplisitas aljabar dari $k$ adalah jumlah berapa kali $\lambda - k$ muncul sebagai faktor dari polinom karakteristik $A$.
- b. Multiplisitas geometri dari nilai eigen $k$ adalah dimensi ruang eigen yang berpadanan dengan $k$ sehingga tidak mungkin bernilai negatif. Lalu misalkan multiplisitas geometri dari nilai eigen $k$ adalah 0 maka ruang eigen yang berpadanan adalah ruang yang berisi vektor nol saja sehingga menimbulkan kontradiksi dengan definisi vektor eigen yang menyatakan bahwa vektor eigen bukan merupakan vektor nol. Oleh karena itu dapat disimpulkan bahwa multiplisitas geometri suatu nilai eigen minimal adalah 1.
- c(i). $A = \begin{bmatrix} 3 & 1 \\ 0 & 3 \end{bmatrix}$: polinom karakteristik $(\lambda - 3)^{2} = 0$, multiplisitas aljabar 2. Ruang eigen $\{(t,0) : t \in \mathbb{R}\}$ berdimensi 1, multiplisitas geometri 1.
- c(ii). $A = \begin{bmatrix} 3 & 1 \\ 0 & 2 \end{bmatrix}$: polinom karakteristik $(\lambda - 3)(\lambda - 2) = 0$, multiplisitas aljabar 1. Ruang eigen $\{(t,0) : t \in \mathbb{R}\}$ berdimensi 1, multiplisitas geometri 1.