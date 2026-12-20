---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q098"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Chapter 8 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 3
question_label: "Sample Test 3"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q098.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 456)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Find each limit in Problems 1-18.

$$\lim_{x\to0} \frac{\sin x - \tan x}{\frac{1}{3}x^2}$$

## Hint

Show that $\sin x - \tan x$ behaves like $-x^3/2$, which is smaller than $x^2$.

## Solution

Write

$$\sin x - \tan x = \sin x\left(1 - \frac{1}{\cos x}\right) = \sin x\cdot\frac{\cos x - 1}{\cos x}.$$

Near $0$, $\sin x \sim x$ and $\cos x - 1 \sim -x^2/2$, while $\cos x \to 1$. Hence

$$\sin x - \tan x \sim x\cdot\left(-\frac{x^2}{2}\right) = -\frac{x^3}{2}.$$

Therefore

$$\lim_{x\to0}\frac{\sin x - \tan x}{\frac{1}{3}x^2} = \lim_{x\to0}\frac{-x^3/2}{x^2/3} = \lim_{x\to0}\left(-\frac{3x}{2}\right) = 0.