---
id: "calc1-quiz-05-b-q01"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 5 Kalkulus 1 (Kode B)"
paper_slug: "calc1-quiz-05-b"
question_number: 1
question_label: "1"
points: 35
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "calc_01/quizzes/solutions/solusi_rubrik_kuis_5_kode_b.pdf (p. 1)"
rubric_files:
  - "calc_01/quizzes/solutions/solusi_rubrik_kuis_5_kode_b.pdf (p. 1-2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the statement was recovered from the solution PDF, which restates it. No separate problem sheet exists in the archive."
  - "Academic year and term inferred from the printed date (6 Nov 2026), which falls in the 2026/2027 odd semester."
---

## Problem

1. [35 poin] Tentukan hasil integral berikut:

$$\int x \csc^2 x \, dx$$

## Hint

Use integration by parts with $u = x$ and $dv = \csc^2 x \, dx$, because $v = \int \csc^2 x \, dx = -\cot x$ is a standard antiderivative.

## Solution

Integrate by parts, $\int u \, dv = uv - \int v \, du$, with

$$u = x \Rightarrow du = dx, \qquad dv = \csc^2 x \, dx \Rightarrow v = \int \csc^2 x \, dx = -\cot x.$$

Then

$$\int x \csc^2 x \, dx = x(-\cot x) - \int (-\cot x) \, dx = -x\cot x + \int \cot x \, dx.$$

Since $\int \cot x \, dx = \ln|\sin x| + C$,

$$\int x \csc^2 x \, dx = \boxed{-x\cot x + \ln|\sin x| + C}.$$

Differentiating the result returns $-\cot x + x\csc^2 x + \cot x = x \csc^2 x$, which matches the integrand.

## Rubric Notes

Official solution (from the rubric, math in KaTeX):

- Gunakan Integral parsial dengan $u = x$ dan $dv = \csc^2 x \, dx$, sehingga $\int u \, dv = u \cdot v - \int v \, du$
- $u = x \Rightarrow du = dx$
- $dv = \csc^2 x \, dx \Rightarrow v = \int dv = \int \csc^2 x \, dx = -\cot x$
- $\int x \csc^2 x \, dx = x(-\cot x) - \int (-\cot x) \, dx$
- $= -x\cot x + \ln|\sin x| + C$

Grading breakdown (verbatim, Indonesian):

- **Pemilihan u, dv dan penentuan du, v (12)**
  - Max 12 poin jika memilih $u = x$ dan $dv = \csc^2 x \, dx$, serta menentukan $du$ dan $v$ dengan benar
  - 10 poin jika $u$ dan $dv$ tepat, tetapi ada kesalahan kecil pada $du$ atau $v$
  - 6 poin jika $u$ dan $dv$ tertukar ($u = \csc^2 x$, $dv = x \, dx$), tetapi rumus parsial diterapkan
  - 3 poin jika sudah berusaha menggunakan integral parsial, tetapi pemilihan $u$ dan $dv$ tidak tepat
- **Penerapan rumus integral parsial (12)**
  - Max 12 poin jika memperoleh $x(-\cot x) - \int (-\cot x) \, dx$ dengan tepat
  - 10 poin jika rumus benar, tetapi ada salah tanda atau salah tulis kecil saat substitusi
  - 8 poin jika $du$ atau $v$ dari tahap sebelumnya salah, tetapi rumus diterapkan dengan benar
  - 4 poin jika rumus parsial yang ditulis salah
- **Pengintegralan $\int -\cot x \, dx$ (5)**
  - Max 5 poin jika memperoleh hasil dengan tepat
  - 3 poin jika salah tanda
- **Hasil akhir (6)**
  - Max 6 poin jika hasil akhir benar atau bentuk ekuivalennya
  - 5 poin jika hasil akhir tepat, tetapi lupa $+C$
  - 4 poin jika salah hanya karena kesalahan dari tahap sebelumnya, tetapi penggabungan benar
  - 3 poin jika ada salah tulis atau salah tanda saat menggabungkan hasil
- **Total:** 35

The official final answer was re-checked with SymPy: $\int x\csc^2 x\,dx = -x\cot x + \ln|\sin x|$ (up to the constant $C$).
