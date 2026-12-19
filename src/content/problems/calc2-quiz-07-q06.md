---
id: "calc2-quiz-07-q06"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 7 Kalkulus 2 (24 April 2026) - Kode B"
paper_slug: "calc2-quiz-07-b"
question_number: 3
question_label: "3B"
points: 35
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 7 Kode B.pdf (p. 3-4)"
rubric_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 7 Kode B.pdf (p. 3-4)"
has_diagram: false
audit_notes:
  - "Rubric-only unit: no question paper exists. The Problem section is recovered from the question stem printed in the solution sheet."
  - "Kode A and Kode B are two quiz codes, filed as separate papers."
  - "Academic year and term inferred from the printed date (24 April 2026) as 2025/2026 Even."
---

## Problem

Hitunglah integral lipat dua pada daerah persegi panjang

$$R = \{(x,y): 0 \le x \le \ln 2, 0 \le y \le 1\}$$

Berikut

$$\iint_R (xy^2 + e^{2x+y})\,dA$$

Hitung dalam urutan $dy\,dx$, kemudian hitung dalam urutan $dx\,dy$, kemudian berikan berikan kesimpulan terhadap hasil perhitungan tersebut.

## Hint

On a rectangle the double integral splits into a product of one-variable integrals, so both orders give the same two factors. Compute the two factors once, then use Fubini's theorem for rectangles: both orders agree.

## Solution

Since $R$ is a rectangle and the integrand is continuous, the integral is separable. For the order $dy\,dx$,

$$\iint_R xy^2\,dA = \int_0^{\ln 2} x\,dx \int_0^1 y^2\,dy = \frac{(\ln 2)^2}{2}\cdot\frac{1}{3} = \frac{(\ln 2)^2}{6},$$

and

$$\iint_R e^{2x+y}\,dA = \int_0^{\ln 2} e^{2x}\,dx \int_0^1 e^y\,dy = \frac{4-1}{2}(e-1) = \frac{3}{2}(e-1).$$

Hence

$$\iint_R (xy^2+e^{2x+y})\,dA = \frac{(\ln 2)^2}{6} + \frac{3}{2}(e-1).$$

For the order $dx\,dy$ the same two factors occur in the other order,

$$\int_0^1\int_0^{\ln 2} (xy^2+e^{2x+y})\,dx\,dy = \left(\frac{1}{3}\cdot\frac{(\ln 2)^2}{2}\right) + \left((e-1)\frac{4-1}{2}\right),$$

so the value is identical. Conclusion: both orders give the same result, as expected from Fubini's theorem for a continuous integrand on a rectangle.

## Rubric Notes

Point weight printed in the source: 35 points.

Official solution, transcribed from the solution sheet (math in KaTeX):

Urutan $dy\,dx$:

Karena $R$ adalah persegi panjang, integral dapat ditulis sebagai

$$\int_0^{\ln 2}\int_0^1 (xy^2 + e^{2x+y})\,dy\,dx$$

Pisahkan intgeralnya:

$$\iint_R xy^2\,dA + \iint_R e^{x+2y}\,dA$$

Untuk suku pertama

$$\iint_R xy^2\,dA = \int_0^{\ln 2} x\,dx \cdot \int_0^1 y^2\,dy = \frac{(\ln 2)^2}{2}\cdot\frac{1}{3} = \frac{(\ln 2)^2}{6}$$

Untuk suku kedua

$$\iint_R e^{2x+y}\,dA = \int_0^{\ln 2} e^{2x}\,dx \cdot \int_0^1 e^y\,dy = \frac{1}{2}(4-1)(e-1) = \frac{3}{2}(e-1)$$

Jadi

$$\iint_R (xy^2+e^{2x+y})\,dA = \frac{(\ln 2)^2}{6} + \frac{3}{2}(e-1)$$

Urutan $dx\,dy$:

Karena $R$ adalah persegi panjang, integral dapat ditulis sebagai

$$\int_0^1\int_0^{\ln 2} (xy^2 + e^{2x+y})\,dx\,dy$$

Pisahkan intgeralnya:

$$\iint_R xy^2\,dA + \iint_R e^{x+2y}\,dA$$

Untuk suku pertama

$$\iint_R xy^2\,dA = \int_0^1 y^2\,dy \cdot \int_0^{\ln 2} x\,dx = \frac{1}{3}\cdot\frac{(\ln 2)^2}{2} = \frac{(\ln 2)^2}{6}$$

Untuk suku kedua

$$\iint_R e^{2x+y}\,dA = \int_0^1 e^y\,dy \cdot \int_0^{\ln 2} e^{2x}\,dx = (e-1)\frac{1}{2}(4-1) = \frac{3}{2}(e-1)$$

Jadi

$$\iint_R (xy^2+e^{2x+y})\,dA = \frac{(\ln 2)^2}{6} + \frac{3}{2}(e-1)$$

Kesimpulannya, kedua hasil perhitungan sama terlepas dari urutan $dx\,dy$ atau $dy\,dx$

[Verification Note: SymPy confirms both orders equal $\frac{(\ln 2)^2}{6} + \frac{3}{2}(e-1)$. The split line prints $e^{x+2y}$ while the integrand is $e^{2x+y}$, and the computations use $e^{2x+y}$.]