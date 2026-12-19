---
id: "calc2-quiz-pop-08-q02"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pop Quiz 8 Kalkulus 2 (Genap 2022/2023)"
paper_slug: "calc2-quiz-pop-08"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-quiz-pop-08-q02.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/PopQuiz/Soal Pop Quiz 8.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Each numbered item prints two NPM-selected variants, part a and part b. Both are transcribed in this entry."
  - "The paper prints no point weights."
  - "Academic year and term come from the cover lines 'Kalkulus 2, Genap 2022/2023' and 'Jumat, 5 Mei 2023'."
  - "The formulas are embedded as images in the source PDF and were read from high-resolution page renders."
---

## Problem

Untuk soal nomor 1 - 3 mahasiswa yang memiliki NPM dengan digit ke-8 ganjil mengerjakan bagian a dan mahasiswa yang memiliki NPM dengan digit ke-8 genap mengerjakan bagian b.

**2. Periksalah apakah limit di bawah ini ada. Jika ada, tentukanlah nilainya dan jika tidak ada, jelaskanlah mengapa limit tersebut tidak ada.**

**a.** $$\lim_{(x,y)\to(0,0)} \frac{e^x - e^y}{e^x + e^y}$$

**b.** $$\lim_{(x,y)\to(0,0)} \frac{\tan(x^2+y^2)}{x^2+y^2}$$

## Hint

For part a, test continuity at the origin before trying paths: the denominator is nonzero there. For part b, the argument of $\tan$ and the denominator are the same quantity, so substitute $u = x^2+y^2$.

## Solution

**Part a.** The functions $e^x$ and $e^y$ are continuous everywhere, and at the origin the denominator equals $e^0 + e^0 = 2 \neq 0$. A quotient of continuous functions with nonzero denominator is continuous, so the limit is the value at the origin:

$$\lim_{(x,y)\to(0,0)} \frac{e^x - e^y}{e^x + e^y} = \frac{1-1}{1+1} = 0.$$

The limit exists and equals $0$. Along $y = x$ the numerator is identically zero, which agrees with this value, but the continuity argument is what rules out path dependence.

**Part b.** Put $u = x^2+y^2$. As $(x,y)\to(0,0)$ we have $u\to 0^+$, so

$$\lim_{(x,y)\to(0,0)} \frac{\tan(x^2+y^2)}{x^2+y^2} = \lim_{u\to 0^+} \frac{\tan u}{u} = \lim_{u\to 0^+}\left(\frac{\sin u}{u}\cdot\frac{1}{\cos u}\right) = 1\cdot 1 = 1.$$

The limit exists and equals $1$.
