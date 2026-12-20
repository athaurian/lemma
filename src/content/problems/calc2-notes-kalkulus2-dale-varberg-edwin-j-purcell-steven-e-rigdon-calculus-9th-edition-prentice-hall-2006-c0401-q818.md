---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q818"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 18
question_label: "8.2 Exercise 18"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q818.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 441)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*Find each limit in Problems 1-40. Be sure you have an indeterminate form before applying l'Hôpital's Rule.*

$$\lim_{x \to 0} \left(\csc^2 x - \frac{1}{x^2}\right)^2$$

## Hint

Combine the inner difference into one fraction and expand $\sin x$ by Taylor series.

## Solution

First compute the inner limit:

$$\csc^2 x - \frac{1}{x^2} = \frac{1}{\sin^2 x} - \frac{1}{x^2} = \frac{x^2 - \sin^2 x}{x^2\sin^2 x}$$

Use the Taylor expansions $\sin x = x - \dfrac{x^3}{6} + \dfrac{x^5}{120} - \cdots$, hence

$$\sin^2 x = x^2 - \frac{x^4}{3} + \frac{2x^6}{45} - \cdots$$

Then

$$x^2 - \sin^2 x = \frac{x^4}{3} - \frac{2x^6}{45} + \cdots, \qquad x^2\sin^2 x = x^4 - \frac{x^6}{3} + \cdots$$

so

$$\frac{x^2 - \sin^2 x}{x^2\sin^2 x} = \frac{x^4\left(\frac{1}{3} - \frac{2x^2}{45} + \cdots\right)}{x^4\left(1 - \frac{x^2}{3} + \cdots\right)} \to \frac{1}{3}$$

Therefore

$$\lim_{x \to 0} \left(\csc^2 x - \frac{1}{x^2}\right)^2 = \left(\frac{1}{3}\right)^2 = \frac{1}{9}$$

$$\boxed{\frac{1}{9}}$$
