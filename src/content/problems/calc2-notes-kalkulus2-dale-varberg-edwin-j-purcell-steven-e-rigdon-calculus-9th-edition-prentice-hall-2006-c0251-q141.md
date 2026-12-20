---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q141"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.5 - The Mean Value Theorem for Integrals and the Use of Symmetry"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 35
question_label: "4.5 Exercise 35"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q141.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 259)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 35-44, use symmetry to help you evaluate the given integral.

$$\int_{-\pi}^{\pi}(\sin x+\cos x)\,dx$$

## Hint

Split into an odd part ($\sin x$) and an even part; the even part $\cos x$ integrates to $0$ over a full period.

## Solution

$\sin x$ is odd, so $\int_{-\pi}^{\pi}\sin x\,dx = 0$. Also $\int_{-\pi}^{\pi}\cos x\,dx = [\sin x]_{-\pi}^{\pi} = 0$. Hence
$$\int_{-\pi}^{\pi}(\sin x+\cos x)\,dx = \boxed{0}.$$
