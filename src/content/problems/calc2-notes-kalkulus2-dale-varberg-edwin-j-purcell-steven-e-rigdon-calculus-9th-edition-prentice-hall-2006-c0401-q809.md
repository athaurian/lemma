---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q809"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 9
question_label: "8.2 Exercise 9"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q809.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 441)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*Find each limit in Problems 1-40. Be sure you have an indeterminate form before applying l'Hôpital's Rule.*

$$\lim_{x \to 0^+} \frac{\cot x}{\sqrt{-\ln x}}$$

## Hint

Write $\cot x = \frac{\cos x}{\sin x}$ and use $\sin x \sim x$ while $\sqrt{-\ln x} \to \infty$.

## Solution

$$\frac{\cot x}{\sqrt{-\ln x}} = \frac{\cos x}{\sin x \sqrt{-\ln x}}$$

As $x \to 0^+$: $\cos x \to 1$, $\sin x \sim x$, and $\sqrt{-\ln x} \to \infty$. Hence the denominator satisfies

$$\sin x \sqrt{-\ln x} \sim x\sqrt{-\ln x} \to 0^+,$$

since $x\sqrt{-\ln x} \to 0$ (for instance by l'Hôpital on $\dfrac{-\ln x}{1/x^2}$). Therefore the quotient tends to $+\infty$.

$$\boxed{\infty}$$
