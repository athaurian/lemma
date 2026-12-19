---
id: "calc2-quiz-pop-02-q04"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 2 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-02"
question_number: 4
question_label: "4"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-02-q04.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 2.pdf (p. 2)"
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

Untuk soal nomor 3 - 5, hitunglah integral takwajar di bawah ini atau tunjukanlah bahwa integral tersebut divergen dengan ketentuan mahasiswa yang memiliki NPM dengan digit ke-7 ganjil mengerjakan bagian a dan mahasiswa yang memiliki NPM dengan digit ke-7 genap mengerjakan bagian b.

**4. a.** $$\int_{-8}^{8} \frac{2\,dx}{\sqrt{64-x^2}}$$

**b.** $$\int_{-9}^{9} \frac{3\,dx}{\sqrt{81-x^2}}$$

## Hint

The denominator is zero at both endpoints, $x=\pm 8$ in part a and $x=\pm 9$ in part b, so both integrals are improper. Use the standard antiderivative $\int \frac{du}{\sqrt{a^2-u^2}} = \arcsin\left(\frac{u}{a}\right)$.

## Solution

**Part a.** For $-8<x<8$,

$$\int \frac{2\,dx}{\sqrt{64-x^2}} = 2\arcsin\left(\frac{x}{8}\right) + C.$$

The endpoints are singular, so treat them as one-sided limits:

$$\int_{-8}^{8} \frac{2\,dx}{\sqrt{64-x^2}} = \lim_{b\to 8^{-}} 2\arcsin\left(\frac{b}{8}\right) - \lim_{a\to -8^{+}} 2\arcsin\left(\frac{a}{8}\right) = 2\cdot\frac{\pi}{2} - 2\cdot\left(-\frac{\pi}{2}\right) = \boxed{2\pi}.$$

**Part b.** Similarly,

$$\int_{-9}^{9} \frac{3\,dx}{\sqrt{81-x^2}} = 3\left[\arcsin\left(\frac{x}{9}\right)\right]_{-9}^{9} = 3\left(\frac{\pi}{2} - \left(-\frac{\pi}{2}\right)\right) = \boxed{3\pi}.$$
