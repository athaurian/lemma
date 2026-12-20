---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q113"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Chapter 8 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 18
question_label: "Sample Test 18"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q113.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 456)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Find each limit in Problems 1-18.

$$\lim_{x\to\pi/2} \left(x\tan x - \frac{\pi}{2}\sec x\right)$$

## Hint

Combine over the common denominator $\cos x$ and apply L'Hôpital.

## Solution

Write everything over $\cos x$:

$$x\tan x - \frac{\pi}{2}\sec x = \frac{x\sin x - \pi/2}{\cos x}.$$

As $x \to \pi/2$, numerator and denominator both tend to $0$. By L'Hôpital,

$$\lim_{x\to\pi/2}\frac{x\sin x - \pi/2}{\cos x} = \lim_{x\to\pi/2}\frac{\sin x + x\cos x}{-\sin x} = \frac{1 + 0}{-1} = -1.$$