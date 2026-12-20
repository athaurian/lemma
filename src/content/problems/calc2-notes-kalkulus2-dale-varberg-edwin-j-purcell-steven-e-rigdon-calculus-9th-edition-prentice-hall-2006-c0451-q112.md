---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q112"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Chapter 8 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 17
question_label: "Sample Test 17"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q112.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 456)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Find each limit in Problems 1-18.

$$\lim_{x\to\pi/2} (\sin x)^{\tan x}$$

## Hint

This is a $1^\infty$ form. Take logarithms, with $u = \pi/2 - x$.

## Solution

Let $y = (\sin x)^{\tan x}$ and $u = \pi/2 - x \to 0$. Then $\sin x = \cos u \to 1$ and $\tan x = \cot u$. Moreover

$$\ln y = \tan x\ln(\sin x) = \cot u \cdot \ln(\cos u) \sim \frac{1}{u}\cdot\left(-\frac{u^2}{2}\right) = -\frac{u}{2} \to 0.$$

Hence $y = e^{\ln y} \to e^0 = 1$. The limit is $1$.