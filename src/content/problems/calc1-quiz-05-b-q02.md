---
id: "calc1-quiz-05-b-q02"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 5 Kalkulus 1 (Kode B)"
paper_slug: "calc1-quiz-05-b"
question_number: 2
question_label: "2"
points: 15
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
source_files:
  - "calc_01/quizzes/solutions/solusi_rubrik_kuis_5_kode_b.pdf (p. 3)"
rubric_files:
  - "calc_01/quizzes/solutions/solusi_rubrik_kuis_5_kode_b.pdf (p. 3-4)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the statement was recovered from the solution PDF, which restates it. No separate problem sheet exists in the archive."
  - "Academic year and term inferred from the printed date (6 Nov 2026), which falls in the 2026/2027 odd semester."
  - "The radical over $3+\\cos x$ is drawn as a vector path in the PDF, not text. It was confirmed from the page drawings, the official answer $-2\\sqrt{3+\\cos x}+C$, and the rubric note about the root disappearing."
---

## Problem

2. [15 poin] Tentukan hasil integral berikut:

$$\int \frac{\sin x}{\sqrt{3+\cos x}} \, dx$$

## Hint

Substitute $u = 3 + \cos x$, so $du = -\sin x \, dx$ and the integral becomes $-\int u^{-1/2} \, du$.

## Solution

Let $u = 3 + \cos x$. Then $du = -\sin x \, dx$, so $\sin x \, dx = -du$ and

$$\int \frac{\sin x}{\sqrt{3+\cos x}} \, dx = \int \frac{-du}{\sqrt{u}} = -\int u^{-1/2} \, du.$$

By the power rule,

$$-\int u^{-1/2} \, du = -2u^{1/2} + C = -2\sqrt{u} + C.$$

Substituting back $u = 3 + \cos x$,

$$\int \frac{\sin x}{\sqrt{3+\cos x}} \, dx = \boxed{-2\sqrt{3+\cos x} + C}.$$

Differentiating the result returns $\frac{\sin x}{\sqrt{3+\cos x}}$, which matches the integrand.

## Rubric Notes

Official solution (from the rubric, math in KaTeX):

- Gunakan Substitusi dengan $u = 3 + \cos x$, sehingga $u = 3 + \cos x$ dan $du = -\sin x \, dx$
- $\int \frac{\sin x}{\sqrt{3+\cos x}} \, dx = \int \frac{\sin x}{\sqrt{u}} \cdot \frac{-1}{\sin x} \, du$
- $= \int -\frac{1}{\sqrt{u}} \, du = -2\sqrt{u} + C$
- $= -2\sqrt{3+\cos x} + C$

Grading breakdown (verbatim, Indonesian):

- **Pemilihan u dan turunanya (4)**
  - Max 4 poin jika memilih $u = 3 + \cos x$ dan menentukan $du = -\sin x \, dx$ dengan tepat
  - 4 poin tetap diberikan jika memilih $u = \cos x$ dengan $du = -\sin x \, dx$
  - 3 poin jika $u$ tepat, tetapi ada kesalahan kecil pada $du$
  - 1 poin jika sudah berusaha menggunakan substitusi, tetapi pemilihan $u$ tidak tepat
- **Substitusi ke bentuk u (5)**
  - Max 5 poin jika integral berubah menjadi $\int -\frac{1}{\sqrt{u}} \, du$ dengan tepat
  - 4 poin diberikan jika $du$ dari bagian sebelumnya salah, tetapi substitusi dilakukan dengan benar
  - 3 poin jika substitusi dilakukan, tetapi bentuknya salah (misalnya $\cos x$ tidak hilang, atau akar hilang menjadi $\int \frac{1}{u} \, du$)
  - 3 poin jika lupa mengubah $dx$ menjadi $du$
- **Pengintegralan (6)**
  - Max 6 poin jika memperoleh hasil akhir yang tepat atau ekuivalen
  - 5 poin jika hasil akhir tepat, tetapi lupa $+C$
  - 4 poin jika salah hanya karena kesalahan dari bagian sebelumnya, tetapi pengintegralan dan substitusi balik benar
  - 4 poin jika salah hitung sedikit (misal salah tanda)
  - 3 poin jika hasil integral benar, tetapi belum dikembalikan ke variabel $x$
  - 2 poin jika rumus pengintegralan yang digunakan salah
- **Total:** 15

The official final answer was re-checked with SymPy: $\int \frac{\sin x}{\sqrt{3+\cos x}}\,dx = -2\sqrt{3+\cos x}$ (up to the constant $C$).
