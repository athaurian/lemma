---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q929"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 29
question_label: "8.3 Exercise 29"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q929.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 450)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that a company expects its annual profits $t$ years from now to be $f(t)$ dollars and that interest is considered to be compounded continuously at an annual rate $r$. Then the present value of all future profits can be shown to be

$$FP = \int_0^{\infty} e^{-rt} f(t)\,dt$$

Find $FP$ if $r = 0.08$ and $f(t) = 100{,}000$.

## Hint

Use $\int_0^{\infty} e^{-rt}\,dt = 1/r$ for $r > 0$.

## Solution

With $r = 0.08$ and $f(t) = 100{,}000$,

$$FP = \int_0^{\infty} e^{-0.08t}\cdot 100{,}000\,dt = 100{,}000\left[-\frac{e^{-0.08t}}{0.08}\right]_0^{\infty} = \frac{100{,}000}{0.08} = \boxed{1{,}250{,}000}.$$
