---
id: "calc1-quiz-05-a-q01"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 5 Kalkulus 1 (Kode A)"
paper_slug: "calc1-quiz-05-a"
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
  - "calc_01/quizzes/solutions/solusi_rubrik_kuis_5_kode_a.pdf (p. 1)"
rubric_files:
  - "calc_01/quizzes/solutions/solusi_rubrik_kuis_5_kode_a.pdf (p. 1-2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the statement was recovered from the solution PDF, which restates it. No separate problem sheet exists in the archive."
  - "Academic year and term inferred from the printed date (6 Nov 2026), which falls in the 2026/2027 odd semester."
  - "Page 9 of the rubric PDF only notes that table formulas may be used without derivation, and its integral table is an embedded image with no text layer. It contains no problem statement or solution."
---

## Problem

1. [35 poin] Tentukan hasil integral berikut:

$$\int x \sec^2 x \, dx$$

## Hint

The integrand is a product where $\sec^2 x$ has an easy antiderivative, so use integration by parts with $u = x$ and $dv = \sec^2 x \, dx$.

## Solution

Choose $u = x$ and $dv = \sec^2 x \, dx$. Then $du = dx$ and $v = \int \sec^2 x \, dx = \tan x$, and integration by parts reads

$$\int x \sec^2 x \, dx = x \tan x - \int \tan x \, dx.$$

For the remaining integral, write $\tan x = \dfrac{\sin x}{\cos x}$ and substitute $w = \cos x$, $dw = -\sin x \, dx$:

$$\int \tan x \, dx = -\int \frac{dw}{w} = -\ln|w| = -\ln|\cos x|.$$

Substituting back,

$$\int x \sec^2 x \, dx = \boxed{x \tan x + \ln|\cos x| + C}.$$

Differentiating the answer returns the integrand, $\dfrac{d}{dx}\left(x \tan x + \ln|\cos x|\right) = \tan x + x \sec^2 x - \tan x = x \sec^2 x$.

## Rubric Notes

Official answer (verbatim from the rubric, math in KaTeX):

- Gunakan Integral parsial dengan $u = x$ dan $dv = \sec^2 x \, dx$, sehingga:
- $\int u \, dv = u \cdot v - \int v \, du$
- $u = x \to du = dx$
- $dv = \sec^2 x \, dx \to v = \int dv = \int \sec^2 x \, dx = \tan x$
- $\int x \sec^2 x \, dx = x(\tan x) - \int \tan x \, dx$
- $= x \tan x + \ln|\cos x| + C$

Grading breakdown (verbatim, Indonesian):

- **Pemilihan $u$, $dv$ dan penentuan $du$, $v$ (12)**
  - Max 12 poin jika memilih $u = x$ dan $dv = \sec^2 x \, dx$, serta menentukan $du$ dan $v$ dengan benar
  - 10 poin jika $u$ dan $dv$ tepat, tetapi ada kesalahan kecil pada $du$ atau $v$
  - 6 poin jika $u$ dan $dv$ tertukar ($u = \sec^2 x$, $dv = x \, dx$), tetapi rumus parsial diterapkan
  - 3 poin jika sudah berusaha menggunakan integral parsial, tetapi pemilihan $u$ dan $dv$ tidak tepat
- **Penerapan rumus integral parsial (12)**
  - Max 12 poin jika memperoleh $x \tan x - \int \tan x \, dx$ dengan tepat
  - 10 poin jika rumus benar, tetapi ada salah tanda atau salah tulis kecil saat substitusi
  - 8 poin jika $du$ atau $v$ dari tahap sebelumnya salah, tetapi rumus diterapkan dengan benar
  - 4 poin jika rumus parsial yang ditulis salah
- **Pengintegralan $\int \tan x \, dx$ (5)**
  - Max 5 poin jika memperoleh $-\ln|\cos x|$ atau $\ln|\sec x|$ dengan tepat
  - 3 poin jika salah tanda
- **Hasil akhir (6)**
  - Max 6 poin jika hasil akhir $x \tan x + \ln|\cos x| + C$ atau bentuk ekuivalennya
  - 5 poin jika hasil akhir tepat, tetapi lupa $+ C$
  - 4 poin jika salah hanya karena kesalahan dari tahap sebelumnya, tetapi penggabungan benar
  - 3 poin jika ada salah tulis atau salah tanda saat menggabungkan hasil
- **Total:** 35

The official final answer was re-checked with SymPy: $\frac{d}{dx}\left(x\tan x + \ln|\cos x|\right) = x\sec^2 x$.
