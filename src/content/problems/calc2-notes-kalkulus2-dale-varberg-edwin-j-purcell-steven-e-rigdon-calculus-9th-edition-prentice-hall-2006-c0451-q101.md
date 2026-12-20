---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q101"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Chapter 8 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 6
question_label: "Sample Test 6"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q101.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 456)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Find each limit in Problems 1-18.

$$\lim_{x\to1^-} \frac{\ln(1-x)}{\cot \pi x}$$

## Hint

Let $u = 1-x \to 0^+$. Then $\cot\pi x = -\cot\pi u$.

## Solution

Let $u = 1-x \to 0^+$. Then $\sin\pi x = \sin(\pi u)$ and $\cos\pi x = -\cos(\pi u)$, so

$$\cot\pi x = \frac{\cos\pi x}{\sin\pi x} = -\frac{\cos\pi u}{\sin\pi u} \sim -\frac{1}{\pi u}.$$

Hence

$$\frac{\ln(1-x)}{\cot\pi x} \sim \frac{\ln u}{-1/(\pi u)} = -\pi u\ln u \to 0,$$

since $u\ln u \to 0$ as $u \to 0^+$. The limit is $0$.