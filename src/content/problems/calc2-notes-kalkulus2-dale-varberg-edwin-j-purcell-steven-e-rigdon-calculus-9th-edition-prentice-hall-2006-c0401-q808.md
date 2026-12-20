---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q808"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 8
question_label: "8.2 Exercise 8"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q808.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 441)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*Find each limit in Problems 1-40. Be sure you have an indeterminate form before applying l'Hôpital's Rule.*

$$\lim_{x \to (1/2)^-} \frac{\ln(4 - 8x)^2}{\tan \pi x}$$

## Hint

The numerator tends to $-\infty$ and the denominator to $+\infty$. Apply l'Hôpital's Rule and write $\cos^2 \pi x$ in terms of $u = \frac{1}{2} - x$.

## Solution

Note $\ln(4 - 8x)^2 = 2\ln(4 - 8x) \to -\infty$ as $x \to (1/2)^-$, while $\tan \pi x \to +\infty$, so the form is $\infty/\infty$. Apply l'Hôpital's Rule:

$$\lim_{x \to (1/2)^-} \frac{\ln(4 - 8x)^2}{\tan \pi x} = \lim_{x \to (1/2)^-} \frac{\dfrac{-16}{4 - 8x}}{\pi \sec^2 \pi x} = \lim_{x \to (1/2)^-} \frac{-4 \cos^2 \pi x}{\pi(1 - 2x)}$$

Put $u = \frac{1}{2} - x \to 0^+$, so $1 - 2x = 2u$ and $\cos \pi x = \cos\left(\frac{\pi}{2} - \pi u\right) = \sin \pi u$. Then

$$\frac{-4 \cos^2 \pi x}{\pi(1 - 2x)} = \frac{-4 \sin^2 \pi u}{2\pi u} = -2 \cdot \frac{\sin \pi u}{\pi u} \cdot \sin \pi u \to -2 \cdot 1 \cdot 0 = 0$$

$$\boxed{0}$$
