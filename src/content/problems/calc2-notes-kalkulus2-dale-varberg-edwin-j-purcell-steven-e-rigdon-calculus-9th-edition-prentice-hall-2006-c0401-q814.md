---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q814"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 14
question_label: "8.2 Exercise 14"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q814.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 441)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*Find each limit in Problems 1-40. Be sure you have an indeterminate form before applying l'Hôpital's Rule.*

$$\lim_{x \to \pi/2} \left(\tan x - \sec x\right)$$

## Hint

The expression is $\frac{\sin x - 1}{\cos x}$, a $0/0$ form. Either use l'Hôpital or multiply by $\frac{\sin x + 1}{\sin x + 1}$.

## Solution

$$\tan x - \sec x = \frac{\sin x}{\cos x} - \frac{1}{\cos x} = \frac{\sin x - 1}{\cos x}$$

As $x \to \pi/2$ this is $0/0$. Multiplying by $\dfrac{\sin x + 1}{\sin x + 1}$:

$$\frac{\sin x - 1}{\cos x} = \frac{(\sin x - 1)(\sin x + 1)}{\cos x\,(\sin x + 1)} = \frac{\sin^2 x - 1}{\cos x\,(\sin x + 1)} = \frac{-\cos^2 x}{\cos x\,(\sin x + 1)} = \frac{-\cos x}{\sin x + 1}$$

Therefore

$$\lim_{x \to \pi/2} \left(\tan x - \sec x\right) = \frac{-0}{1 + 1} = 0$$

$$\boxed{0}$$
