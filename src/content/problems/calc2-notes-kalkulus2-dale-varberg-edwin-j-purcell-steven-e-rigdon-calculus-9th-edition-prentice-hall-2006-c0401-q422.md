---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q422"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 22
question_label: "7.6 Exercise 22"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q422.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 13-30, use the table of integrals on the inside back cover, perhaps combined with a substitution, to evaluate the given integrals.

(a) $\int \frac{\sqrt{x^2+2x-3}}{x+1}\,dx$

(b) $\int \frac{\sqrt{x^2-4x}}{x-2}\,dx$

## Hint

Both integrals reduce to $\int \frac{\sqrt{u^2-4}}{u}\,du$ with $a = 2$: use $u = x+1$ in (a) and $u = x-2$ in (b).

## Solution

(a) Let $u = x+1$, so $du = dx$ and $x^2+2x-3 = u^2-4$. The table gives

$$\int \frac{\sqrt{u^2-4}}{u}\,du = \sqrt{u^2-4} - 2\arccos\frac{2}{u} + C,$$

so, for $x>1$,

$$\text{(a)} = \boxed{\sqrt{x^2+2x-3} - 2\arccos\frac{2}{x+1} + C}$$

(on the branch $x<-3$ the argument is $\frac{2}{|x+1|}$).

(b) Let $u = x-2$, so $du = dx$ and $x^2-4x = u^2-4$. By the same formula, for $x>4$,

$$\text{(b)} = \boxed{\sqrt{x^2-4x} - 2\arccos\frac{2}{x-2} + C}$$

(on the branch $x<0$ the argument is $\frac{2}{|x-2|}$).
