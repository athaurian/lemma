---
id: "calc2-quiz-pop-02-q02"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 2 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-02"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-02-q02.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 2.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Each numbered item prints two NPM-selected variants, part a and part b. Both are transcribed in this entry."
  - "The paper prints no point weights."
  - "Academic year and term come from the cover line 'Genap 2022/2023'."
  - "The formulas are embedded as images in the source PDF and were read from high-resolution page renders."
---

## Problem

Untuk soal nomor 1 dan 2, hitunglah limit di bawah ini dengan ketentuan mahasiswa yang memiliki NPM dengan digit ke-8 ganjil mengerjakan bagian a dan mahasiswa yang memiliki NPM dengan digit ke-8 genap mengerjakan bagian b.

**2. a.** $$\lim_{x\to 0^{+}} (1+2x)^{1/(2x)}$$

**b.** $$\lim_{x\to 0^{+}} (1+4x)^{1/(4x)}$$

## Hint

Both limits have the shape $1^{\infty}$. Substitute $u = 2x$ in part a and $u = 4x$ in part b, then use the standard limit $\lim_{u\to 0}(1+u)^{1/u} = e$.

## Solution

**Part a.** Let $u = 2x$. As $x\to 0^{+}$ also $u\to 0^{+}$, and

$$\lim_{x\to 0^{+}} (1+2x)^{1/(2x)} = \lim_{u\to 0^{+}} (1+u)^{1/u} = e.$$

To justify the standard limit, take logarithms. With $L(u) = (1+u)^{1/u}$,

$$\ln L(u) = \frac{\ln(1+u)}{u} \to 1 \quad \text{as } u\to 0^{+},$$

by l'Hôpital, since $\frac{d}{du}\ln(1+u) = \frac{1}{1+u} \to 1$ and the derivative of the denominator is $1$. Hence $L(u)\to e$.

**Part b.** With $u = 4x$ the same substitution gives

$$\lim_{x\to 0^{+}} (1+4x)^{1/(4x)} = \lim_{u\to 0^{+}} (1+u)^{1/u} = e.$$
