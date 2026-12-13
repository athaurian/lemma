---
id: "calc1-quiz-07-b-q02"
course: "calc1"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 7 Kalkulus 1 (Kode B, 14 Nov 2025)"
paper_slug: "calc1-quiz-07-b"
question_number: 2
question_label: "2"
points: 25
language: "id"
topics:
  - "integration-techniques"
  - "definite-integrals"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
source_files:
  - "calc_01/quizzes/kuis_07_kode_b.pdf (p. 4)"
rubric_files:
  - "calc_01/quizzes/kuis_07_kode_b.pdf (p. 4)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source PDF is the combined solution and rubric document (titled Solusi Kuis 7 Kalkulus 1, dated 14 Nov 2025), so the statement and the official rubric come from the same file."
  - "The dispatched rubric file solusi_rubrik_kuis_7_kode_b.pdf covers a different Quiz 7 paper (dated 20 Nov 2026, different problems) and was not used."
  - "Academic year and term inferred from the printed date 14 Nov 2025. The paper prints no academic year."
  - "The square root in the integrand is a vector drawing in the PDF, not a text glyph, so it is absent from the text layer. It was recovered from the page drawing objects and is consistent with the official solution, which substitutes u = ln x and integrates u^{-1/2}."
---

## Problem

2. [25 poin] Tentukan nilai dari

$$\int_{e}^{e^4} \frac{1}{x\sqrt{\ln x}}\,dx$$

## Hint

Substitute $u = \ln x$, which makes the integrand $u^{-1/2}\,du$. The bounds $x = e$ and $x = e^4$ become $u = 1$ and $u = 4$.

## Solution

Let $u = \ln x$. Differentiating yields $du = \frac{1}{x}\,dx$. Since $\ln x > 0$ on $[e, e^4]$, the square root is defined. The bounds become

$$x = e \implies u = \ln e = 1, \qquad x = e^4 \implies u = \ln(e^4) = 4.$$

Substituting,

$$\int_{e}^{e^4} \frac{1}{x\sqrt{\ln x}}\,dx = \int_{1}^{4} \frac{1}{\sqrt{u}}\,du = \int_{1}^{4} u^{-1/2}\,du = \left[2u^{1/2}\right]_{1}^{4} = 2(2) - 2(1) = \boxed{2}.$$

## Rubric Notes

Official solution (from the source document, math in KaTeX):

Gunakan substitusi $u = \ln(x)$ sehingga $du = \dfrac{1}{x}\,dx$. Untuk interval, batas bawah $\ln(e) = 1$ dan batas atas $\ln(e^4) = 4$, sehingga

$$\int_{e}^{e^4} \frac{1}{x\ln x}\,dx = \int_{1}^{4} \frac{1}{x\sqrt{u}}\,x\,du = \int_{1}^{4} u^{-1/2}\,du = 2u^{1/2}\Big|_{1}^{4} = 2(2) - 2(1) = 2.$$

The printed official solution restates the integrand without the square root in its first fraction, but its next step $u^{-1/2}$ and the rubric's $2u^{1/2}$ correspond to the integrand $\frac{1}{x\sqrt{\ln x}}$ printed in the problem.

Grading breakdown (verbatim, Indonesian):

- **Substitusi u dan substitusi interval**
  - Max 13 poin jika substitusi u=ln(x) tepat dan substitusi interval juga tepat
  - 10 poin jika substitusi u=ln(x) tepat dan substitusi interval tepat tapi lupa substitusi dx jadi du
  - 7 poin jika substitusi u=ln(x) tepat serta juga dx jadi du tepat tapi tidak mensubstitusi interval
  - 4 poin jika substitusi u=ln(x) tepat tapi tidak ubah dx jadi du dan tidak mensubstitusi interval
- **Hasil integral pada interval**
  - Max 12 poin jika hasil integral benar yakni $2u^{1/2}$ dan ketika dimasukkan nilai interval hasilnya juga benar
  - 9 poin jika hasil integral benar tapi salah hitung ketika memasukkan nilai interval
  - 7 poin jika hasil integral benar tapi tidak substitusi interval sehingga hasil salah
  - 6 poin jika hasil integral benar tapi tidak dimasukkan nilai interval
  - 5 poin jika hasil integral salah tapi dimasukkan nilai interval sesuai
  - 3 poin jika hasil integral salah dan ketika masukkan nilai salah juga

The official final answer was re-checked with SymPy: $\int_{e}^{e^4} \frac{1}{x\sqrt{\ln x}}\,dx = 2$.
