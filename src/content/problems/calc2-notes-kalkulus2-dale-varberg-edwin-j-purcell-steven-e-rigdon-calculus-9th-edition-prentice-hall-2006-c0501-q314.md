---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q314"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps102"
question_number: 70
question_label: "10.2 Exercise 70"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 531)"
rubric_files: []
has_diagram: false
---

## Problem

Show that $\left(\sqrt{x^2 - a^2} - x\right) \to 0$ as $x \to \infty$. Hint: Rationalize the numerator.

## Hint

Multiply and divide by the conjugate $\sqrt{x^2 - a^2} + x$.

## Solution

For $x > a > 0$,

$$\sqrt{x^2 - a^2} - x = \left(\sqrt{x^2 - a^2} - x\right)\frac{\sqrt{x^2 - a^2} + x}{\sqrt{x^2 - a^2} + x} = \frac{(x^2 - a^2) - x^2}{\sqrt{x^2 - a^2} + x} = \frac{-a^2}{\sqrt{x^2 - a^2} + x}.$$

As $x \to \infty$ the denominator $\sqrt{x^2 - a^2} + x \to \infty$ while the numerator stays $-a^2$, so

$$\lim_{x \to \infty}\left(\sqrt{x^2 - a^2} - x\right) = \lim_{x \to \infty}\frac{-a^2}{\sqrt{x^2 - a^2} + x} = 0.$$
